import { z } from "zod";

import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const LevelSchema = z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]);
const WordTypeSchema = z.enum(["NOUN", "ADJECTIVE", "ADVERB", "CONJUNCTION"]);

const CreateVocabularySchema = z.object({
  word: z.string().min(1).max(80),
  meaning: z.string().min(1).max(500),
  example: z.string().max(500).optional(),
  level: LevelSchema.optional(),
  type: WordTypeSchema,
  image: z.string().max(2_000_000).optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const level = searchParams.get("level");
  const type = searchParams.get("type");

  const where: Record<string, unknown> = {};

  if (level !== null) {
    const parsed = LevelSchema.safeParse(level);
    if (!parsed.success) {
      return Response.json({ error: "Invalid level filter" }, { status: 400 });
    }
    where.level = parsed.data;
  }

  if (type !== null) {
    const parsed = WordTypeSchema.safeParse(type);
    if (!parsed.success) {
      return Response.json({ error: "Invalid type filter" }, { status: 400 });
    }
    where.type = parsed.data;
  }

  const items = await prisma.vocabulary.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return Response.json({ items });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = CreateVocabularySchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid body", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const item = await prisma.vocabulary.create({
    data: {
      word: parsed.data.word.trim(),
      meaning: parsed.data.meaning.trim(),
      example: parsed.data.example?.trim() || null,
      level: parsed.data.level ?? null,
      type: parsed.data.type,
      image: parsed.data.image || null,
    },
  });

  return Response.json({ item }, { status: 201 });
}

