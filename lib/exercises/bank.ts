import { shuffleArray } from "@/lib/shuffle";

export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export const QUESTION_TYPE_DEFINITIONS = [
  { type: "present_simple_affirmative", title: "Present simple afirmativo", level: "A1" },
  { type: "present_simple_negative", title: "Present simple negativo", level: "A1" },
  { type: "present_simple_question", title: "Present simple pregunta", level: "A1" },
  { type: "present_continuous", title: "Present continuous", level: "A2" },
  { type: "past_simple_regular", title: "Past simple regular", level: "A2" },
  { type: "past_simple_irregular", title: "Past simple irregular", level: "A2" },
  { type: "past_continuous", title: "Past continuous", level: "B1" },
  { type: "present_perfect", title: "Present perfect", level: "B1" },
  { type: "future_will", title: "Future with will", level: "A2" },
  { type: "going_to_future", title: "Going to future", level: "A2" },
  { type: "first_conditional", title: "First conditional", level: "B1" },
  { type: "second_conditional", title: "Second conditional", level: "B2" },
  { type: "third_conditional", title: "Third conditional", level: "C1" },
  { type: "comparative_adjectives", title: "Comparatives", level: "A2" },
  { type: "superlative_adjectives", title: "Superlatives", level: "A2" },
  { type: "modal_can", title: "Modal can", level: "A1" },
  { type: "modal_should_must", title: "Modal should / must", level: "A2" },
  { type: "articles", title: "Articles", level: "A1" },
  { type: "prepositions", title: "Prepositions", level: "A1" },
  { type: "pronouns", title: "Pronouns", level: "A1" },
  { type: "gerunds_infinitives", title: "Gerunds / infinitives", level: "B1" },
  { type: "phrasal_verbs", title: "Phrasal verbs", level: "B1" },
  { type: "relative_clauses", title: "Relative clauses", level: "B2" },
  { type: "passive_voice", title: "Passive voice", level: "B1" },
  { type: "reported_speech", title: "Reported speech", level: "B2" },
  { type: "question_tags", title: "Question tags", level: "B1" },
  { type: "quantifiers", title: "Quantifiers", level: "A2" },
  { type: "linkers", title: "Linkers", level: "B2" },
  { type: "collocations", title: "Collocations", level: "B1" },
  { type: "vocabulary_context", title: "Vocabulary in context", level: "B2" },
] as const;

export type ExerciseType = (typeof QUESTION_TYPE_DEFINITIONS)[number]["type"];

export interface ExerciseBlueprint {
  id: string;
  type: ExerciseType;
  title: string;
  level: Level;
  prompt: string;
  correctAnswer: string;
  distractors: string[];
  explanation: string;
  hint?: string;
}

export interface ExerciseQuestion extends Omit<ExerciseBlueprint, "distractors"> {
  options: string[];
}

export interface ExerciseDeck {
  version: 3;
  remainingByType: Record<ExerciseType, string[]>;
}

export const SESSION_SIZE = QUESTION_TYPE_DEFINITIONS.length;
export const VARIANTS_PER_TYPE = 67;


type QuestionTypeDefinition = (typeof QUESTION_TYPE_DEFINITIONS)[number];

type SubjectProfile = {
  text: string;
  be: "am" | "is" | "are";
  doAux: "do" | "does";
  isThirdSingular: boolean;
};

type ActionProfile = {
  kind: "regular" | "irregular";
  base: string;
  third: string;
  past: string;
  participle: string;
  ing: string;
  object: string;
  habit: string;
  now: string;
  pastTime: string;
  future: string;
};

type AdjectiveProfile = {
  base: string;
  comparative: string;
  superlative: string;
  noun: string;
};

type ArticleNoun = {
  word: string;
  article: "a" | "an" | "the";
};

type SimplePrompt = {
  prompt: string;
  answer: string;
  distractors: string[];
  hint?: string;
  explanation: string;
};

const SUBJECTS: SubjectProfile[] = [
  { text: "She", be: "is", doAux: "does", isThirdSingular: true },
  { text: "He", be: "is", doAux: "does", isThirdSingular: true },
  { text: "My sister", be: "is", doAux: "does", isThirdSingular: true },
  { text: "The dog", be: "is", doAux: "does", isThirdSingular: true },
  { text: "I", be: "am", doAux: "do", isThirdSingular: false },
  { text: "You", be: "are", doAux: "do", isThirdSingular: false },
  { text: "We", be: "are", doAux: "do", isThirdSingular: false },
  { text: "They", be: "are", doAux: "do", isThirdSingular: false },
  { text: "The students", be: "are", doAux: "do", isThirdSingular: false },
  { text: "Anna and Tom", be: "are", doAux: "do", isThirdSingular: false },
];

const ACTIONS: ActionProfile[] = [
  { kind: "regular", base: "work", third: "works", past: "worked", participle: "worked", ing: "working", object: "at the office", habit: "every morning", now: "right now", pastTime: "last Friday", future: "tomorrow" },
  { kind: "regular", base: "study", third: "studies", past: "studied", participle: "studied", ing: "studying", object: "English", habit: "after dinner", now: "right now", pastTime: "yesterday", future: "next week" },
  { kind: "regular", base: "watch", third: "watches", past: "watched", participle: "watched", ing: "watching", object: "TV", habit: "at night", now: "right now", pastTime: "last night", future: "tonight" },
  { kind: "regular", base: "cook", third: "cooks", past: "cooked", participle: "cooked", ing: "cooking", object: "dinner", habit: "on Sundays", now: "right now", pastTime: "yesterday", future: "tomorrow" },
  { kind: "regular", base: "play", third: "plays", past: "played", participle: "played", ing: "playing", object: "the guitar", habit: "on weekends", now: "right now", pastTime: "last weekend", future: "next weekend" },
  { kind: "regular", base: "listen", third: "listens", past: "listened", participle: "listened", ing: "listening", object: "to podcasts", habit: "every day", now: "right now", pastTime: "last weekend", future: "tonight" },
  { kind: "regular", base: "call", third: "calls", past: "called", participle: "called", ing: "calling", object: "her mother", habit: "every afternoon", now: "right now", pastTime: "last night", future: "later" },
  { kind: "regular", base: "send", third: "sends", past: "sent", participle: "sent", ing: "sending", object: "messages", habit: "after class", now: "right now", pastTime: "last week", future: "tomorrow" },
  { kind: "irregular", base: "go", third: "goes", past: "went", participle: "gone", ing: "going", object: "to school", habit: "every Monday", now: "right now", pastTime: "yesterday", future: "next Monday" },
  { kind: "irregular", base: "write", third: "writes", past: "wrote", participle: "written", ing: "writing", object: "emails", habit: "at work", now: "right now", pastTime: "last night", future: "tomorrow" },
  { kind: "irregular", base: "read", third: "reads", past: "read", participle: "read", ing: "reading", object: "novels", habit: "before bed", now: "right now", pastTime: "last night", future: "tonight" },
  { kind: "irregular", base: "drink", third: "drinks", past: "drank", participle: "drunk", ing: "drinking", object: "coffee", habit: "in the morning", now: "right now", pastTime: "yesterday", future: "later" },
  { kind: "irregular", base: "drive", third: "drives", past: "drove", participle: "driven", ing: "driving", object: "to the office", habit: "every morning", now: "right now", pastTime: "last week", future: "tomorrow" },
  { kind: "irregular", base: "buy", third: "buys", past: "bought", participle: "bought", ing: "buying", object: "groceries", habit: "on Fridays", now: "right now", pastTime: "yesterday", future: "soon" },
  { kind: "irregular", base: "make", third: "makes", past: "made", participle: "made", ing: "making", object: "plans", habit: "on weekends", now: "right now", pastTime: "last weekend", future: "tomorrow" },
  { kind: "irregular", base: "take", third: "takes", past: "took", participle: "taken", ing: "taking", object: "notes", habit: "in class", now: "right now", pastTime: "yesterday", future: "later" },
];

const REGULAR_ACTIONS = ACTIONS.filter((action) => action.kind === "regular");
const IRREGULAR_ACTIONS = ACTIONS.filter((action) => action.kind === "irregular");

const ADJECTIVES: AdjectiveProfile[] = [
  { base: "big", comparative: "bigger", superlative: "biggest", noun: "house" },
  { base: "small", comparative: "smaller", superlative: "smallest", noun: "room" },
  { base: "easy", comparative: "easier", superlative: "easiest", noun: "exercise" },
  { base: "good", comparative: "better", superlative: "best", noun: "player" },
  { base: "bad", comparative: "worse", superlative: "worst", noun: "idea" },
  { base: "fast", comparative: "faster", superlative: "fastest", noun: "car" },
  { base: "careful", comparative: "more careful", superlative: "most careful", noun: "student" },
  { base: "expensive", comparative: "more expensive", superlative: "most expensive", noun: "phone" },
  { base: "comfortable", comparative: "more comfortable", superlative: "most comfortable", noun: "chair" },
  { base: "important", comparative: "more important", superlative: "most important", noun: "message" },
];

const ARTICLES: ArticleNoun[] = [
  { word: "umbrella", article: "an" },
  { word: "hour", article: "an" },
  { word: "apple", article: "an" },
  { word: "honest answer", article: "an" },
  { word: "university", article: "a" },
  { word: "book", article: "a" },
  { word: "hotel", article: "a" },
  { word: "orange", article: "an" },
  { word: "car", article: "a" },
  { word: "engineer", article: "an" },
];

const PREPOSITIONS: SimplePrompt[] = [
  { prompt: "The keys are ___ the table.", answer: "on", distractors: ["in", "at", "under"], explanation: "Usamos on para superficies.", hint: "Superficie" },
  { prompt: "The cat is ___ the chair.", answer: "under", distractors: ["on", "in", "between"], explanation: "Under significa debajo de algo.", hint: "Debajo" },
  { prompt: "The meeting starts ___ 3 p.m.", answer: "at", distractors: ["in", "on", "under"], explanation: "At se usa con horas exactas.", hint: "Hora exacta" },
  { prompt: "The documents are ___ the folder.", answer: "in", distractors: ["on", "at", "beside"], explanation: "In se usa para espacios cerrados.", hint: "Dentro" },
  { prompt: "The school is ___ the park and the library.", answer: "between", distractors: ["among", "behind", "under"], explanation: "Between se usa para dos elementos.", hint: "Dos puntos" },
  { prompt: "The car is ___ the house.", answer: "in front of", distractors: ["next to", "behind", "across"], explanation: "In front of indica delante de algo.", hint: "Delante" },
  { prompt: "The bag is ___ the sofa.", answer: "beside", distractors: ["above", "near", "through"], explanation: "Beside significa junto a.", hint: "Al lado" },
  { prompt: "The lamp hangs ___ the table.", answer: "above", distractors: ["below", "under", "over", "inside"], explanation: "Above indica por encima de algo.", hint: "Por encima" },
  { prompt: "The bus stop is ___ the cinema.", answer: "near", distractors: ["into", "outside", "through"], explanation: "Near significa cerca de.", hint: "Cerca" },
  { prompt: "The dog ran ___ the garden gate.", answer: "through", distractors: ["between", "under", "behind"], explanation: "Through indica movimiento por dentro de algo.", hint: "Atravesar" },
];

const PRONOUNS: SimplePrompt[] = [
  { prompt: "___ am reading a book.", answer: "I", distractors: ["me", "he", "they"], explanation: "Usamos I como pronombre sujeto.", hint: "Sujeto" },
  { prompt: "Can you help ___?", answer: "me", distractors: ["I", "he", "we"], explanation: "Usamos me como objeto.", hint: "Objeto" },
  { prompt: "This is Anna. ___ is my cousin.", answer: "She", distractors: ["Her", "He", "They"], explanation: "Usamos she para una mujer o chica.", hint: "Ella" },
  { prompt: "I saw John and Mary. ___ were happy.", answer: "They", distractors: ["Them", "We", "He"], explanation: "Usamos they para plural.", hint: "Plural" },
  { prompt: "This bag is mine. ___ is yours.", answer: "That", distractors: ["It", "He", "She"], explanation: "That puede referirse a algo más lejano.", hint: "Referencia" },
  { prompt: "The teacher called ___ after class.", answer: "us", distractors: ["we", "I", "they"], explanation: "Us es objeto del pronombre we.", hint: "Objeto plural" },
  { prompt: "My brother lost ___ keys.", answer: "his", distractors: ["he", "him", "their"], explanation: "His es el posesivo de he.", hint: "Posesivo" },
  { prompt: "Please give the book to ___.", answer: "her", distractors: ["she", "I", "they"], explanation: "Her es pronombre objeto.", hint: "Objeto femenino" },
  { prompt: "The players finished the match and ___ celebrated.", answer: "they", distractors: ["them", "their", "it"], explanation: "They es sujeto plural.", hint: "Sujeto plural" },
  { prompt: "I called my parents and talked to ___.", answer: "them", distractors: ["they", "their", "us"], explanation: "Them es objeto plural.", hint: "Objeto plural" },
];

const GERUND_SCENES: SimplePrompt[] = [
  { prompt: "I enjoy ___ music.", answer: "listening to", distractors: ["listen to", "to listen to", "listened to"], explanation: "Enjoy va seguido de gerundio.", hint: "-ing" },
  { prompt: "She decided ___ early.", answer: "to leave", distractors: ["leaving", "leave", "left"], explanation: "Decide va seguido de infinitivo.", hint: "to + verbo" },
  { prompt: "They finished ___ the project.", answer: "doing", distractors: ["to do", "do", "did"], explanation: "Finish va seguido de gerundio.", hint: "-ing" },
  { prompt: "We hope ___ you soon.", answer: "to see", distractors: ["seeing", "see", "saw"], explanation: "Hope suele ir con infinitivo.", hint: "to + verbo" },
  { prompt: "He avoided ___ the question.", answer: "answering", distractors: ["to answer", "answer", "answered"], explanation: "Avoid va con gerundio.", hint: "-ing" },
  { prompt: "I need ___ some rest.", answer: "to get", distractors: ["getting", "get", "got"], explanation: "Need puede ir con infinitivo.", hint: "to + verbo" },
  { prompt: "We discussed ___ to the beach.", answer: "going", distractors: ["to go", "go", "went"], explanation: "Discuss va con gerundio.", hint: "-ing" },
  { prompt: "She promised ___ on time.", answer: "to arrive", distractors: ["arriving", "arrive", "arrived"], explanation: "Promise va con infinitivo.", hint: "to + verbo" },
  { prompt: "They keep ___ late.", answer: "arriving", distractors: ["to arrive", "arrive", "arrived"], explanation: "Keep va con gerundio.", hint: "-ing" },
  { prompt: "He offered ___ me home.", answer: "to drive", distractors: ["driving", "drive", "drove"], explanation: "Offer va seguido de infinitivo.", hint: "to + verbo" },
];

const PHRASAL_VERBS: SimplePrompt[] = [
  { prompt: "Please ___ the lights before you leave.", answer: "turn off", distractors: ["turn on", "look after", "pick up"], explanation: "Turn off significa apagar.", hint: "Apagar" },
  { prompt: "Can you ___ my little brother this afternoon?", answer: "look after", distractors: ["give up", "turn off", "break down"], explanation: "Look after significa cuidar.", hint: "Cuidar" },
  { prompt: "I will ___ you at the station.", answer: "pick up", distractors: ["put on", "take off", "set up"], explanation: "Pick up significa recoger a alguien.", hint: "Recoger" },
  { prompt: "She needs to ___ the mountain of work.", answer: "deal with", distractors: ["come across", "give in", "turn into"], explanation: "Deal with significa lidiar con.", hint: "Lidiar" },
  { prompt: "We should ___ this new idea.", answer: "bring up", distractors: ["look for", "run out", "set off"], explanation: "Bring up significa mencionar.", hint: "Mencionar" },
  { prompt: "The plane will ___ at 8 p.m.", answer: "take off", distractors: ["put off", "turn off", "give up"], explanation: "Take off significa despegar.", hint: "Despegar" },
  { prompt: "Please ___ your jacket before you go out.", answer: "put on", distractors: ["put off", "take off", "hold on"], explanation: "Put on significa ponerse ropa.", hint: "Ponerse" },
  { prompt: "I can't ___ this noise anymore.", answer: "put up with", distractors: ["get over", "run into", "take after"], explanation: "Put up with significa soportar.", hint: "Soportar" },
  { prompt: "He wants to ___ smoking this year.", answer: "give up", distractors: ["take up", "look up", "turn down"], explanation: "Give up significa abandonar.", hint: "Dejar" },
  { prompt: "We need to ___ the meeting until Monday.", answer: "put off", distractors: ["put on", "take off", "bring back"], explanation: "Put off significa posponer.", hint: "Posponer" },
];

const RELATIVE_CLAUSES: SimplePrompt[] = [
  { prompt: "The woman ___ called is my aunt.", answer: "who", distractors: ["which", "where", "whose"], explanation: "Who se usa para personas.", hint: "Persona" },
  { prompt: "The book ___ I bought is interesting.", answer: "that", distractors: ["who", "where", "whose"], explanation: "That se usa para cosas.", hint: "Cosa" },
  { prompt: "The place ___ we met was quiet.", answer: "where", distractors: ["who", "which", "whose"], explanation: "Where se usa para lugares.", hint: "Lugar" },
  { prompt: "The boy ___ bike was stolen is upset.", answer: "whose", distractors: ["who", "that", "where"], explanation: "Whose indica posesión.", hint: "Posesión" },
  { prompt: "The restaurant ___ we ate yesterday was expensive.", answer: "where", distractors: ["who", "which", "whose"], explanation: "Where se usa para lugares.", hint: "Lugar" },
  { prompt: "The movie ___ won the prize was excellent.", answer: "that", distractors: ["who", "where", "whose"], explanation: "That se usa para cosas o animales.", hint: "Cosa" },
  { prompt: "The scientist ___ discovered the cure is famous.", answer: "who", distractors: ["which", "where", "whose"], explanation: "Who se usa para personas.", hint: "Persona" },
  { prompt: "The car ___ engine failed is mine.", answer: "whose", distractors: ["who", "that", "where"], explanation: "Whose indica que algo pertenece a alguien.", hint: "Pertenencia" },
  { prompt: "The town ___ I grew up is near the sea.", answer: "where", distractors: ["who", "which", "whose"], explanation: "Where se usa para lugares.", hint: "Lugar" },
  { prompt: "The team ___ won the final celebrated all night.", answer: "that", distractors: ["who", "where", "whose"], explanation: "That funciona para grupos o cosas.", hint: "Grupo" },
];

const PASSIVE_SCENES: SimplePrompt[] = [
  { prompt: "The report ___ by the manager yesterday.", answer: "was written", distractors: ["wrote", "is writing", "has written"], explanation: "La pasiva usa be + participio.", hint: "Pasiva" },
  { prompt: "The houses ___ by the students last month.", answer: "were painted", distractors: ["painted", "are painting", "have painted"], explanation: "Para plural pasado usamos were + participio.", hint: "Plural" },
  { prompt: "The room ___ every morning.", answer: "is cleaned", distractors: ["cleaned", "cleans", "was cleaning"], explanation: "La pasiva presente usa is/are + participio.", hint: "Presente" },
  { prompt: "The prizes ___ next week.", answer: "will be awarded", distractors: ["are awarding", "will award", "were awarded"], explanation: "El futuro pasivo usa will be + participio.", hint: "Futuro" },
  { prompt: "The letters ___ by the secretary right now.", answer: "are being typed", distractors: ["type", "are typing", "were typed"], explanation: "La pasiva continua usa be being + participio.", hint: "Pasiva continua" },
  { prompt: "The cake ___ by my sister last night.", answer: "was baked", distractors: ["baked", "is baking", "has baked"], explanation: "La pasiva en pasado usa was/were + participio.", hint: "Pasado" },
  { prompt: "The bridge ___ by the engineers in 2020.", answer: "was built", distractors: ["built", "builds", "is building"], explanation: "Be + participio forma la voz pasiva.", hint: "Pasiva" },
  { prompt: "The tickets ___ online every day.", answer: "are sold", distractors: ["sold", "sells", "is selling"], explanation: "Para plural presente usamos are + participio.", hint: "Plural" },
  { prompt: "The message ___ by email tomorrow.", answer: "will be sent", distractors: ["will send", "is sent", "was sent"], explanation: "El futuro pasivo usa will be + participio.", hint: "Futuro" },
  { prompt: "The photos ___ by the photographer now.", answer: "are being edited", distractors: ["edited", "are editing", "were edited"], explanation: "La pasiva continua describe una acción en progreso.", hint: "Ahora" },
];

const REPORTED_SCENES: SimplePrompt[] = [
  { prompt: "He said he ___ tired.", answer: "was", distractors: ["is", "were", "be"], explanation: "En reported speech cambiamos el tiempo verbal hacia atrás.", hint: "Backshift" },
  { prompt: "She said she ___ call later.", answer: "would", distractors: ["will", "can", "did"], explanation: "Will suele pasar a would.", hint: "Futuro -> would" },
  { prompt: "They said they ___ finished.", answer: "had", distractors: ["have", "has", "will"], explanation: "Present perfect suele pasar a past perfect.", hint: "Had" },
  { prompt: "He said he ___ to the park yesterday.", answer: "had gone", distractors: ["went", "has gone", "will go"], explanation: "La acción anterior pasa a past perfect.", hint: "Pasado previo" },
  { prompt: "She said she ___ help me.", answer: "could", distractors: ["can", "will", "must"], explanation: "Can suele pasar a could.", hint: "Modal" },
  { prompt: "He said he ___ to study more.", answer: "needed", distractors: ["needs", "need", "will need"], explanation: "Need puede retroceder a needed.", hint: "Tiempo pasado" },
  { prompt: "They said they ___ late again.", answer: "were", distractors: ["are", "is", "will be"], explanation: "We backshift the verb after said.", hint: "Backshift" },
  { prompt: "She told me she ___ the keys.", answer: "had lost", distractors: ["lost", "loses", "has lost"], explanation: "La pérdida anterior pasa a past perfect.", hint: "Had + participio" },
  { prompt: "He said he ___ see the doctor soon.", answer: "would", distractors: ["will", "can", "did"], explanation: "Will suele transformarse en would.", hint: "Futuro" },
  { prompt: "They said they ___ waiting for us.", answer: "were", distractors: ["are", "is", "have"], explanation: "El presente continuo suele pasar a pasado continuo.", hint: "Past continuous" },
];

const TAG_SCENES: SimplePrompt[] = [
  { prompt: "You are coming, ___?", answer: "aren't you", distractors: ["don't you", "isn't it", "won't you"], explanation: "El tag repite el auxiliar y cambia la polaridad.", hint: "Auxiliar" },
  { prompt: "She doesn't like tea, ___?", answer: "does she", distractors: ["doesn't she", "is she", "aren't she"], explanation: "Las negativas usan tag afirmativo.", hint: "Negativa" },
  { prompt: "They can swim, ___?", answer: "can't they", distractors: ["can they", "don't they", "won't they"], explanation: "Con can usamos can't en el tag.", hint: "Can" },
  { prompt: "He was late, ___?", answer: "wasn't he", distractors: ["was he", "didn't he", "isn't he"], explanation: "Con was usamos wasn't.", hint: "Was" },
  { prompt: "We have finished, ___?", answer: "haven't we", distractors: ["have we", "didn't we", "aren't we"], explanation: "Con present perfect usamos haven't/hasn't.", hint: "Present perfect" },
  { prompt: "It is raining, ___?", answer: "isn't it", distractors: ["is it", "doesn't it", "wasn't it"], explanation: "It suele usar isn't it.", hint: "It" },
  { prompt: "You like coffee, ___?", answer: "don't you", distractors: ["do you", "aren't you", "can't you"], explanation: "En afirmativo usamos tag negativo.", hint: "Afirmativo" },
  { prompt: "She will arrive soon, ___?", answer: "won't she", distractors: ["will she", "doesn't she", "isn't she"], explanation: "Con will usamos won't.", hint: "Will" },
  { prompt: "They were here yesterday, ___?", answer: "weren't they", distractors: ["were they", "didn't they", "isn't they"], explanation: "Con were usamos weren't.", hint: "Were" },
  { prompt: "I am late, ___?", answer: "aren't I", distractors: ["amn't I", "isn't I", "don't I"], explanation: "Con I am usamos aren't I.", hint: "I am" },
];

const QUANTIFIERS: SimplePrompt[] = [
  { prompt: "There isn't ___ milk left.", answer: "much", distractors: ["many", "few", "several"], explanation: "Much se usa con incontables.", hint: "Incontable" },
  { prompt: "There are ___ students in the hall.", answer: "many", distractors: ["much", "little", "a little"], explanation: "Many se usa con contables plurales.", hint: "Contable plural" },
  { prompt: "I have ___ free time this week.", answer: "little", distractors: ["few", "many", "several"], explanation: "Little se usa con incontables en sentido negativo.", hint: "Poco" },
  { prompt: "We have ___ friends in town.", answer: "a lot of", distractors: ["much", "little", "any"], explanation: "A lot of sirve para contables e incontables.", hint: "Cantidad grande" },
  { prompt: "There are only ___ chairs in the room.", answer: "a few", distractors: ["a little", "much", "any"], explanation: "A few se usa con contables plurales.", hint: "Contables" },
  { prompt: "Do you have ___ idea what happened?", answer: "any", distractors: ["some", "many", "few"], explanation: "Any aparece en preguntas.", hint: "Pregunta" },
  { prompt: "I have ___ homework to finish.", answer: "enough", distractors: ["few", "many", "little"], explanation: "Enough indica cantidad suficiente.", hint: "Suficiente" },
  { prompt: "There were ___ people at the concert.", answer: "several", distractors: ["little", "much", "any"], explanation: "Several se usa para un número indefinido mayor que pocos.", hint: "Varias" },
  { prompt: "She drank ___ water after running.", answer: "a little", distractors: ["a few", "many", "several"], explanation: "A little se usa con incontables.", hint: "Un poco" },
  { prompt: "We need ___ more chairs.", answer: "some", distractors: ["much", "little", "few"], explanation: "Some funciona en afirmativas y peticiones.", hint: "Cantidad indefinida" },
];

const LINKERS: SimplePrompt[] = [
  { prompt: "I was tired, ___ I finished the work.", answer: "but", distractors: ["because", "so", "although"], explanation: "But contrasta dos ideas.", hint: "Contraste" },
  { prompt: "It was raining, ___ we stayed home.", answer: "so", distractors: ["but", "although", "because"], explanation: "So expresa consecuencia.", hint: "Resultado" },
  { prompt: "___ I was late, I arrived on time for the meeting.", answer: "Although", distractors: ["So", "Because", "However"], explanation: "Although introduce una idea contrastante.", hint: "Contraste" },
  { prompt: "We studied hard; ___, we passed the exam.", answer: "therefore", distractors: ["however", "meanwhile", "although"], explanation: "Therefore expresa resultado.", hint: "Consecuencia" },
  { prompt: "He wanted to go out, ___ it was too cold.", answer: "but", distractors: ["so", "because", "therefore"], explanation: "But conecta dos ideas opuestas.", hint: "Contraste" },
  { prompt: "I forgot my umbrella, ___ I got wet.", answer: "so", distractors: ["but", "however", "although"], explanation: "So muestra consecuencia.", hint: "Resultado" },
  { prompt: "She likes tea; ___, her brother prefers coffee.", answer: "however", distractors: ["so", "because", "although"], explanation: "However marca contraste.", hint: "Contraste" },
  { prompt: "We waited for an hour, ___ the bus never came.", answer: "but", distractors: ["therefore", "so", "because"], explanation: "But contrapone dos partes.", hint: "Oposición" },
  { prompt: "The project was difficult, ___ they finished it.", answer: "yet", distractors: ["and", "so", "because"], explanation: "Yet puede mostrar contraste con sorpresa.", hint: "Contraste" },
  { prompt: "She was hungry, ___ she ate a sandwich.", answer: "so", distractors: ["but", "however", "although"], explanation: "So da una consecuencia directa.", hint: "Consecuencia" },
];

const COLLOCATIONS: SimplePrompt[] = [
  { prompt: "We need to ___ a decision.", answer: "make", distractors: ["do", "take", "get"], explanation: "La colocación correcta es make a decision.", hint: "Decisión" },
  { prompt: "Please ___ a photo of us.", answer: "take", distractors: ["make", "do", "give"], explanation: "La colocación correcta es take a photo.", hint: "Foto" },
  { prompt: "You should ___ attention in class.", answer: "pay", distractors: ["make", "do", "take"], explanation: "Pay attention es una colocación común.", hint: "Atención" },
  { prompt: "I need to ___ homework tonight.", answer: "do", distractors: ["make", "take", "put"], explanation: "Do homework es la forma correcta.", hint: "Tareas" },
  { prompt: "Try to ___ a promise.", answer: "keep", distractors: ["make", "do", "take"], explanation: "Keep a promise significa cumplir una promesa.", hint: "Promesa" },
  { prompt: "We can ___ a bus at the corner.", answer: "catch", distractors: ["take", "make", "do"], explanation: "Catch a bus es la colocación correcta.", hint: "Bus" },
  { prompt: "The news ___ everyone by surprise.", answer: "took", distractors: ["made", "did", "gave"], explanation: "Take by surprise es una colocación.", hint: "Sorpresa" },
  { prompt: "I want to ___ confidence before the presentation.", answer: "gain", distractors: ["make", "do", "take"], explanation: "Gain confidence es la colocación correcta.", hint: "Confianza" },
  { prompt: "Let's ___ a rest before we continue.", answer: "have", distractors: ["make", "do", "take"], explanation: "Have a rest es una colocación natural.", hint: "Descanso" },
  { prompt: "She wants to ___ progress quickly.", answer: "make", distractors: ["do", "take", "have"], explanation: "Make progress es la colocación correcta.", hint: "Progreso" },
];

const VOCABULARY: SimplePrompt[] = [
  { prompt: "Choose the word that means 'able to recover quickly'.", answer: "resilient", distractors: ["fragile", "timid", "obvious"], explanation: "Resilient significa recuperarse rápido.", hint: "Capaz de recuperarse" },
  { prompt: "Choose the word that means 'very clear and concise'.", answer: "precise", distractors: ["vague", "random", "silent"], explanation: "Precise significa exacto o preciso.", hint: "Exactitud" },
  { prompt: "Choose the word that means 'not willing to do something immediately'.", answer: "hesitant", distractors: ["eager", "loud", "private"], explanation: "Hesitant significa dudoso o vacilante.", hint: "Duda" },
  { prompt: "Choose the word that means 'easy to understand'.", answer: "clear", distractors: ["bitter", "hidden", "wild"], explanation: "Clear significa claro.", hint: "Comprensible" },
  { prompt: "Choose the word that means 'very important or valuable'.", answer: "crucial", distractors: ["tiny", "slow", "brief"], explanation: "Crucial significa fundamental.", hint: "Importante" },
  { prompt: "Choose the word that means 'able to change easily'.", answer: "flexible", distractors: ["stubborn", "fragile", "ordinary"], explanation: "Flexible significa adaptable.", hint: "Adaptable" },
  { prompt: "Choose the word that means 'reliable and trustworthy'.", answer: "dependable", distractors: ["careless", "random", "rare"], explanation: "Dependable significa confiable.", hint: "Confiable" },
  { prompt: "Choose the word that means 'lasting for a very long time'.", answer: "permanent", distractors: ["temporary", "tiny", "brief"], explanation: "Permanent significa permanente.", hint: "Duradero" },
  { prompt: "Choose the word that means 'not common'.", answer: "rare", distractors: ["cheap", "noisy", "fast"], explanation: "Rare significa poco común.", hint: "Poco común" },
  { prompt: "Choose the word that means 'to make smaller or less'.", answer: "reduce", distractors: ["increase", "forget", "repeat"], explanation: "Reduce significa disminuir.", hint: "Disminuir" },
];

const makeSubjectSentence = (subject: SubjectProfile) => (subject.text === "I" ? "I" : subject.text.toLowerCase());

function pickVariant<A, B>(variant: number, first: readonly A[], second: readonly B[]) {
  const firstItem = first[variant % first.length];
  const secondItem = second[Math.floor(variant / first.length) % second.length];
  return { firstItem, secondItem };
}

function buildBlueprint(
  definition: QuestionTypeDefinition,
  variant: number,
  data: Omit<ExerciseBlueprint, "id" | "type" | "title" | "level"> & { level?: Level }
): ExerciseBlueprint {
  return {
    id: `${definition.type}-${String(variant + 1).padStart(3, "0")}`,
    type: definition.type,
    title: definition.title,
    level: data.level ?? definition.level,
    prompt: data.prompt,
    correctAnswer: data.correctAnswer,
    distractors: data.distractors,
    explanation: data.explanation,
    hint: data.hint,
  };
}

function buildOptions(correctAnswer: string, distractors: readonly string[]) {
  return shuffleArray(Array.from(new Set([correctAnswer, ...distractors])));
}

function materializeQuestion(blueprint: ExerciseBlueprint): ExerciseQuestion {
  return {
    id: blueprint.id,
    type: blueprint.type,
    title: blueprint.title,
    level: blueprint.level,
    prompt: blueprint.prompt,
    correctAnswer: blueprint.correctAnswer,
    explanation: blueprint.explanation,
    hint: blueprint.hint,
    options: buildOptions(blueprint.correctAnswer, blueprint.distractors),
  };
}

function buildQuestionForType(definition: QuestionTypeDefinition, variant: number): ExerciseBlueprint {
  const subjectAction = pickVariant(variant, SUBJECTS, ACTIONS);
  const regularAction = pickVariant(variant, SUBJECTS, REGULAR_ACTIONS);
  const irregularAction = pickVariant(variant, SUBJECTS, IRREGULAR_ACTIONS);
  const adjectivePair = pickVariant(variant, SUBJECTS, ADJECTIVES);

  switch (definition.type) {
    case "present_simple_affirmative": {
      const subject = subjectAction.firstItem;
      const action = subjectAction.secondItem;
      const correctAnswer = subject.isThirdSingular ? action.third : action.base;
      return buildBlueprint(definition, variant, {
        prompt: `${subject.text} ___ ${action.object} ${action.habit}.`,
        correctAnswer,
        distractors: [subject.isThirdSingular ? action.base : action.third, action.ing, action.past],
        explanation: "En present simple afirmativo, he/she/it usa la forma en -s y el resto usa la forma base.",
        hint: subject.isThirdSingular ? "He / She / It" : "Forma base",
      });
    }
    case "present_simple_negative": {
      const subject = subjectAction.firstItem;
      const action = subjectAction.secondItem;
      const correctAnswer = subject.isThirdSingular ? "doesn't" : "don't";
      return buildBlueprint(definition, variant, {
        prompt: `${subject.text} ___ ${action.base} ${action.object} ${action.habit}.`,
        correctAnswer,
        distractors: [subject.isThirdSingular ? "don't" : "doesn't", "isn't", "can't"],
        explanation: "En negativo usamos don't o doesn't + verbo en forma base.",
        hint: "Auxiliar negativo",
      });
    }
    case "present_simple_question": {
      const subject = subjectAction.firstItem;
      const action = subjectAction.secondItem;
      const correctAnswer = subject.isThirdSingular ? "Does" : "Do";
      return buildBlueprint(definition, variant, {
        prompt: `___ ${makeSubjectSentence(subject)} ${action.base} ${action.object} ${action.habit}?`,
        correctAnswer,
        distractors: [subject.isThirdSingular ? "Do" : "Does", "Did", "Will"],
        explanation: "En preguntas de present simple usamos Do o Does al inicio.",
        hint: "Auxiliar interrogativo",
      });
    }
    case "present_continuous": {
      const subject = subjectAction.firstItem;
      const action = subjectAction.secondItem;
      return buildBlueprint(definition, variant, {
        prompt: `${subject.text} ___ ${action.ing} ${action.now}.`,
        correctAnswer: subject.be,
        distractors: [subject.be === "is" ? "are" : "is", "am", "was"],
        explanation: "El present continuous usa am/is/are + verbo-ing.",
        hint: "be + -ing",
      });
    }
    case "past_simple_regular": {
      const subject = regularAction.firstItem;
      const action = regularAction.secondItem;
      return buildBlueprint(definition, variant, {
        prompt: `${subject.text} ___ ${action.object} ${action.pastTime}.`,
        correctAnswer: action.past,
        distractors: [action.base, action.ing, "will"],
        explanation: "El past simple regular usa el verbo en pasado, normalmente con -ed.",
        hint: "Pasado regular",
      });
    }
    case "past_simple_irregular": {
      const subject = irregularAction.firstItem;
      const action = irregularAction.secondItem;
      return buildBlueprint(definition, variant, {
        prompt: `${subject.text} ___ ${action.object} ${action.pastTime}.`,
        correctAnswer: action.past,
        distractors: [action.base, action.participle, action.ing],
        explanation: "El past simple irregular usa una forma pasada distinta del infinitivo.",
        hint: "Pasado irregular",
      });
    }
    case "past_continuous": {
      const subject = subjectAction.firstItem;
      const action = subjectAction.secondItem;
      return buildBlueprint(definition, variant, {
        prompt: `${subject.text} ___ ${action.ing} ${action.pastTime} when I arrived.`,
        correctAnswer: subject.be === "are" ? "were" : "was",
        distractors: ["is", "are", "am"],
        explanation: "El past continuous usa was/were + verbo-ing.",
        hint: "Pasado en progreso",
      });
    }
    case "present_perfect": {
      const subject = subjectAction.firstItem;
      const action = subjectAction.secondItem;
      const correctAnswer = subject.isThirdSingular ? "has" : "have";
      return buildBlueprint(definition, variant, {
        prompt: `${subject.text} ___ already ${action.participle}.`,
        correctAnswer,
        distractors: [subject.isThirdSingular ? "have" : "has", "had", "was"],
        explanation: "El present perfect usa have/has + participio.",
        hint: "have/has + participio",
      });
    }
    case "future_will": {
      const subject = subjectAction.firstItem;
      const action = subjectAction.secondItem;
      return buildBlueprint(definition, variant, {
        prompt: `${subject.text} ___ ${action.base} ${action.future}.`,
        correctAnswer: "will",
        distractors: ["going to", "would", "did"],
        explanation: "Will se usa para decisiones, predicciones y futuros simples.",
        hint: "Futuro simple",
      });
    }
    case "going_to_future": {
      const subject = subjectAction.firstItem;
      const action = subjectAction.secondItem;
      return buildBlueprint(definition, variant, {
        prompt: `${subject.text} ___ ${action.base} ${action.future}.`,
        correctAnswer: `${subject.be} going to`,
        distractors: ["will", "would", "used to"],
        explanation: "Be going to se usa para planes o predicciones con evidencia.",
        hint: "Plan o evidencia",
      });
    }
    case "first_conditional": {
      const subject = subjectAction.firstItem;
      return buildBlueprint(definition, variant, {
        prompt: `If it rains, ${makeSubjectSentence(subject)} ___ stay home.`,
        correctAnswer: "will",
        distractors: ["would", "did", "going to"],
        explanation: "El first conditional usa if + present simple, will + verbo.",
        hint: "If + present / will",
      });
    }
    case "second_conditional": {
      const subject = subjectAction.firstItem;
      return buildBlueprint(definition, variant, {
        prompt: `If ${makeSubjectSentence(subject)} had more time, ${makeSubjectSentence(subject)} ___ travel more often.`,
        correctAnswer: "would",
        distractors: ["will", "would have", "did"],
        explanation: "El second conditional usa if + past simple, would + verbo.",
        hint: "If + past / would",
      });
    }
    case "third_conditional": {
      const subject = subjectAction.firstItem;
      return buildBlueprint(definition, variant, {
        prompt: `If ${makeSubjectSentence(subject)} had left earlier, ${makeSubjectSentence(subject)} ___ caught the train.`,
        correctAnswer: "would have",
        distractors: ["would", "could have", "did"],
        explanation: "El third conditional usa if + past perfect, would have + participio.",
        hint: "If + had + participio",
      });
    }
    case "comparative_adjectives": {
      const adjective = adjectivePair.secondItem;
      return buildBlueprint(definition, variant, {
        prompt: `This ${adjective.noun} is ___ than the red one.`,
        correctAnswer: adjective.comparative,
        distractors: [adjective.base, adjective.superlative, `more ${adjective.base}`],
        explanation: "Los comparativos comparan dos cosas.",
        hint: "Comparar dos",
      });
    }
    case "superlative_adjectives": {
      const adjective = adjectivePair.secondItem;
      return buildBlueprint(definition, variant, {
        prompt: `This is the ___ ${adjective.noun} in the room.`,
        correctAnswer: adjective.superlative,
        distractors: [adjective.base, adjective.comparative, `most ${adjective.base}`],
        explanation: "Los superlativos se usan para el grado más alto de una cualidad.",
        hint: "El más",
      });
    }
    case "modal_can": {
      return buildBlueprint(definition, variant, {
        prompt: `___ ${makeSubjectSentence(subjectAction.firstItem)} help with this task?`,
        correctAnswer: "Can",
        distractors: ["Could", "Should", "Must"],
        explanation: "Can expresa habilidad o permiso.",
        hint: "Habilidad / permiso",
      });
    }
    case "modal_should_must": {
      const useMust = variant % 2 === 0;
      return buildBlueprint(definition, variant, {
        prompt: `You ___ wear your seatbelt when driving.`,
        correctAnswer: useMust ? "must" : "should",
        distractors: useMust ? ["should", "can", "might"] : ["must", "can", "could"],
        explanation: useMust
          ? "Must expresa obligación fuerte."
          : "Should expresa consejo o recomendación.",
        hint: useMust ? "Obligación" : "Consejo",
      });
    }
    case "articles": {
      const noun = ARTICLES[variant % ARTICLES.length];
      return buildBlueprint(definition, variant, {
        prompt: `She bought ___ ${noun.word} yesterday.`,
        correctAnswer: noun.article,
        distractors: noun.article === "a" ? ["an", "the", "some"] : noun.article === "an" ? ["a", "the", "some"] : ["a", "an", "some"],
        explanation: "El artículo depende del sonido inicial y del contexto.",
        hint: "a / an / the",
      });
    }
    case "prepositions": {
      const scene = PREPOSITIONS[variant % PREPOSITIONS.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    case "pronouns": {
      const scene = PRONOUNS[variant % PRONOUNS.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    case "gerunds_infinitives": {
      const scene = GERUND_SCENES[variant % GERUND_SCENES.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    case "phrasal_verbs": {
      const scene = PHRASAL_VERBS[variant % PHRASAL_VERBS.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    case "relative_clauses": {
      const scene = RELATIVE_CLAUSES[variant % RELATIVE_CLAUSES.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    case "passive_voice": {
      const scene = PASSIVE_SCENES[variant % PASSIVE_SCENES.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    case "reported_speech": {
      const scene = REPORTED_SCENES[variant % REPORTED_SCENES.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    case "question_tags": {
      const scene = TAG_SCENES[variant % TAG_SCENES.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    case "quantifiers": {
      const scene = QUANTIFIERS[variant % QUANTIFIERS.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    case "linkers": {
      const scene = LINKERS[variant % LINKERS.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    case "collocations": {
      const scene = COLLOCATIONS[variant % COLLOCATIONS.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    case "vocabulary_context": {
      const scene = VOCABULARY[variant % VOCABULARY.length];
      return buildBlueprint(definition, variant, {
        prompt: scene.prompt,
        correctAnswer: scene.answer,
        distractors: scene.distractors,
        explanation: scene.explanation,
        hint: scene.hint,
      });
    }
    default: {
      return buildBlueprint(definition, variant, {
        prompt: "Choose the correct option.",
        correctAnswer: "ok",
        distractors: ["maybe", "no", "later"],
        explanation: "Pregunta genérica.",
      });
    }
  }
}

const legacyGroups = new Map<string, string[]>();
const questionsByType = new Map<ExerciseType, string[]>();
export const QUESTION_BANK = QUESTION_TYPE_DEFINITIONS.flatMap((definition) => {
  const unique = new Map<string, ExerciseBlueprint>();
  for (let variant = 0; variant < VARIANTS_PER_TYPE; variant++) {
    const question = buildQuestionForType(definition, variant);
    const key = JSON.stringify([question.prompt.trim(), question.correctAnswer.trim()]);
    const original = unique.get(key);
    if (original) {
      legacyGroups.get(original.id)!.push(question.id);
    } else {
      unique.set(key, question);
      legacyGroups.set(question.id, [question.id]);
    }
  }
  const questions = [...unique.values()];
  questionsByType.set(definition.type, questions.map(question => question.id));
  return questions;
});
export const TOTAL_BANK_SIZE = QUESTION_BANK.length;

export const QUESTION_BY_ID = Object.fromEntries(QUESTION_BANK.map((question) => [question.id, question])) as Record<
  string,
  ExerciseBlueprint
>;

export function createFreshDeck(): ExerciseDeck {
  const remainingByType = {} as Record<ExerciseType, string[]>;

  for (const definition of QUESTION_TYPE_DEFINITIONS) {
    const ids = questionsByType.get(definition.type)!;
    remainingByType[definition.type] = shuffleArray(ids);
  }

  return { version: 3, remainingByType };
}

export function normalizeDeck(raw: unknown): ExerciseDeck | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Partial<Record<"remainingByType" | "version", unknown>>;
  if (!candidate.remainingByType || typeof candidate.remainingByType !== "object") return null;

  const remainingByType = {} as Record<ExerciseType, string[]>;

  for (const definition of QUESTION_TYPE_DEFINITIONS) {
    const value = (candidate.remainingByType as Record<string, unknown>)[definition.type];
    if (!Array.isArray(value)) return null;
    const pending = new Set(value);
    const ids = [...pending].filter((entry): entry is string =>
      typeof entry === "string" && QUESTION_BY_ID[entry]?.type === definition.type &&
      (candidate.version === 3 || legacyGroups.get(entry)!.every(id => pending.has(id)))
    );
    remainingByType[definition.type] = ids;
  }

  return { version: 3, remainingByType };
}

export function drawSession(deck: ExerciseDeck) {
  const nextDeck: ExerciseDeck = { version: 3, remainingByType: { ...deck.remainingByType } };
  const selectedBlueprints: ExerciseBlueprint[] = [];

  for (const definition of QUESTION_TYPE_DEFINITIONS) {
    const currentPool = deck.remainingByType[definition.type];
    const sourcePool = currentPool.length ? currentPool : shuffleArray(questionsByType.get(definition.type)!);
    const nextId = sourcePool[0];
    let remaining = sourcePool.slice(1);
    if (!remaining.length) {
      remaining = shuffleArray(questionsByType.get(definition.type)!);
      if (remaining.length > 1 && remaining[0] === nextId) {
        remaining.push(remaining.shift()!);
      }
    }
    nextDeck.remainingByType[definition.type] = remaining;
    const blueprint = QUESTION_BY_ID[nextId];
    if (blueprint) {
      selectedBlueprints.push(blueprint);
    }
  }

  return {
    questions: shuffleArray(selectedBlueprints.map((question) => materializeQuestion(question))),
    nextDeck,
  };
}
