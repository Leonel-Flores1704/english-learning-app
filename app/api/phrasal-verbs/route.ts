import { createEntry, entryText } from "@/lib/content-entry";
import { z } from "zod";

import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const LevelSchema = z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]);
const CategorySchema = z.enum([
  "INTRANSITIVE_INSEPARABLE",
  "TRANSITIVE_INSEPARABLE",
  "TRANSITIVE_SEPARABLE",
]);

const CreatePhrasalVerbSchema = z.object({
  verb: entryText(80),
  image: z.string().url().max(2048).regex(/^https:\/\//i).optional(),
  meaning: entryText(500),
  example: z.string().max(500).optional(),
  category: CategorySchema,
  level: LevelSchema.optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const level = searchParams.get("level");
  const category = searchParams.get("category");

  const where: Record<string, unknown> = {};

  if (level !== null) {
    const parsed = LevelSchema.safeParse(level);
    if (!parsed.success) {
      return Response.json({ error: "Invalid level filter" }, { status: 400 });
    }
    where.level = parsed.data;
  }

  if (category !== null) {
    const parsed = CategorySchema.safeParse(category);
    if (!parsed.success) {
      return Response.json({ error: "Invalid category filter" }, { status: 400 });
    }
    where.category = parsed.data;
  }

  const items = await prisma.phrasalVerb.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return Response.json({ items });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = CreatePhrasalVerbSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid body", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  return createEntry(prisma.phrasalVerb.create({
    data: {
      verb: parsed.data.verb,
      image: parsed.data.image ?? null,
      meaning: parsed.data.meaning,
      example: parsed.data.example?.trim() || null,
      category: parsed.data.category,
      level: parsed.data.level ?? null,
    },
  }));
}

