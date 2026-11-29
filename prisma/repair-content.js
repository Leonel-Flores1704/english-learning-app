/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { PrismaClient } = require("@prisma/client");
const { sections, normalize, missing, audit, snapshot } = require("./audit-content");

const clone = (value) => JSON.parse(JSON.stringify(value));
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const fieldFor = (name) => ({ verb: "base", phrasalVerb: "verb" })[name] || "word";
const unique = (values) => [...new Map(values.filter((v) => !missing(v)).map((v) => [normalize(v), v])).values()];

function buildPlan(original, repairs) {
  const tables = clone(original);
  const notes = [];
  const removed = [];
  function merge(name, keep, other, reason, meaning) {
    if (!keep || !other || keep.id === other.id) throw new Error(`Invalid merge: ${reason}`);
    if (name === "vocabulary" && keep.userId !== other.userId) throw new Error("Cannot merge different vocabulary owners");
    for (const field of ["meaning", "phonetic", "audioUrl", "image", "pastSimple", "pastParticiple", "level"]) {
      if (Object.hasOwn(keep, field) && missing(keep[field]) && !missing(other[field])) keep[field] = other[field];
    }
    if (Object.hasOwn(keep, "examples")) keep.examples = unique([...keep.examples, ...other.examples]);
    if (Object.hasOwn(keep, "example")) keep.example = unique([keep.example, other.example]).join("\n");
    if (meaning) keep.meaning = meaning;
    removed.push({ section: name, removedId: other.id, keptId: keep.id, reason, levelConflict: keep.level !== other.level ? { kept: keep.level, removed: other.level } : null });
    tables[name] = tables[name].filter((r) => r.id !== other.id);
  }

  for (const [name, entries] of Object.entries(repairs)) {
    for (const entry of entries) {
      const field = fieldFor(name);
      const matches = tables[name].filter((row) => normalize(row[field]) === normalize(entry[field])
        && (!entry.type || row.type === entry.type)
        && (!entry.category || row.category === entry.category)
        && normalize(row.meaning) === normalize(entry.meaning));
      if (entry.needsReview || entry.word === "chatte") continue;
      for (const row of matches) {
        for (const key of ["example", "examples", "phonetic"]) {
          if (Object.hasOwn(row, key) && missing(row[key]) && !missing(entry[key])) row[key] = entry[key];
        }
        if (entry.correctedWord) row.word = entry.correctedWord;
        if (entry.correctedMeaning) row.meaning = entry.correctedMeaning;
        if (entry.correctedType) row.type = entry.correctedType;
        if (entry.notes) notes.push({ section: name, id: row.id, note: entry.notes });
      }
    }
  }

  // Reviewed English equivalents: keep both senses where the import mixed them.
  function splitVocabulary(word, variants) {
    const row = tables.vocabulary.find((r) => r.word === word && r.userId === null);
    if (!row || row.phonetic) return;
    const before = clone(row);
    Object.assign(row, variants[0]);
    for (const variant of variants.slice(1)) {
      const existing = tables.vocabulary.find((r) => normalize(r.word) === normalize(variant.word) && r.type === row.type && r.userId === null);
      if (existing) throw new Error(`Split needs review: ${variant.word} already exists`);
      tables.vocabulary.push({ ...before, ...variant, id: crypto.randomUUID() });
    }
    notes.push({ section: "vocabulary", id: row.id, note: `Separated the listed meanings of ${word}; preserved all alternatives.` });
  }
  splitVocabulary("corredor", [
    { word: "corridor", meaning: "pasillo, corredor (paso dentro de un edificio)", phonetic: "/ˈkɔːrɪdər/", example: "Our classroom is at the end of the corridor." },
    { word: "runner", meaning: "corredor, corredora (persona que corre)", phonetic: "/ˈrʌnər/", example: "The runner crossed the finish line with a smile." },
  ]);
  splitVocabulary("salon", [
    { word: "hall", meaning: "salón, sala de reuniones", phonetic: "/hɔːl/", example: "The students gathered in the hall for the concert." },
    { word: "salon", meaning: "salón de belleza, peluquería", phonetic: "/səˈlɑːn/", example: "She booked a haircut at the salon near her office." },
  ]);

  // These specific groups were reviewed for equivalent meanings, not just spelling.
  const reviewedGroups = [
    ["verb", "regret", "Arrepentirse, lamentar"],
    ["verb", "blame", "Culpar, echar la culpa"],
    ["vocabulary", "solemn", "Solemne, serio, formal"],
    ["vocabulary", "manner", "manera, forma"],
    ["connector", "besides", "Además, aparte de"],
    ["connector", "otherwise", "De lo contrario, por lo demás"],
    ["connector", "instead", "En su lugar, en vez de eso"],
  ];
  for (const [name, word, meaning] of reviewedGroups) {
    const rows = tables[name].filter((r) => normalize(r[fieldFor(name)]) === word && (name !== "vocabulary" || r.userId === null));
    for (const duplicate of rows.slice(1)) merge(name, rows[0], duplicate, `Reviewed duplicate: ${word}`, meaning);
  }
  for (const [name, canonical, inflection] of [["verb", "encompass", "encompasses"], ["phrasalVerb", "go up", "went up"], ["phrasalVerb", "go by", "went by"]]) {
    const keep = tables[name].find((r) => r[fieldFor(name)] === canonical);
    const other = tables[name].find((r) => r[fieldFor(name)] === inflection);
    if (other) merge(name, keep, other, `${inflection} is an inflected form of ${canonical}`);
  }
  const overcome = tables.verb.find((r) => r.base === "overcome");
  if (overcome) overcome.type = "IRREGULAR";

  // 'Ought' has no ordinary past/participle; place it with modal verbs.
  const ought = tables.vocabulary.find((r) => r.word === "ought" && r.userId === null);
  if (ought) {
    if (tables.verb.some((r) => r.base === "ought")) throw new Error("Review existing ought verb before relocation");
    tables.verb.push({ id: ought.id, base: "ought", pastSimple: null, pastParticiple: null, meaning: "debería, deber (seguido de to)", level: ought.level, type: "MODAL", examples: [ought.example || "You ought to check your answers before you submit the test."], phonetic: ought.phonetic || "/ɔːt/", audioUrl: ought.audioUrl, createdAt: ought.createdAt });
    tables.vocabulary = tables.vocabulary.filter((r) => r.id !== ought.id);
    notes.push({ section: "verb", id: ought.id, note: "Moved ought from adverbs to modal verbs; kept its ID." });
  }

  const operations = [];
  for (const name of Object.keys(sections)) {
    const beforeMap = new Map(original[name].map((row) => [row.id, clone(row)]));
    const afterMap = new Map(tables[name].map((row) => [row.id, row]));
    for (const [id, before] of beforeMap) {
      const after = afterMap.get(id);
      if (!after) operations.push({ section: name, action: "delete", id, before, after: null });
      else if (!equal(before, after)) operations.push({ section: name, action: "update", id, before, after });
    }
    for (const [id, after] of afterMap) if (!beforeMap.has(id)) operations.push({ section: name, action: "create", id, before: null, after });
  }
  return { version: 1, generatedAt: new Date().toISOString(), operations, removed, notes, beforeAudit: audit(clone(original)), afterAudit: audit(tables) };
}

function validatePlan(plan) {
  if (plan.version !== 1 || !Array.isArray(plan.operations)) throw new Error("Invalid repair plan");
  const seen = new Set();
  for (const op of plan.operations) {
    if (!["verb", "vocabulary", "phrasalVerb", "connector"].includes(op.section)) throw new Error("Plan affects an unsupported section");
    const key = `${op.section}:${op.id}`;
    if (seen.has(key)) throw new Error("Repeated operation");
    seen.add(key);
    if (op.before && op.before.id !== op.id || op.after && op.after.id !== op.id) throw new Error("ID mismatch");
    if (!({ create: !op.before && !!op.after, update: !!op.before && !!op.after, delete: !!op.before && !op.after })[op.action]) throw new Error("Invalid operation");
    if (op.after) {
      for (const field of sections[op.section].required) {
        if (missing(op.after[field])) throw new Error(`Incomplete repair: ${key}.${field}`);
      }
      if (!/^\/[^\n]+\/$/.test(op.after.phonetic)) throw new Error(`Invalid IPA delimiters: ${key}`);
    }
  }
}

function writable(row) {
  const { id, createdAt, ...data } = row;
  return { id, createdAt: new Date(createdAt), ...data };
}

async function applyPlan(prisma, plan, rollback = false) {
  validatePlan(plan);
  return prisma.$transaction(async (tx) => {
    // Static SQL: block concurrent content writes while checking and applying exact IDs.
    await tx.$executeRawUnsafe('LOCK TABLE "Verb", "Vocabulary", "PhrasalVerb", "Connector" IN SHARE ROW EXCLUSIVE MODE');
    for (const op of plan.operations) {
      const current = await tx[op.section].findUnique({ where: { id: op.id } });
      if (!equal(clone(current), rollback ? op.after : op.before)) throw new Error(`Stale plan; database changed: ${op.section}:${op.id}`);
    }
    for (const op of plan.operations) {
      const wanted = rollback ? op.before : op.after;
      const current = rollback ? op.after : op.before;
      if (!wanted) await tx[op.section].delete({ where: { id: op.id } });
      else if (!current) await tx[op.section].create({ data: writable(wanted) });
      else {
        const { id, createdAt, ...data } = writable(wanted);
        await tx[op.section].update({ where: { id }, data: { ...data, createdAt } });
      }
    }
    const actual = {};
    for (const name of Object.keys(sections)) actual[name] = await tx[name].findMany({ orderBy: [{ createdAt: "asc" }, { id: "asc" }] });
    const expected = rollback ? plan.beforeAudit : plan.afterAudit;
    const checked = audit(actual);
    for (const name of Object.keys(sections)) {
      if (checked[name].count !== expected[name].count || !equal(checked[name].missing, expected[name].missing) || checked[name].duplicates.length !== expected[name].duplicates.length) throw new Error(`Post-write audit mismatch: ${name}`);
    }
    return checked;
  }, { isolationLevel: "Serializable", timeout: 120000 });
}

async function main() {
  const [mode = "plan", filename] = process.argv.slice(2);
  if (!["plan", "apply", "rollback"].includes(mode)) throw new Error("Use plan, apply <plan.json>, or rollback <plan.json>");
  const prisma = new PrismaClient();
  try {
    if (mode === "plan") {
      const repairDir = path.join(__dirname, "content-repairs");
      const vocabulary = ["vocabulary-a.json", "vocabulary-b.json"].flatMap((file) => JSON.parse(fs.readFileSync(path.join(repairDir, file), "utf8")));
      const others = JSON.parse(fs.readFileSync(path.join(repairDir, "verbs-and-connectors.json"), "utf8"));
      const tables = await snapshot(prisma);
      const plan = buildPlan(tables, { vocabulary, ...others });
      validatePlan(plan);
      const directory = path.join(__dirname, "..", "local-data", new Date().toISOString().replace(/[:.]/g, "-"));
      fs.mkdirSync(directory, { recursive: true });
      fs.writeFileSync(path.join(directory, "snapshot.json"), JSON.stringify({ capturedAt: plan.generatedAt, tables }, null, 2));
      const planPath = path.join(directory, "repair-plan.json");
      fs.writeFileSync(planPath, JSON.stringify(plan, null, 2));
      console.log(JSON.stringify({ planPath, operations: plan.operations.length, actions: plan.operations.reduce((counts, op) => ({ ...counts, [op.action]: (counts[op.action] || 0) + 1 }), {}), removed: plan.removed, remaining: Object.fromEntries(Object.entries(plan.afterAudit).map(([name, data]) => [name, { count: data.count, missing: data.missing, duplicates: data.duplicates.length }])) }, null, 2));
    } else {
      if (!filename) throw new Error("A saved repair-plan.json is required");
      const plan = JSON.parse(fs.readFileSync(filename, "utf8"));
      const result = await applyPlan(prisma, plan, mode === "rollback");
      const receipt = { completedAt: new Date().toISOString(), mode, operationCount: plan.operations.length, audit: result };
      fs.writeFileSync(path.join(path.dirname(filename), `${mode}-receipt.json`), JSON.stringify(receipt, null, 2));
      console.log(JSON.stringify({ mode, operationCount: plan.operations.length, verified: true }));
    }
  } finally { await prisma.$disconnect(); }
}
if (require.main === module) main().catch((error) => { console.error(error.code || error.message); process.exitCode = 1; });
module.exports = { buildPlan, validatePlan, applyPlan };
