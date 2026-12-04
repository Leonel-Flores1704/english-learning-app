BEGIN;

-- Keep display text intact while comparing normalized terms and meanings.
CREATE FUNCTION content_sense_key(value text) RETURNS text
LANGUAGE sql IMMUTABLE STRICT PARALLEL SAFE AS $$
  SELECT lower(btrim(regexp_replace(translate(normalize(value, NFKC),
    U&'\2018\2019', repeat(chr(39), 2)), '[[:space:]]+', ' ', 'g')))
$$;

CREATE UNIQUE INDEX vocabulary_public_sense ON "Vocabulary"
  (content_sense_key(word), type, content_sense_key(meaning)) WHERE "userId" IS NULL;
CREATE UNIQUE INDEX vocabulary_personal_sense ON "Vocabulary"
  ("userId", content_sense_key(word), type, content_sense_key(meaning)) WHERE "userId" IS NOT NULL;
CREATE UNIQUE INDEX verb_sense ON "Verb"
  (content_sense_key(base), type, content_sense_key(meaning));
CREATE UNIQUE INDEX phrasal_verb_sense ON "PhrasalVerb"
  (content_sense_key(verb), category, content_sense_key(meaning));
CREATE UNIQUE INDEX connector_sense ON "Connector"
  (content_sense_key(word), content_sense_key(meaning));

COMMIT;
