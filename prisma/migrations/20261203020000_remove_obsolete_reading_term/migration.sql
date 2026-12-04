BEGIN;

DELETE FROM "Vocabulary"
WHERE "userId" IS NULL AND word = 'chatte' AND type = 'NOUN'
  AND meaning = 'termino del listado original; revisar contexto';

UPDATE "ReadingPassage"
SET "targetWords" = array_remove("targetWords", 'chatte'),
    text = replace(text,
      'In an old note, the strange word chatte appeared beside other stuff that needed review.',
      'The clerk made a note of the stuff that still needed review.')
WHERE slug = 'warehouse-homing-ledger'
  AND ('chatte' = ANY("targetWords") OR text LIKE '%the strange word chatte appeared%');

COMMIT;
