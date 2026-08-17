-- AlterTable
ALTER TABLE "Connector" ADD COLUMN     "phonetic" TEXT;

-- AlterTable
ALTER TABLE "PhrasalVerb" ADD COLUMN     "phonetic" TEXT;

-- AlterTable
ALTER TABLE "Verb" ADD COLUMN     "phonetic" TEXT;

-- AlterTable
ALTER TABLE "Vocabulary" ADD COLUMN     "phonetic" TEXT;
