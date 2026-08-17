import type { GrammarTopic, Level } from "@/lib/grammar/topics";

export type GrammarDetailSection =
  | {
      kind: "forms";
      title: string;
      items: Array<{
        label: string;
        tone: "positive" | "negative" | "question";
        content: string;
      }>;
    }
  | {
      kind: "bullets";
      title: string;
      icon?: "uses" | "keywords" | "rules";
      items: string[];
      variant?: "plain" | "tags" | "numbered";
      hint?: string;
    }
  | {
      kind: "examples";
      title: string;
      items: string[];
    };

export type GrammarTopicDetail = {
  id: GrammarTopic["id"];
  subtitle?: string;
  icon?: "book";
  sections: GrammarDetailSection[];
};

function makeFormsSection(args: {
  title?: string;
  affirmative: string;
  negative: string;
  interrogative: string;
}): GrammarDetailSection {
  return {
    kind: "forms",
    title: args.title ?? "Formas",
    items: [
      { label: "Afirmativo", tone: "positive", content: args.affirmative },
      { label: "Negativo", tone: "negative", content: args.negative },
      { label: "Interrogativo", tone: "question", content: args.interrogative },
    ],
  };
}

function makeUsesSection(items: string[]): GrammarDetailSection {
  return { kind: "bullets", title: "Usos", icon: "uses", items };
}

function makeExamplesSection(items: string[]): GrammarDetailSection {
  return { kind: "examples", title: "Ejemplos", items };
}

function makeKeywordsSection(items: string[], hint?: string): GrammarDetailSection {
  return {
    kind: "bullets",
    title: "Palabras Clave",
    icon: "keywords",
    hint: hint ?? "Estas palabras suelen indicar que debes usar este tema:",
    items,
    variant: "tags",
  };
}

function makeRulesSection(items: string[]): GrammarDetailSection {
  return {
    kind: "bullets",
    title: "Reglas Importantes",
    icon: "rules",
    items,
    variant: "numbered",
  };
}

function makeTenseDetail(args: {
  id: GrammarTopicDetail["id"];
  subtitle?: string;
  forms: { affirmative: string; negative: string; interrogative: string };
  uses: string[];
  examples: string[];
  keywords?: string[];
  rules?: string[];
}): GrammarTopicDetail {
  return {
    id: args.id,
    subtitle: args.subtitle,
    icon: "book",
    sections: [
      makeFormsSection({
        affirmative: args.forms.affirmative,
        negative: args.forms.negative,
        interrogative: args.forms.interrogative,
      }),
      makeUsesSection(args.uses),
      makeExamplesSection(args.examples),
      args.keywords?.length ? makeKeywordsSection(args.keywords) : undefined,
      args.rules?.length ? makeRulesSection(args.rules) : undefined,
    ].filter(Boolean) as GrammarDetailSection[],
  };
}

function makeNonTenseDetail(args: {
  id: GrammarTopicDetail["id"];
  subtitle?: string;
  forms: { affirmative: string; negative: string; interrogative: string };
  uses: string[];
  examples: string[];
  rules?: string[];
  keywords?: string[];
}): GrammarTopicDetail {
  return {
    id: args.id,
    subtitle: args.subtitle ?? "Guía",
    icon: "book",
    sections: [
      makeFormsSection(args.forms),
      makeUsesSection(args.uses),
      makeExamplesSection(args.examples),
      args.keywords?.length ? makeKeywordsSection(args.keywords) : undefined,
      args.rules?.length ? makeRulesSection(args.rules) : undefined,
    ].filter(Boolean) as GrammarDetailSection[],
  };
}

const verbToBe: GrammarTopicDetail = {
  id: "verb-to-be",
  subtitle: "Basic Structures",
  icon: "book",
  sections: [
    makeFormsSection({
      affirmative: "I am, You are, He/She/It is, We are, They are",
      negative: "I am not (I'm not), You are not (aren't), He/She/It is not (isn't)",
      interrogative: "Am I?, Are you?, Is he/she/it?, Are we?, Are they?",
    }),
    makeUsesSection([
      "Identificar personas o cosas",
      "Describir características",
      "Expresar ubicación",
      "Hablar de profesiones",
    ]),
    makeExamplesSection(["I am a teacher.", "She is from Spain.", "They are at home.", "Is he your brother?"]),
    makeKeywordsSection(["am", "is", "are", "was", "were"], "Estas palabras suelen aparecer con “to be”:"),
    makeRulesSection(["Se usa 'am' solo con 'I'", "Se usa 'is' con he, she, it", "Se usa 'are' con you, we, they"]),
  ],
};

// ====================================================================
// TIEMPOS VERBALES
// ====================================================================

const presentSimple = makeTenseDetail({
  id: "present-simple",
  subtitle: "Tense Guide",
  forms: {
    affirmative: "Subject + base verb (I/you/we/they) / verb+s (he/she/it). Ej: She works.",
    negative: "Subject + do/does not + base verb. Ej: He doesn't work.",
    interrogative: "Do/Does + subject + base verb? Ej: Do you work?",
  },
  uses: ["Rutinas y hábitos", "Verdades generales", "Horarios y programas", "Estados (like, know, want, need)"],
  examples: ["She works every day.", "The sun rises in the east.", "Do you play football?", "He doesn't like coffee."],
  keywords: ["always", "usually", "often", "sometimes", "never", "every day/week"],
  rules: ["En 3ª persona singular añade -s/-es.", "Con 'does' el verbo va en base form.", "Ortografía: study → studies."],
});

const presentContinuous = makeTenseDetail({
  id: "present-continuous",
  subtitle: "Tense Guide",
  forms: {
    affirmative: "Subject + am/is/are + verb-ing. Ej: I am studying.",
    negative: "Subject + am/is/are not + verb-ing. Ej: She isn't working.",
    interrogative: "Am/Is/Are + subject + verb-ing? Ej: Are they coming?",
  },
  uses: ["Acciones en progreso (now)", "Situaciones temporales", "Planes cercanos (futuro)"],
  examples: ["They are studying now.", "I'm meeting him tomorrow.", "Is she working?", "We aren't watching TV."],
  keywords: ["now", "right now", "at the moment", "today", "this week"],
  rules: ["No uses con estados: know, like, want (normalmente).", "Ortografía: make → making; run → running; lie → lying."],
});

const pastSimple = makeTenseDetail({
  id: "past-simple",
  subtitle: "Tense Guide",
  forms: {
    affirmative: "Subject + past verb (regular -ed / irregular). Ej: I visited / I went.",
    negative: "Subject + did not + base verb. Ej: I didn't go.",
    interrogative: "Did + subject + base verb? Ej: Did you visit?",
  },
  uses: ["Acciones terminadas en el pasado", "Secuencia de eventos", "Historias (con tiempo definido)"],
  examples: ["I visited London last year.", "She went home early.", "Did you call him?", "They didn't see it."],
  keywords: ["yesterday", "last week/year", "ago", "in 2019", "when I was..."],
  rules: ["Con 'did' el verbo va en base form.", "Regular: -ed (play → played).", "Irregular: lista (go → went)."],
});

const pastContinuous = makeTenseDetail({
  id: "past-continuous",
  subtitle: "Tense Guide",
  forms: {
    affirmative: "Subject + was/were + verb-ing. Ej: I was cooking.",
    negative: "Subject + was/were not + verb-ing. Ej: They weren't listening.",
    interrogative: "Was/Were + subject + verb-ing? Ej: Were you sleeping?",
  },
  uses: ["Acción en progreso en el pasado", "Contexto en historias", "Dos acciones simultáneas (while)"],
  examples: ["I was cooking when you called.", "They were studying at 8pm.", "Was she working?", "We weren't arguing."],
  keywords: ["while", "when", "at 7pm", "all day", "yesterday at..."],
  rules: ["Past Continuous (acción) + Past Simple (evento) es un patrón común."],
});

const futureWill = makeTenseDetail({
  id: "future-will",
  subtitle: "Tense Guide",
  forms: {
    affirmative: "Subject + will + base verb. Ej: I will help you.",
    negative: "Subject + will not (won't) + base verb. Ej: She won't come.",
    interrogative: "Will + subject + base verb? Ej: Will they arrive?",
  },
  uses: ["Predicciones", "Decisiones espontáneas", "Promesas y ofrecimientos"],
  examples: ["I think it will rain.", "I'll help you.", "Will you join us?", "He won't forget."],
  keywords: ["I think", "probably", "maybe", "tomorrow", "next week"],
  rules: ["Después de will va el verbo en base form.", "Contracción: will not → won't."],
});

const futureGoingTo = makeTenseDetail({
  id: "future-going-to",
  subtitle: "Tense Guide",
  forms: {
    affirmative: "Subject + am/is/are + going to + base verb. Ej: I'm going to study.",
    negative: "Subject + am/is/are not + going to + base verb. Ej: She isn't going to go.",
    interrogative: "Am/Is/Are + subject + going to + base verb? Ej: Are you going to buy it?",
  },
  uses: ["Planes e intenciones", "Predicciones con evidencia"],
  examples: ["I'm going to start a course.", "Look! It's going to fall.", "Are you going to travel?", "He isn't going to change."],
  keywords: ["plan", "intend", "next", "soon", "look!"],
  rules: ["Going to siempre va con 'to' + base verb.", "Muy común para planes ya decididos."],
});

const presentPerfect = makeTenseDetail({
  id: "present-perfect",
  subtitle: "Tense Guide",
  forms: {
    affirmative: "Subject + have/has + past participle. Ej: She has visited.",
    negative: "Subject + have/has not + past participle. Ej: I haven't finished.",
    interrogative: "Have/Has + subject + past participle? Ej: Have you seen it?",
  },
  uses: ["Experiencias (sin tiempo específico)", "Resultados en el presente", "Acciones recientes (just/already/yet)"],
  examples: ["I've been to Paris.", "She has just arrived.", "Have you ever tried sushi?", "He hasn't finished yet."],
  keywords: ["ever", "never", "just", "already", "yet", "recently", "so far"],
  rules: ["No uses con tiempo pasado definido (yesterday, in 2010).", "Have/has depende del sujeto."],
});

const presentPerfectContinuous = makeTenseDetail({
  id: "present-perfect-continuous",
  subtitle: "Tense Guide",
  forms: {
    affirmative: "Subject + have/has been + verb-ing. Ej: I've been studying.",
    negative: "Subject + have/has not been + verb-ing. Ej: She hasn't been working.",
    interrogative: "Have/Has + subject + been + verb-ing? Ej: Have you been waiting?",
  },
  uses: ["Duración desde el pasado hasta ahora", "Enfatiza proceso (no solo resultado)", "Actividad repetida recientemente"],
  examples: ["I've been studying for two hours.", "She has been working a lot lately.", "Have you been waiting long?", "He hasn't been sleeping well."],
  keywords: ["for", "since", "lately", "recently", "all day/week"],
  rules: ["Usa 'for' (duración) y 'since' (punto de inicio)."],
});

const pastPerfect = makeTenseDetail({
  id: "past-perfect",
  subtitle: "Tense Guide",
  forms: {
    affirmative: "Subject + had + past participle. Ej: She had left.",
    negative: "Subject + had not (hadn't) + past participle. Ej: I hadn't seen it.",
    interrogative: "Had + subject + past participle? Ej: Had they finished?",
  },
  uses: ["Acción anterior a otra acción en el pasado", "Explicar causa/resultado en el pasado"],
  examples: ["She had left before I arrived.", "Had you met him before?", "I hadn't eaten, so I was hungry."],
  keywords: ["before", "after", "by the time", "already"],
  rules: ["Se usa con Past Simple para indicar qué pasó primero."],
});

const futureContinuous = makeTenseDetail({
  id: "future-continuous",
  subtitle: "Tense Guide",
  forms: {
    affirmative: "Subject + will be + verb-ing. Ej: I'll be studying.",
    negative: "Subject + will not be + verb-ing. Ej: She won't be working.",
    interrogative: "Will + subject + be + verb-ing? Ej: Will you be waiting?",
  },
  uses: ["Acción en progreso en un momento futuro", "Escenarios futuros (más formal)"],
  examples: ["This time tomorrow, I'll be flying.", "Will you be using the car tonight?", "He won't be sleeping at 6am."],
  keywords: ["this time tomorrow", "at 8pm", "next week at..."],
  rules: ["Útil para imaginar una acción en progreso en el futuro."],
});

const futurePerfect = makeTenseDetail({
  id: "future-perfect",
  subtitle: "Tense Guide",
  forms: {
    affirmative: "Subject + will have + past participle. Ej: I'll have finished.",
    negative: "Subject + will not have + past participle. Ej: She won't have arrived.",
    interrogative: "Will + subject + have + past participle? Ej: Will they have completed it?",
  },
  uses: ["Acción completada antes de un punto futuro", "Metas y fechas límite"],
  examples: ["By next week, I'll have finished the project.", "Will you have arrived by 7?", "She won't have completed it by Friday."],
  keywords: ["by", "by the time", "before", "in two hours"],
  rules: ["Muy común con 'by' + fecha/hora."],
});

// ====================================================================
// OTROS TEMAS (Formas + Usos)
// ====================================================================

const thereIsAre = makeNonTenseDetail({
  id: "there-is-are",
  subtitle: "Basic Structures",
  forms: {
    affirmative: "There is (singular) / There are (plural). Ej: There is a book.",
    negative: "There isn't / There aren't. Ej: There aren't any chairs.",
    interrogative: "Is there...? / Are there...? Ej: Is there a bathroom?",
  },
  uses: ["Decir que algo existe en un lugar", "Hablar de cantidad (a/an, some, any)"],
  examples: ["There is a book on the table.", "There are two chairs.", "Is there any milk?", "There aren't many people."],
  keywords: ["a/an", "some", "any", "many", "much"],
  rules: ["La concordancia depende de singular/plural.", "En preguntas: Is/Are va al inicio."],
});

const comparativesSuperlatives = makeNonTenseDetail({
  id: "comparatives-superlatives",
  subtitle: "Structures",
  forms: {
    affirmative: "Comparative: adj-er / more + adj + than. Superlative: the adj-est / the most + adj.",
    negative: "Not as + adjective + as. Ej: This is not as big as that.",
    interrogative: "Which is + comparative/superlative...? Ej: Which one is bigger?",
  },
  uses: ["Comparar 2 cosas/personas", "Indicar el extremo (el más/menos)"],
  examples: ["This is bigger than that.", "She is the most talented.", "This is not as expensive as that."],
  keywords: ["than", "the", "more", "most", "as ... as"],
  rules: ["1 sílaba: -er/-est (tall → taller).", "2+ sílabas: more/most (beautiful).", "Irregulares: good → better → best."],
});

const quantifiers = makeNonTenseDetail({
  id: "quantifiers",
  subtitle: "Structures",
  forms: {
    affirmative: "Some / a lot of / many / much. Ej: I have some time.",
    negative: "Any / much / many. Ej: I don't have any money.",
    interrogative: "Any / much / many. Ej: Do you have any questions?",
  },
  uses: ["Hablar de cantidad (contable vs incontable)", "Preguntas y negativos con any", "Expresar demasiado/suficiente"],
  examples: ["I don't have much time.", "There are many options.", "Do you have any water?"],
  keywords: ["some", "any", "much", "many", "a lot of", "few", "little"],
  rules: ["Much = incontable; many = contable.", "Some se usa en afirmativas y ofertas/peticiones."],
});

const conditionals = makeNonTenseDetail({
  id: "conditionals-0-1-2-3",
  subtitle: "Structures",
  forms: {
    affirmative: "If + condition, result. (0/1/2/3 según el tiempo).",
    negative: "If + negative condition, result (won't / wouldn't / hadn't...).",
    interrogative: "What happens if...? / Would you... if...?",
  },
  uses: ["0: hechos y reglas", "1: posibilidades reales", "2: situaciones hipotéticas", "3: arrepentimientos en el pasado"],
  examples: ["If it rains, we stay home.", "If I had time, I would travel.", "If I had studied, I would have passed."],
  rules: ["No uses 'will' en la cláusula con 'if' (first conditional).", "0 conditional: present + present."],
});

const relativeClauses = makeNonTenseDetail({
  id: "relative-clauses",
  subtitle: "Structures",
  forms: {
    affirmative: "who/which/that + clause. Ej: The man who called you...",
    negative: "who/which/that + negative clause. Ej: The book that I didn't finish...",
    interrogative: "Questions + clause: Who is the person who...?",
  },
  uses: ["Dar información extra sobre un sustantivo", "Definir exactamente de quién/de qué hablas"],
  examples: ["The man who called you is here.", "This is the place where we met."],
  rules: ["Who = personas; which = cosas; that = ambos (informal).", "En definitorias, a veces se omite that/who cuando es objeto."],
});

const gerundsInfinitives = makeNonTenseDetail({
  id: "gerunds-infinitives",
  subtitle: "Structures",
  forms: {
    affirmative: "Verb + -ing / Verb + to + base. Ej: I enjoy reading / I want to learn.",
    negative: "Verb + not + to / not + -ing. Ej: I decided not to go.",
    interrogative: "What do you enjoy doing? / What do you want to do?",
  },
  uses: ["Después de ciertos verbos (enjoy/avoid → -ing)", "Para planes/decisiones (want/decide → to + verb)", "Después de preposiciones: -ing"],
  examples: ["I enjoy reading.", "I want to learn.", "She decided not to go."],
  rules: ["Después de preposición siempre va -ing.", "Algunos verbos cambian significado (stop, remember, try)."],
});

const connectorsWhile = makeNonTenseDetail({
  id: "connectors-while",
  subtitle: "Connector Guide",
  forms: {
    affirmative: "While + clause, clause. Ej: While I was cooking, she called.",
    negative: "While + negative clause, clause. Ej: While he wasn't looking, it fell.",
    interrogative: "Mejor: What were you doing while...?",
  },
  uses: ["Conectar dos acciones simultáneas", "Dar contexto en historias (past continuous)"],
  examples: ["While I was cooking, she was setting the table."],
  rules: ["While suele acompañar tiempos continuos.", "No confundir con 'during' (preposición + noun)."],
});

const connectorsMeanwhile = makeNonTenseDetail({
  id: "connectors-meanwhile",
  subtitle: "Connector Guide",
  forms: {
    affirmative: "Meanwhile, + sentence. Ej: I was cooking; meanwhile, she cleaned.",
    negative: "Meanwhile, + negative sentence. Ej: Meanwhile, he wasn't paying attention.",
    interrogative: "Meanwhile se usa como conector (no es típico en preguntas directas).",
  },
  uses: ["Introducir una acción paralela", "Cambiar de foco sin perder continuidad"],
  examples: ["I was cooking; meanwhile, she was setting the table."],
  rules: ["Muy bien al inicio de una oración nueva o después de ';'."],
});

const connectorsTime = makeNonTenseDetail({
  id: "connectors-time",
  subtitle: "Connector Guide",
  forms: {
    affirmative: "Once/When/After/Before + clause, clause. Ej: Once I finish, I'll call you.",
    negative: "When + negative clause, clause. Ej: When he doesn't study, he fails.",
    interrogative: "What will you do after you finish? / When will you call?",
  },
  uses: ["Conectar eventos en el tiempo", "Hablar de secuencia y orden"],
  examples: ["Once they move, they will celebrate.", "After I finish, I'll call you."],
  rules: ["En 'time clauses' se usa present para hablar del futuro: Once I finish (no *will finish*)."],
});

const inOrderTo = makeNonTenseDetail({
  id: "in-order-to",
  subtitle: "Purpose",
  forms: {
    affirmative: "In order to + base verb. Ej: I study in order to pass.",
    negative: "In order not to + base verb. Ej: I left early in order not to be late.",
    interrogative: "¿Para qué...? (menos común en inglés con esta estructura).",
  },
  uses: ["Expresar propósito (para...)"],
  examples: ["I study in order to pass the exam.", "She saved money in order to travel."],
  rules: ["Es más formal que 'to + verb'."],
});

const passiveVoice = makeNonTenseDetail({
  id: "passive-voice",
  subtitle: "Advanced",
  forms: {
    affirmative: "Subject + be (tense) + past participle (+ by agent). Ej: The report was written.",
    negative: "Subject + be not + past participle. Ej: The car wasn't repaired.",
    interrogative: "Be + subject + past participle? Ej: Was it delivered?",
  },
  uses: ["Enfocar el resultado/objeto", "Agente desconocido o irrelevante", "Textos formales"],
  examples: ["The report was written yesterday.", "The package has been delivered.", "Was it made in Mexico?"],
  rules: ["El tiempo se marca en el verbo 'be'.", "Agente opcional con 'by'."],
});

const reportedSpeech = makeNonTenseDetail({
  id: "reported-speech",
  subtitle: "Advanced",
  forms: {
    affirmative: "Subject + said/told + (that) + clause. Ej: He said (that) he was tired.",
    negative: "Subject + said + (that) + negative clause. Ej: She said she didn't know.",
    interrogative: "Asked + if/whether / wh- word. Ej: He asked if I was ready.",
  },
  uses: ["Reportar lo que alguien dijo", "Noticias, historias, conversaciones indirectas"],
  examples: ["He said (that) he was tired.", "She told me she was busy.", "He asked if I was ready."],
  rules: ["Backshift: present → past (a veces).", "Told lleva objeto: told me/him."],
});

const wishIfOnly = makeNonTenseDetail({
  id: "wish-if-only",
  subtitle: "Advanced",
  forms: {
    affirmative: "Wish + past simple (presente irreal) / Wish + past perfect (pasado).",
    negative: "Wish + negative clause. Ej: I wish I didn't have to work.",
    interrogative: "Normalmente no se usa como pregunta; expresa deseo/arrepentimiento.",
  },
  uses: ["Expresar deseos", "Arrepentimientos", "Quejas"],
  examples: ["I wish I had studied more.", "If only I were taller."],
  rules: ["Con 'were' para todos en formal: If I were..."],
});

const inversionBasic = makeNonTenseDetail({
  id: "inversion-basic",
  subtitle: "Advanced",
  forms: {
    affirmative: "Negative adverb + auxiliary + subject + verb. Ej: Never have I seen...",
    negative: "La inversión suele empezar con negative adverbs (never, hardly...).",
    interrogative: "Se parece a preguntas porque invierte auxiliar y sujeto.",
  },
  uses: ["Dar énfasis (formal)", "Escritura avanzada"],
  examples: ["Never have I seen such a thing.", "Hardly had I arrived when..."],
  rules: ["Usa el auxiliar correcto (have/has/had/do/does/did)."],
});

const cleftSentences = makeNonTenseDetail({
  id: "cleft-sentences",
  subtitle: "Advanced",
  forms: {
    affirmative: "It is/was + focus + that/who + clause. Ej: It was John who called.",
    negative: "It isn't/wasn't + focus + that/who...",
    interrogative: "Is it + focus + that...? (menos común).",
  },
  uses: ["Enfatizar información", "Contrastar ideas"],
  examples: ["It was John who called me.", "It is coffee that I need."],
  rules: ["Who para personas; that para cosas."],
});

const subjunctive = makeNonTenseDetail({
  id: "subjunctive",
  subtitle: "Advanced",
  forms: {
    affirmative: "It is essential/important that + subject + base verb. Ej: ...that he be present.",
    negative: "It is essential that + subject + not + base verb. Ej: ...that he not be late.",
    interrogative: "Is it essential that + clause...? (raro; formal).",
  },
  uses: ["Recomendaciones y requisitos formales", "Sugerencias y demandas"],
  examples: ["It is essential that he be present.", "They suggested that she take a break."],
  rules: ["En subjuntivo se usa base verb (no 'is/are')."],
});

export const GRAMMAR_DETAILS: Record<string, GrammarTopicDetail> = {
  [verbToBe.id]: verbToBe,

  [presentSimple.id]: presentSimple,
  [presentContinuous.id]: presentContinuous,
  [pastSimple.id]: pastSimple,
  [pastContinuous.id]: pastContinuous,
  [futureWill.id]: futureWill,
  [futureGoingTo.id]: futureGoingTo,
  [presentPerfect.id]: presentPerfect,
  [presentPerfectContinuous.id]: presentPerfectContinuous,
  [pastPerfect.id]: pastPerfect,
  [futureContinuous.id]: futureContinuous,
  [futurePerfect.id]: futurePerfect,

  [thereIsAre.id]: thereIsAre,
  [comparativesSuperlatives.id]: comparativesSuperlatives,
  [quantifiers.id]: quantifiers,
  [conditionals.id]: conditionals,
  [relativeClauses.id]: relativeClauses,
  [gerundsInfinitives.id]: gerundsInfinitives,
  [connectorsWhile.id]: connectorsWhile,
  [connectorsMeanwhile.id]: connectorsMeanwhile,
  [connectorsTime.id]: connectorsTime,
  [inOrderTo.id]: inOrderTo,
  [passiveVoice.id]: passiveVoice,
  [reportedSpeech.id]: reportedSpeech,
  [wishIfOnly.id]: wishIfOnly,
  [inversionBasic.id]: inversionBasic,
  [cleftSentences.id]: cleftSentences,
  [subjunctive.id]: subjunctive,
};

export function getGrammarDetail(topic: GrammarTopic): GrammarTopicDetail {
  const found = GRAMMAR_DETAILS[topic.id];
  if (found) return found;

  return {
    id: topic.id,
    subtitle: "Guía",
    icon: "book",
    sections: [
      makeFormsSection({
        affirmative: topic.summary,
        negative: "—",
        interrogative: "—",
      }),
      makeUsesSection(["Lee el resumen y practica con tus propios ejemplos."]),
      makeExamplesSection(topic.examples ?? []),
      makeRulesSection(["Practica: crea 3 oraciones en afirmativo, 3 en negativo y 3 en pregunta."]),
    ],
  };
}

export function levelLabel(level: Level) {
  return level;
}
