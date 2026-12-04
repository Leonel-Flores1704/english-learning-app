import { Prisma } from "@prisma/client";
import { z } from "zod";

export const entryText = (limit: number) => z.string()
  .transform(value => value.normalize("NFKC").trim().replace(/\s+/gu, " "))
  .pipe(z.string().min(1).max(limit));

export async function createEntry<T>(creation: Promise<T>) {
  try {
    const item = await creation;
    return Response.json({ item }, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return Response.json({ error: "Ya existe una ficha con este término y significado." }, { status: 409 });
    }
    throw error;
  }
}
