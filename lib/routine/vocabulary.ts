export type VocabularyMatch = {
  term: string;
  matched: boolean;
};

export function countWords(text: string) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function normalizeVocabularyText(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}'\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getVocabularyMatches(text: string, targetVocabulary: string[]): VocabularyMatch[] {
  const normalizedText = ` ${normalizeVocabularyText(text)} `;

  return targetVocabulary.map((term) => {
    const normalizedTerm = normalizeVocabularyText(term);
    if (!normalizedTerm) {
      return { term, matched: false };
    }

    const pattern = new RegExp(`(^|\\s)${escapeRegExp(normalizedTerm)}(\\s|$)`, "u");
    return {
      term,
      matched: pattern.test(normalizedText),
    };
  });
}

