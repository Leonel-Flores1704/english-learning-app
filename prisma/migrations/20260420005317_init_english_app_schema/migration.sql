/*
  Warnings:

  - Added the required column `meaning` to the `Verb` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `type` on the `Vocabulary` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "WordType" AS ENUM ('NOUN', 'ADJECTIVE', 'ADVERB', 'CONJUNCTION');

-- CreateEnum
CREATE TYPE "PhrasalVerbCategory" AS ENUM ('INTRANSITIVE_INSEPARABLE', 'TRANSITIVE_INSEPARABLE', 'TRANSITIVE_SEPARABLE');

-- CreateEnum
CREATE TYPE "PrepositionType" AS ENUM ('PLACE', 'TIME', 'MOVEMENT', 'CAUSE', 'MEANS', 'COMPOUND', 'VERBAL', 'ADJECTIVAL', 'ADVERBIAL');

-- DropForeignKey
ALTER TABLE "Progress" DROP CONSTRAINT "Progress_userId_fkey";

-- AlterTable
ALTER TABLE "Exercise" ADD COLUMN     "incorrectOptions" TEXT[];

-- AlterTable
ALTER TABLE "Verb" ADD COLUMN     "audioUrl" TEXT,
ADD COLUMN     "meaning" TEXT NOT NULL,
ALTER COLUMN "level" DROP NOT NULL,
ALTER COLUMN "type" SET DEFAULT 'REGULAR';

-- AlterTable
ALTER TABLE "Vocabulary" DROP COLUMN "type",
ADD COLUMN     "type" "WordType" NOT NULL,
ALTER COLUMN "level" DROP NOT NULL;

-- CreateTable
CREATE TABLE "PhrasalVerb" (
    "id" TEXT NOT NULL,
    "verb" TEXT NOT NULL,
    "meaning" TEXT NOT NULL,
    "example" TEXT,
    "category" "PhrasalVerbCategory" NOT NULL,
    "level" "Level",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PhrasalVerb_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Connector" (
    "id" TEXT NOT NULL,
    "word" TEXT NOT NULL,
    "meaning" TEXT NOT NULL,
    "example" TEXT,
    "level" "Level",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Connector_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Preposition" (
    "id" TEXT NOT NULL,
    "word" TEXT NOT NULL,
    "meaning" TEXT NOT NULL,
    "example" TEXT,
    "translation" TEXT,
    "type" "PrepositionType" NOT NULL,
    "level" "Level",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Preposition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CommonError" (
    "id" TEXT NOT NULL,
    "incorrect" TEXT NOT NULL,
    "correct" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "topic" TEXT,
    "level" "Level",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CommonError_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RelativeClause" (
    "id" TEXT NOT NULL,
    "pronoun" TEXT NOT NULL,
    "meaning" TEXT NOT NULL,
    "usage" TEXT NOT NULL,
    "example" TEXT NOT NULL,
    "translation" TEXT NOT NULL,
    "level" "Level",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RelativeClause_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerbToBeStructure" (
    "id" TEXT NOT NULL,
    "pronoun" TEXT NOT NULL,
    "verb" TEXT NOT NULL,
    "example" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VerbToBeStructure_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Progress" ADD CONSTRAINT "Progress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Vocabulary" ADD CONSTRAINT "Vocabulary_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
