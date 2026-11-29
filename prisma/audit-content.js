/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
const path = require("node:path");
const { PrismaClient } = require("@prisma/client");

const sections = {
  verb: { key: ["base", "type"], required: ["meaning", "examples", "phonetic"] },
  vocabulary: { key: ["word", "type", "userId"], required: ["meaning", "example", "phonetic"] },
  phrasalVerb: { key: ["verb", "category"], required: ["meaning", "example", "phonetic"] },
  connector: { key: ["word"], required: ["meaning", "example", "phonetic"] },
  preposition: { key: ["word", "type"], required: ["meaning", "example", "phonetic"] },
  commonError: { key: ["incorrect", "correct", "topic"], required: ["incorrect", "correct", "explanation"] },
  relativeClause: { key: ["pronoun", "usage"], required: ["meaning", "usage", "example", "translation"] },
  verbToBeStructure: { key: ["pronoun", "verb"], required: ["example"] },
  grammarTopic: { key: ["title", "level"], required: ["content", "examples"] },
  exercise: { key: ["sentence", "type", "grammarTopicId", "correctAnswer"], required: ["sentence", "correctAnswer"] },
  readingPassage: { key: ["slug"], required: ["title", "text", "targetWords", "questions"] },
};
const normalize = (value) => typeof value === "string"
  ? value.normalize("NFKC").trim().replace(/\s+/g, " ").replace(/[‘’]/g, "'").toLowerCase()
  : value ?? null;
const missing = (value) => value == null || (typeof value === "string" && !value.trim())
  || (Array.isArray(value) && (value.length === 0 || value.every(missing)));

function audit(tables) {
  const report = {};
  for (const [name, definition] of Object.entries(sections)) {
    const rows = tables[name];
    const groups = new Map();
    for (const row of rows) {
      const key = JSON.stringify(definition.key.map((field) => field === "userId" ? row[field] : normalize(row[field])));
      groups.set(key, [...(groups.get(key) || []), row]);
    }
    report[name] = {
      count: rows.length,
      missing: Object.fromEntries(definition.required.map((field) => [field, rows.filter((row) => missing(row[field])).length])),
      duplicates: [...groups.entries()].filter(([, records]) => records.length > 1).map(([key, records]) => ({ key, records })),
      incomplete: rows.filter((row) => definition.required.some((field) => missing(row[field])))
        .map((row) => ({ ...row, missingFields: definition.required.filter((field) => missing(row[field])) })),
    };
  }
  return report;
}

async function snapshot(prisma) {
  return prisma.$transaction(async (tx) => {
    const tables = {};
    for (const name of Object.keys(sections)) tables[name] = await tx[name].findMany({ orderBy: [{ createdAt: "asc" }, { id: "asc" }] });
    return tables;
  }, { isolationLevel: "RepeatableRead", timeout: 60000 });
}

async function main() {
  const prisma = new PrismaClient();
  try {
    const tables = await snapshot(prisma);
    const report = audit(tables);
    const directory = path.join(__dirname, "..", "local-data", new Date().toISOString().replace(/[:.]/g, "-"));
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, "snapshot.json"), JSON.stringify({ capturedAt: new Date().toISOString(), tables }, null, 2));
    fs.writeFileSync(path.join(directory, "audit.json"), JSON.stringify(report, null, 2));
    console.log(JSON.stringify({ directory, sections: Object.fromEntries(Object.entries(report).map(([name, data]) => [name, { count: data.count, missing: data.missing, duplicateGroups: data.duplicates.length, extraRows: data.duplicates.reduce((n, group) => n + group.records.length - 1, 0) }])) }, null, 2));
  } finally { await prisma.$disconnect(); }
}
if (require.main === module) main().catch((error) => { console.error(error.code || error.name); process.exitCode = 1; });
module.exports = { sections, normalize, missing, audit, snapshot };
