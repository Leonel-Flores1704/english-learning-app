import { createEntry, entryText } from "@/lib/content-entry";
// app/api/connectors/route.ts
import { prisma } from "@/lib/prisma";
import { z } from "zod";

export const runtime = "nodejs";

const LevelSchema = z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]);

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const level = searchParams.get("level");

    const where: Record<string, unknown> = {};

    if (level !== null) {
        const parsed = LevelSchema.safeParse(level);
        if (!parsed.success) {
            return Response.json({ error: "Invalid level filter" }, { status: 400 });
        }
        where.level = parsed.data;
    }

    const items = await prisma.connector.findMany({
        where,
        orderBy: { word: "asc" },
    });

    return Response.json({ items });
}
const CreateConnectorSchema = z.object({
  word: entryText(80),
  meaning: entryText(500),
  example: z.string().trim().max(500).optional(),
  phonetic: z.string().trim().max(200).optional(),
  level: LevelSchema.optional(),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = CreateConnectorSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Invalid body", details: parsed.error.flatten() }, { status: 400 });
  }

  return createEntry(prisma.connector.create({ data: parsed.data }));
}
