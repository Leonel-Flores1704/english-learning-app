/* eslint-disable @typescript-eslint/no-require-imports */
const { randomUUID } = require("node:crypto");

const catalogs = [
  { table: "Vocabulary", keys: ["word", "type", "meaning"], rows: require("./catalog/Vocabulary.json") },
  { table: "Verb", keys: ["base", "type", "meaning"], rows: require("./catalog/Verb.json") },
  { table: "PhrasalVerb", keys: ["verb", "category", "meaning"], rows: require("./catalog/PhrasalVerb.json") },
  { table: "Connector", keys: ["word", "meaning"], rows: require("./catalog/Connector.json") },
];

async function seedCatalog(prisma) {
  await prisma.$transaction(async (tx) => {
    for (const { table, keys, rows } of catalogs) {
      const fields = Object.keys(rows[0]);
      const quoted = (field) => '"' + field + '"';
      const columns = ["id", ...fields].map(quoted).join(", ");
      const index = keys.map((key) => ["type", "category"].includes(key)
        ? quoted(key) : "content_sense_key(" + quoted(key) + ")").join(", ");
      const scope = table === "Vocabulary" ? ' WHERE "userId" IS NULL' : "";
      const values = fields.filter((field) => !keys.includes(field) && rows.some((row) => row[field] != null));
      const assignments = values.map((field) =>
        quoted(field) + " = COALESCE(EXCLUDED." + quoted(field) + ', "' + table + '".' + quoted(field) + ")"
      ).join(", ");
      const changed = values.map((field) =>
        "(EXCLUDED." + quoted(field) + ' IS NOT NULL AND "' + table + '".' + quoted(field) + " IS DISTINCT FROM EXCLUDED." + quoted(field) + ")"
      ).join(" OR ");
      // Identifiers come from the checked-in catalog; all content is bound as JSON.
      await tx.$executeRawUnsafe(
        'INSERT INTO "' + table + '" (' + columns + ') SELECT ' + columns +
        ' FROM jsonb_populate_recordset(NULL::"' + table + '", $1::jsonb)' +
        " ON CONFLICT (" + index + ")" + scope + " DO UPDATE SET " + assignments + " WHERE " + changed,
        JSON.stringify(rows.map((row) => ({ ...row, id: randomUUID() })))
      );
    }
  });
}

module.exports = { seedCatalog };
