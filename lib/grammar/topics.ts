export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type GrammarCategory =
  | "Conectores"
  | "Tiempos Verbales"
  | "Estructuras Centrales"
  | "Avanzado (C1-C2)";

export type GrammarTopic = {
  id: string;
  title: string;
  level: Level;
  category: GrammarCategory;
  summary: string;
  examples?: string[];
};

export const LEVEL_COLORS: Record<Level, string> = {
  A1: "#4ade80",
  A2: "#86efac",
  B1: "#60a5fa",
  B2: "#3b82f6",
  C1: "#c084fc",
  C2: "#a855f7",
};

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: "verb-to-be",
    title: "Verb To Be",
    level: "A1",
    category: "Estructuras Centrales",
    summary: "Afirmativo, negativo, interrogativo y usos básicos.",
    examples: ["I am a student.", "Are you ready?"],
  },
  {
    id: "present-simple",
    title: "Present Simple",
    level: "A1",
    category: "Tiempos Verbales",
    summary: "Rutinas, hábitos, verdades generales y horarios.",
    examples: ["She works every day.", "The sun rises in the east."],
  },
  {
    id: "present-continuous",
    title: "Present Continuous",
    level: "A1",
    category: "Tiempos Verbales",
    summary: "Acciones en progreso y planes cercanos.",
    examples: ["They are studying now.", "I'm meeting him tomorrow."],
  },
  {
    id: "past-simple",
    title: "Past Simple",
    level: "A2",
    category: "Tiempos Verbales",
    summary: "Acciones terminadas en el pasado (con marcadores de tiempo).",
    examples: ["I visited London last year."],
  },
  {
    id: "past-continuous",
    title: "Past Continuous",
    level: "A2",
    category: "Tiempos Verbales",
    summary: "Acciones en progreso en el pasado y contexto.",
    examples: ["I was cooking when you called."],
  },
  {
    id: "future-will",
    title: "Future (Will)",
    level: "A2",
    category: "Tiempos Verbales",
    summary: "Predicciones, decisiones espontáneas y promesas.",
    examples: ["I think it will rain.", "I'll help you."],
  },
  {
    id: "future-going-to",
    title: "Future (Going To)",
    level: "A2",
    category: "Tiempos Verbales",
    summary: "Planes e intenciones; predicciones con evidencia.",
    examples: ["I'm going to start a course.", "Look! It's going to fall."],
  },
  {
    id: "there-is-are",
    title: "There is / There are",
    level: "A1",
    category: "Estructuras Centrales",
    summary: "Para describir existencia/cantidad en lugares.",
    examples: ["There is a book on the table.", "There are two chairs."],
  },
  {
    id: "comparatives-superlatives",
    title: "Comparatives & Superlatives",
    level: "A2",
    category: "Estructuras Centrales",
    summary: "Reglas para comparar: -er/more y the -est/most.",
    examples: ["This is bigger than that.", "She is the most talented."],
  },
  {
    id: "quantifiers",
    title: "Quantifiers",
    level: "A2",
    category: "Estructuras Centrales",
    summary: "Some/any, much/many, a lot of, few/little, etc.",
    examples: ["I don't have much time.", "There are many options."],
  },
  {
    id: "present-perfect",
    title: "Present Perfect Simple",
    level: "B1",
    category: "Tiempos Verbales",
    summary: "Experiencias, cambios, resultados y acciones recientes.",
    examples: ["I've been to Paris.", "She has just arrived."],
  },
  {
    id: "future-continuous",
    title: "Future Continuous",
    level: "B1",
    category: "Tiempos Verbales",
    summary: "Acciones que estarán en progreso en un momento futuro.",
    examples: ["This time tomorrow, I'll be flying."],
  },
  {
    id: "conditionals-0-1-2-3",
    title: "Conditionals (0–3)",
    level: "B1",
    category: "Estructuras Centrales",
    summary:
      "Estructuras condicionales y sus usos: hechos, posibilidades y situaciones irreales.",
    examples: ["If it rains, we stay home.", "If I had time, I would travel."],
  },
  {
    id: "relative-clauses",
    title: "Relative Clauses",
    level: "B1",
    category: "Estructuras Centrales",
    summary: "Who/which/that/where/when y cláusulas definitorias.",
    examples: ["The man who called you is here."],
  },
  {
    id: "gerunds-infinitives",
    title: "Gerunds & Infinitives",
    level: "B1",
    category: "Estructuras Centrales",
    summary: "Verbos que van con -ing vs to + verbo; diferencias de significado.",
    examples: ["I enjoy reading.", "I want to learn."],
  },
  {
    id: "connectors-while",
    title: "While (mientras)",
    level: "A2",
    category: "Conectores",
    summary: "Úsalo como conjunción para conectar dos acciones simultáneas.",
    examples: ["While I was cooking, she was setting the table."],
  },
  {
    id: "connectors-meanwhile",
    title: "Meanwhile",
    level: "B1",
    category: "Conectores",
    summary: "Úsalo al principio de una oración nueva o después de un punto y coma.",
    examples: ["I was cooking; meanwhile, she was setting the table."],
  },
  {
    id: "connectors-time",
    title: "Once / When / After / Before",
    level: "B1",
    category: "Conectores",
    summary:
      "La cláusula con el conector va en presente; la otra parte puede ir en futuro (will).",
    examples: ["Once they move, they will celebrate."],
  },
  {
    id: "in-order-to",
    title: "In order to",
    level: "A2",
    category: "Conectores",
    summary: "In order + to + verbo base para expresar propósito.",
    examples: ["I study in order to pass the exam."],
  },
  {
    id: "past-perfect",
    title: "Past Perfect",
    level: "B2",
    category: "Tiempos Verbales",
    summary: "Acción anterior a otra acción en el pasado.",
    examples: ["She had left before I arrived."],
  },
  {
    id: "present-perfect-continuous",
    title: "Present Perfect Continuous",
    level: "B2",
    category: "Tiempos Verbales",
    summary: "Duración/continuidad desde el pasado hasta ahora.",
    examples: ["I've been studying for two hours."],
  },
  {
    id: "future-perfect",
    title: "Future Perfect",
    level: "C1",
    category: "Tiempos Verbales",
    summary: "Acciones que estarán completas antes de un punto futuro.",
    examples: ["By next week, I'll have finished the project."],
  },
  {
    id: "passive-voice",
    title: "Passive Voice (all tenses)",
    level: "B2",
    category: "Avanzado (C1-C2)",
    summary: "Estructura be + past participle; foco en el objeto/resultado.",
    examples: ["The report was written yesterday."],
  },
  {
    id: "reported-speech",
    title: "Reported Speech",
    level: "B2",
    category: "Avanzado (C1-C2)",
    summary: "Cambios de tiempo, pronombres y expresiones de tiempo/lugar.",
    examples: ["He said (that) he was tired."],
  },
  {
    id: "wish-if-only",
    title: "Wish / If only (advanced)",
    level: "C1",
    category: "Avanzado (C1-C2)",
    summary: "Deseos y arrepentimientos en presente/pasado; matices.",
    examples: ["I wish I had studied more."],
  },
  {
    id: "inversion-basic",
    title: "Inversión (basic)",
    level: "C1",
    category: "Avanzado (C1-C2)",
    summary: "Estructuras con inversión para énfasis (Never/Not only/Hardly...).",
    examples: ["Never have I seen such a thing."],
  },
  {
    id: "cleft-sentences",
    title: "Cleft sentences",
    level: "C2",
    category: "Avanzado (C1-C2)",
    summary: "It is/was... that/who... para enfatizar partes de la oración.",
    examples: ["It was John who called me."],
  },
  {
    id: "subjunctive",
    title: "Subjunctive mood",
    level: "C2",
    category: "Avanzado (C1-C2)",
    summary: "It is essential that + base verb; sugerencias y formalidad.",
    examples: ["It is essential that he be present."],
  },
];

