import { createEntry, entryText } from "@/lib/content-entry";
import { z } from "zod";

import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const LevelSchema = z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]);
const VerbTypeSchema = z.enum(["REGULAR", "IRREGULAR", "MODAL"]);

const CreateVerbSchema = z.object({
  base: entryText(80),
  pastSimple: z.string().max(80).optional(),
  pastParticiple: z.string().max(80).optional(),
  image: z.string().url().max(2048).regex(/^https:\/\//i).optional(),
  meaning: entryText(500),
  level: LevelSchema.optional(),
  type: VerbTypeSchema.optional(),
  examples: z.array(z.string().max(200)).optional(),
  audioUrl: z.string().max(500).optional(),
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
    const parsed = VerbTypeSchema.safeParse(type);
    if (!parsed.success) {
      return Response.json({ error: "Invalid type filter" }, { status: 400 });
    }
    where.type = parsed.data;
  }

  const items = await prisma.verb.findMany({
    where,
    orderBy: [{ base: "asc" }, { createdAt: "desc" }],
  });

  return Response.json({ items });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = CreateVerbSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid body", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  return createEntry(prisma.verb.create({
    data: {
      base: parsed.data.base,
      pastSimple: parsed.data.pastSimple?.trim() || null,
      pastParticiple: parsed.data.pastParticiple?.trim() || null,
      image: parsed.data.image ?? null,
      meaning: parsed.data.meaning,
      level: parsed.data.level ?? null,
      type: parsed.data.type ?? "REGULAR",
      examples: parsed.data.examples?.map((e) => e.trim()).filter(Boolean) ?? [],
      audioUrl: parsed.data.audioUrl?.trim() || null,
    },
  }));
}
