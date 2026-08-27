import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  const rows = await prisma.readingPassage.findMany({
    orderBy: { createdAt: "desc" },
  });

  const items = rows.map((row) => ({
    id: row.slug,
    level: row.level,
    length: row.length === "SHORT" ? "short" : "long",
    title: row.title,
    topic: row.topic,
    targetWord: row.targetWords[0] ?? "",
    targetWords: row.targetWords,
    text: row.text,
    questions: row.questions,
  }));

  return Response.json({ items });
}
