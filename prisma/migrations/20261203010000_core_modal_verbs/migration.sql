BEGIN;

-- Casting rejects any existing PHRASAL rows and rolls back the whole migration.
CREATE TYPE "VerbType_new" AS ENUM ('REGULAR', 'IRREGULAR', 'MODAL');
ALTER TABLE "Verb" ALTER COLUMN "type" DROP DEFAULT;
ALTER TABLE "Verb" ALTER COLUMN "type" TYPE "VerbType_new" USING ("type"::text::"VerbType_new");
DROP TYPE "VerbType";
ALTER TYPE "VerbType_new" RENAME TO "VerbType";
ALTER TABLE "Verb" ALTER COLUMN "type" SET DEFAULT 'REGULAR';

INSERT INTO "Verb" (id, base, meaning, level, type, phonetic, examples, image, "audioUrl")
VALUES
  ('3933982c-21e6-4369-9ddf-021927b0ba02', 'can', 'Poder o saber hacer algo', 'A1', 'MODAL', '/kæn/', ARRAY['I can swim across the pool.', 'Can you open this jar?'], 'https://cdn.langeek.co/photo/60688/original/swimming?type=jpeg', '/audio/modals/can.wav'),
  ('df43219e-001e-4393-8a18-721c81bababa', 'could', 'Podía o sabía hacer algo; podría, para pedir algo con cortesía', 'A2', 'MODAL', '/kʊd/', ARRAY['I could ride a bike when I was six.', 'Could you pass me the salt?'], 'https://cdn.langeek.co/photo/29364/original/?type=jpeg', '/audio/modals/could.wav'),
  ('708c2e62-5276-4f79-8d84-66ca4ed92a04', 'may', 'Puede que algo ocurra; poder hacer algo con permiso', 'A2', 'MODAL', '/meɪ/', ARRAY['It may rain this afternoon.', 'May I sit here?'], 'https://cdn.langeek.co/photo/60690/original/?type=jpeg', '/audio/modals/may.wav'),
  ('059ef8ed-aff2-4fd7-aace-fe9a416e24ab', 'might', 'Podría ocurrir algo; quizá', 'B1', 'MODAL', '/maɪt/', ARRAY['It might snow tonight.', 'We might stay home tomorrow.'], 'https://cdn.langeek.co/photo/62148/original/snowfall?type=jpeg', '/audio/modals/might.wav'),
  ('4da615e3-058f-44c0-9c25-f019a9958bb8', 'will', 'Indica futuro o voluntad de hacer algo', 'A1', 'MODAL', '/wɪl/', ARRAY['I will help you with those bags.', 'The train will arrive at noon.'], 'https://cdn.langeek.co/photo/49457/original/?type=jpeg', '/audio/modals/will.wav'),
  ('fc70e8d3-1d6c-474b-bca6-8bccfaa0ea23', 'shall', 'Sirve para proponer u ofrecer algo con I o we', 'B1', 'MODAL', '/ʃæl/', ARRAY['Shall we leave now?', 'Shall I open the window?'], 'https://cdn.langeek.co/photo/61708/original/leave?type=jpeg', '/audio/modals/shall.wav'),
  ('11e3a6d2-485b-4b77-8f0c-19c10af6d3fc', 'should', 'Debería, para dar un consejo o expresar una expectativa', 'A2', 'MODAL', '/ʃʊd/', ARRAY['You should rest after the race.', 'The package should arrive today.'], 'https://cdn.langeek.co/photo/48615/original/rest?type=jpeg', '/audio/modals/should.wav'),
  ('ae69d722-195a-4b49-a6b3-cdceb6896a86', 'must', 'Deber o tener que; expresar una deducción firme', 'A2', 'MODAL', '/mʌst/', ARRAY['Drivers must stop at a red light.', 'The lights are on; someone must be home.'], 'https://cdn.langeek.co/photo/21493/original/?type=jpeg', '/audio/modals/must.wav'),
  ('e0b7e891-d109-4821-a5bb-f0d5f34d38fe', 'would', 'Expresa una acción hipotética o una petición cortés', 'A2', 'MODAL', '/wʊd/', ARRAY['I would travel more if I had time.', 'Would you close the door, please?'], 'https://cdn.langeek.co/photo/49467/original/travel?type=jpeg', '/audio/modals/would.wav')
ON CONFLICT DO NOTHING;

COMMIT;
