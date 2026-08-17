import { shuffleArray } from "@/lib/shuffle";

export type ReadingLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type ReadingLength = "short" | "long";

export interface ReadingQuestion {
  id: string;
  kind: "main_idea" | "detail" | "vocabulary";
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface ReadingPassage {
  id: string;
  level: ReadingLevel;
  length: ReadingLength;
  title: string;
  topic: string;
  targetWord: string;
  text: string;
  questions: ReadingQuestion[];
}

type ReadingScenario = {
  id: string;
  title: string;
  topic: string;
  subject: string;
  place: string;
  activity: string;
  detail: string;
  detailAnswer: string;
  result: string;
  reason: string;
  summary: string;
  targetWord: string;
  targetMeaning: string;
};

type ReadingDetailFocus = "activity" | "place" | "detail" | "result" | "meaning" | "reason";

type ReadingFrame = {
  id: string;
  titleSuffix: string;
  level: ReadingLevel;
  length: ReadingLength;
  intro: (scenario: ReadingScenario) => string;
  mainPrompt: string;
  detailFocus: ReadingDetailFocus;
};

const ACTIVITY_DISTRACTORS = [
  "plays video games at home",
  "waits for a bus in the rain",
  "cooks dinner for a party",
  "takes a long nap on the sofa",
];

const PLACE_DISTRACTORS = [
  "a swimming pool",
  "a train station",
  "a shopping mall",
  "a school gym",
];

const DETAIL_DISTRACTORS = [
  "a broken guitar",
  "a stack of magazines",
  "a noisy speaker",
  "a tall bridge",
];

const RESULT_DISTRACTORS = [
  "the plan is canceled",
  "everyone leaves early",
  "nothing changes at all",
  "the room becomes empty",
];

const MEANING_DISTRACTORS = [
  "loud and expensive",
  "slow but heavy",
  "bright and empty",
  "too difficult to see",
];

const READING_SCENARIOS: ReadingScenario[] = [
  {
    id: "library-cleanup",
    title: "Helping at the library",
    topic: "Community service",
    subject: "Maya",
    place: "the community library",
    activity: "sorts returned books and labels the shelves",
    detail: "She places picture books on the low shelf so children can reach them easily",
    detailAnswer: "picture books",
    result: "The shelves look organized and visitors find stories faster",
    reason: "The work matters because the library stays calm even when many students arrive",
    summary: "Maya helps at the library and keeps the shelves organized.",
    targetWord: "organized",
    targetMeaning: "arranged in a clear and tidy order",
  },
  {
    id: "river-cleanup",
    title: "Cleaning the river bank",
    topic: "Environment",
    subject: "Leo",
    place: "the river bank",
    activity: "picks up plastic bottles and separates them into bags",
    detail: "He notices that the muddy path becomes easier to walk on after the rain stops",
    detailAnswer: "the muddy path",
    result: "The water looks cleaner and the birds return to the trees nearby",
    reason: "The cleanup helps people enjoy the river without seeing trash everywhere",
    summary: "Leo helps clean the river bank after a rainy day.",
    targetWord: "muddy",
    targetMeaning: "dirty because of wet earth",
  },
  {
    id: "radio-club",
    title: "School radio club",
    topic: "Communication",
    subject: "Sara",
    place: "the school radio room",
    activity: "records a short weather report and speaks clearly into the microphone",
    detail: "She checks the notes twice before she starts so she does not miss any details",
    detailAnswer: "the notes",
    result: "The listeners understand the report and the broadcast sounds professional",
    reason: "Clear speaking helps everyone follow the news before the morning bell",
    summary: "Sara practices clear speaking for the school radio club.",
    targetWord: "clear",
    targetMeaning: "easy to understand",
  },
  {
    id: "bakery-shift",
    title: "A busy bakery shift",
    topic: "Work",
    subject: "Ben",
    place: "a neighborhood bakery",
    activity: "weighs bread, wraps rolls, and smiles at the customers",
    detail: "He places fresh croissants near the front so people can see them quickly",
    detailAnswer: "fresh croissants",
    result: "The line moves fast and the bakery feels busy from morning to noon",
    reason: "Careful service helps the bakery keep regular customers coming back",
    summary: "Ben helps in a bakery during a busy morning shift.",
    targetWord: "busy",
    targetMeaning: "full of activity",
  },
  {
    id: "science-fair",
    title: "Science fair tests",
    topic: "School projects",
    subject: "Hana",
    place: "the science fair hall",
    activity: "tests paper bridges and compares how much weight they can hold",
    detail: "She writes the results in a notebook after each small experiment",
    detailAnswer: "the results",
    result: "Her model stays strong and the judges ask smart questions about the design",
    reason: "The careful testing shows why the bridge is fragile or strong",
    summary: "Hana tests bridge models at the school science fair.",
    targetWord: "fragile",
    targetMeaning: "easy to break",
  },
  {
    id: "football-practice",
    title: "Football practice",
    topic: "Sports",
    subject: "Omar",
    place: "the football field",
    activity: "practices passing drills with his teammates before sunset",
    detail: "He counts each pass so the group can keep the rhythm steady",
    detailAnswer: "each pass",
    result: "The team moves more smoothly and their passes become stronger",
    reason: "Steady practice helps the players trust each other during the match",
    summary: "Omar practices steady passing with his football team.",
    targetWord: "steady",
    targetMeaning: "stable and not changing suddenly",
  },
  {
    id: "museum-shift",
    title: "Museum volunteer shift",
    topic: "Culture",
    subject: "Clara",
    place: "the museum gallery",
    activity: "guides visitors and points to old maps on the wall",
    detail: "She explains that one display shows how the city looked many years ago",
    detailAnswer: "the old maps",
    result: "Visitors leave with new ideas about the city's past",
    reason: "Sharing history helps the museum feel useful to the whole town",
    summary: "Clara helps visitors learn about history at a museum.",
    targetWord: "ancient",
    targetMeaning: "very old",
  },
  {
    id: "garden-club",
    title: "Gardening club",
    topic: "Nature",
    subject: "Diego",
    place: "the school garden",
    activity: "waters seedlings and checks the soil carefully",
    detail: "He writes notes about which plants need more sunlight",
    detailAnswer: "which plants need more sunlight",
    result: "The plants grow healthier and the garden looks brighter each week",
    reason: "Careful attention keeps the young plants alive through hot afternoons",
    summary: "Diego learns to care for plants in the school garden.",
    targetWord: "careful",
    targetMeaning: "paying attention to avoid mistakes",
  },
  {
    id: "repair-workshop",
    title: "Repair workshop",
    topic: "Useful skills",
    subject: "Priya",
    place: "a bicycle repair workshop",
    activity: "fixes brakes and checks tires before each bike goes home",
    detail: "She asks riders to test the pedals before they leave",
    detailAnswer: "the pedals",
    result: "The bikes feel reliable and the riders trust them on the road",
    reason: "The workshop teaches skills that save money and time",
    summary: "Priya repairs bicycles and makes them reliable again.",
    targetWord: "reliable",
    targetMeaning: "able to be trusted",
  },
  {
    id: "bus-route",
    title: "Bus ride home",
    topic: "Transport",
    subject: "Ethan",
    place: "the afternoon bus",
    activity: "reviews new vocabulary while standing near the door",
    detail: "He notices the bus becomes crowded after the last school stops",
    detailAnswer: "the bus becomes crowded",
    result: "He still arrives home on time and remembers five new words",
    reason: "Using travel time well helps him study without extra homework",
    summary: "Ethan studies on a crowded bus ride home.",
    targetWord: "crowded",
    targetMeaning: "full of people or things",
  },
  {
    id: "newspaper-room",
    title: "School newspaper team",
    topic: "Writing",
    subject: "Lila",
    place: "the school newspaper room",
    activity: "interviews students and edits the article before printing",
    detail: "She cuts long sentences so the message becomes concise and direct",
    detailAnswer: "long sentences",
    result: "The final story is concise and easy for everyone to read",
    reason: "Shorter sentences help readers understand the news quickly",
    summary: "Lila edits a school newspaper article so it reads clearly.",
    targetWord: "concise",
    targetMeaning: "short and clear",
  },
  {
    id: "theater-practice",
    title: "Theater rehearsal",
    topic: "Performing arts",
    subject: "Noah",
    place: "the school theater",
    activity: "repeats scenes and learns the timing of each line",
    detail: "The stage feels lively when everyone enters at the same moment",
    detailAnswer: "everyone enters at the same moment",
    result: "The rehearsal sounds lively and the actors perform with more energy",
    reason: "A lively rehearsal helps the group feel confident before opening night",
    summary: "Noah rehearses scenes during a lively theater practice.",
    targetWord: "lively",
    targetMeaning: "full of energy and activity",
  },
  {
    id: "recycling-center",
    title: "Recycling center",
    topic: "Waste and recycling",
    subject: "Sofia",
    place: "the recycling center",
    activity: "sorts paper, plastic, and glass into different bins",
    detail: "She checks each label so the materials stay sorted correctly",
    detailAnswer: "each label",
    result: "The center works faster and the recycling process becomes cleaner",
    reason: "Sorted materials are easier to reuse for new products",
    summary: "Sofia keeps recycling materials sorted at the center.",
    targetWord: "sorted",
    targetMeaning: "put into the correct groups",
  },
  {
    id: "coding-club",
    title: "Coding club",
    topic: "Problem solving",
    subject: "Victor",
    place: "the coding club",
    activity: "finds a bug in his game and rewrites the slow lines",
    detail: "He uses a logical method to test one change at a time",
    detailAnswer: "a logical method",
    result: "The game runs better and the team understands the fix",
    reason: "Logical thinking helps coders solve problems step by step",
    summary: "Victor uses logical thinking to fix a coding bug.",
    targetWord: "logical",
    targetMeaning: "clear, sensible, and easy to follow",
  },
  {
    id: "cooking-class",
    title: "Cooking class",
    topic: "Food",
    subject: "Isla",
    place: "the cooking classroom",
    activity: "follows the recipe and measures each ingredient carefully",
    detail: "She tastes the sauce before adding more salt",
    detailAnswer: "the sauce",
    result: "The meal smells fresh and the class is proud of the result",
    reason: "Fresh ingredients make the dish taste bright and healthy",
    summary: "Isla prepares a fresh meal in cooking class.",
    targetWord: "fresh",
    targetMeaning: "new, clean, and recently made",
  },
  {
    id: "animal-shelter",
    title: "Animal shelter shift",
    topic: "Volunteering",
    subject: "Aria",
    place: "the animal shelter",
    activity: "feeds the cats and dogs before cleaning their rooms",
    detail: "She speaks gently so the animals stay calm and patient",
    detailAnswer: "the animals",
    result: "The shelter feels quieter and the animals relax more easily",
    reason: "Patient care helps frightened animals trust people again",
    summary: "Aria learns to be patient while helping at an animal shelter.",
    targetWord: "patient",
    targetMeaning: "able to wait calmly",
  },
  {
    id: "skatepark-cleanup",
    title: "Skatepark cleanup",
    topic: "Public spaces",
    subject: "Kai",
    place: "the skatepark",
    activity: "picks up bottles and sweeps broken leaves from the ramps",
    detail: "He checks the ground twice so the area stays safe for riders",
    detailAnswer: "the ground",
    result: "The skatepark feels safe and more skaters arrive in the evening",
    reason: "A safe space lets people practice without worrying about accidents",
    summary: "Kai helps make the skatepark safe for everyone.",
    targetWord: "safe",
    targetMeaning: "free from danger",
  },
  {
    id: "history-archive",
    title: "History archive",
    topic: "Research",
    subject: "Nora",
    place: "the history archive",
    activity: "compares old letters and checks the dates on each envelope",
    detail: "One sentence is ambiguous, so she reads it in two different ways",
    detailAnswer: "one sentence",
    result: "The family story becomes clearer after her careful reading",
    reason: "Ambiguous words need close attention before a researcher decides",
    summary: "Nora studies ambiguous letters in a history archive.",
    targetWord: "ambiguous",
    targetMeaning: "having more than one possible meaning",
  },
  {
    id: "night-market",
    title: "Night market",
    topic: "City life",
    subject: "Julian",
    place: "the night market",
    activity: "helps his family at a food stall and hands customers their orders",
    detail: "Music and lights make the street feel bustling and bright",
    detailAnswer: "music and lights",
    result: "The market stays bustling until late and many people stop to eat",
    reason: "Busy markets bring energy to the neighborhood after sunset",
    summary: "Julian works at a bustling night market with his family.",
    targetWord: "bustling",
    targetMeaning: "full of activity and movement",
  },
  {
    id: "art-studio",
    title: "Art studio lesson",
    topic: "Creativity",
    subject: "Emma",
    place: "the art studio",
    activity: "mixes colors and paints a wide landscape with soft brushstrokes",
    detail: "She balances the light and dark spaces so the picture feels balanced",
    detailAnswer: "the light and dark spaces",
    result: "The final painting looks balanced and calm",
    reason: "Balanced shapes and colors help the picture feel complete",
    summary: "Emma paints a balanced picture in art studio class.",
    targetWord: "balanced",
    targetMeaning: "having the right amount of different parts",
  },
];

const READING_FRAMES: ReadingFrame[] = [
  {
    id: "frame-1",
    titleSuffix: "daily routine",
    level: "A1",
    length: "short",
    intro: (scenario) => `After school, ${scenario.subject} spends time at ${scenario.place}.`,
    mainPrompt: "What is the passage mostly about?",
    detailFocus: "activity",
  },
  {
    id: "frame-2",
    titleSuffix: "community task",
    level: "A2",
    length: "long",
    intro: (scenario) => `On a busy morning, ${scenario.subject} is working at ${scenario.place}.`,
    mainPrompt: "What problem or need appears in the passage?",
    detailFocus: "place",
  },
  {
    id: "frame-3",
    titleSuffix: "careful work",
    level: "B1",
    length: "short",
    intro: (scenario) => `During the day, ${scenario.subject} visits ${scenario.place} to help with a task.`,
    mainPrompt: "How does the main character respond to the task?",
    detailFocus: "detail",
  },
  {
    id: "frame-4",
    titleSuffix: "change and result",
    level: "B2",
    length: "long",
    intro: (scenario) => `When the group arrives, ${scenario.subject} is already busy at ${scenario.place}.`,
    mainPrompt: "What change happens by the end?",
    detailFocus: "result",
  },
  {
    id: "frame-5",
    titleSuffix: "learning something new",
    level: "A2",
    length: "short",
    intro: (scenario) => `Before the activity begins, ${scenario.subject} checks what needs to be done at ${scenario.place}.`,
    mainPrompt: "What does the passage suggest about the activity?",
    detailFocus: "meaning",
  },
  {
    id: "frame-6",
    titleSuffix: "working together",
    level: "B1",
    length: "long",
    intro: (scenario) => `On Saturday, ${scenario.subject} meets other people at ${scenario.place} to help.`,
    mainPrompt: "Why is the work helpful?",
    detailFocus: "reason",
  },
  {
    id: "frame-7",
    titleSuffix: "clear summary",
    level: "B2",
    length: "short",
    intro: (scenario) => `Later in the week, ${scenario.subject} returns to ${scenario.place} for another short session.`,
    mainPrompt: "What is the best summary of the passage?",
    detailFocus: "activity",
  },
  {
    id: "frame-8",
    titleSuffix: "close reading",
    level: "C1",
    length: "long",
    intro: (scenario) => `In the middle of the afternoon, ${scenario.subject} focuses on the details at ${scenario.place}.`,
    mainPrompt: "Which detail is mentioned in the text?",
    detailFocus: "detail",
  },
  {
    id: "frame-9",
    titleSuffix: "reflection",
    level: "C2",
    length: "short",
    intro: (scenario) => `By the end of the day, ${scenario.subject} has learned something important at ${scenario.place}.`,
    mainPrompt: "What does the main character learn?",
    detailFocus: "result",
  },
  {
    id: "frame-10",
    titleSuffix: "key idea",
    level: "C1",
    length: "long",
    intro: (scenario) => `At first, the work at ${scenario.place} seems simple, but ${scenario.subject} notices more as the day goes on.`,
    mainPrompt: "What is the key idea of the passage?",
    detailFocus: "meaning",
  },
];

function createQuestions(
  baseId: string,
  mainPrompt: string,
  mainOptions: string[],
  mainAnswer: string,
  mainExplanation: string,
  detailPrompt: string,
  detailOptions: string[],
  detailAnswer: string,
  detailExplanation: string,
  vocabPrompt: string,
  vocabOptions: string[],
  vocabAnswer: string,
  vocabExplanation: string
): ReadingQuestion[] {
  return [
    {
      id: `${baseId}-q1`,
      kind: "main_idea",
      prompt: mainPrompt,
      options: mainOptions,
      answer: mainAnswer,
      explanation: mainExplanation,
    },
    {
      id: `${baseId}-q2`,
      kind: "detail",
      prompt: detailPrompt,
      options: detailOptions,
      answer: detailAnswer,
      explanation: detailExplanation,
    },
    {
      id: `${baseId}-q3`,
      kind: "vocabulary",
      prompt: vocabPrompt,
      options: vocabOptions,
      answer: vocabAnswer,
      explanation: vocabExplanation,
    },
  ];
}

function buildMainOptions(scenario: ReadingScenario) {
  return [
    scenario.summary,
    `A different day at ${scenario.place} ends with a similar problem.`,
    `A trip to another city changes the plan completely.`,
    `A classroom lesson about a different topic happens instead.`,
  ];
}

function buildDetailQuestion(scenario: ReadingScenario, focus: ReadingDetailFocus) {
  switch (focus) {
    case "activity":
      return `What does ${scenario.subject} do in the passage?`;
    case "place":
      return "Where does the story take place?";
    case "detail":
      return "Which detail is mentioned in the passage?";
    case "result":
      return "What happens by the end?";
    case "meaning":
      return `In the text, what does "${scenario.targetWord}" mean?`;
    case "reason":
      return "Why is the work helpful?";
    default:
      return "What important detail is mentioned?";
  }
}

function buildDetailOptions(scenario: ReadingScenario, focus: ReadingDetailFocus) {
  switch (focus) {
    case "activity":
      return [
        scenario.activity,
        ACTIVITY_DISTRACTORS[0],
        ACTIVITY_DISTRACTORS[1],
        ACTIVITY_DISTRACTORS[2],
      ];
    case "place":
      return [
        scenario.place,
        PLACE_DISTRACTORS[0],
        PLACE_DISTRACTORS[1],
        PLACE_DISTRACTORS[2],
      ];
    case "detail":
      return [
        scenario.detailAnswer,
        DETAIL_DISTRACTORS[0],
        DETAIL_DISTRACTORS[1],
        DETAIL_DISTRACTORS[2],
      ];
    case "result":
      return [
        scenario.result,
        RESULT_DISTRACTORS[0],
        RESULT_DISTRACTORS[1],
        RESULT_DISTRACTORS[2],
      ];
    case "meaning":
      return [
        scenario.targetMeaning,
        MEANING_DISTRACTORS[0],
        MEANING_DISTRACTORS[1],
        MEANING_DISTRACTORS[2],
      ];
    case "reason":
      return [
        scenario.reason,
        "because nobody wants to help",
        "because the room is closed",
        "because it is a holiday",
      ];
    default:
      return [
        scenario.detailAnswer,
        DETAIL_DISTRACTORS[0],
        DETAIL_DISTRACTORS[1],
        DETAIL_DISTRACTORS[2],
      ];
  }
}

function buildReadingPassage(scenario: ReadingScenario, frame: ReadingFrame): ReadingPassage {
  const baseId = `${scenario.id}-${frame.id}`;
  const text = `${frame.intro(scenario)} ${scenario.subject} ${scenario.activity}. ${scenario.detail}. ${scenario.result}. ${scenario.reason}.`;
  const detailPrompt = buildDetailQuestion(scenario, frame.detailFocus);
  const detailOptions = buildDetailOptions(scenario, frame.detailFocus);
  const detailAnswer =
    frame.detailFocus === "activity"
      ? scenario.activity
      : frame.detailFocus === "place"
        ? scenario.place
        : frame.detailFocus === "detail"
          ? scenario.detailAnswer
          : frame.detailFocus === "result"
            ? scenario.result
            : frame.detailFocus === "meaning"
              ? scenario.targetMeaning
              : scenario.reason;
  const detailExplanation =
    frame.detailFocus === "activity"
      ? `The text says ${scenario.subject} ${scenario.activity}.`
      : frame.detailFocus === "place"
        ? `The text says the story happens at ${scenario.place}.`
        : frame.detailFocus === "detail"
          ? `The passage mentions ${scenario.detailAnswer}.`
          : frame.detailFocus === "result"
            ? `The result is that ${scenario.result.toLowerCase()}.`
            : frame.detailFocus === "meaning"
              ? `In context, "${scenario.targetWord}" means ${scenario.targetMeaning}.`
              : `The passage explains that ${scenario.reason}.`;

  return {
    id: baseId,
    level: frame.level,
    length: frame.length,
    title: `${scenario.title} - ${frame.titleSuffix}`,
    topic: scenario.topic,
    targetWord: scenario.targetWord,
    text,
    questions: createQuestions(
      baseId,
      frame.mainPrompt,
      buildMainOptions(scenario),
      scenario.summary,
      `The passage is about ${scenario.summary.toLowerCase()}`,
      detailPrompt,
      detailOptions,
      detailAnswer,
      detailExplanation,
      `In the text, what does "${scenario.targetWord}" mean?`,
      [scenario.targetMeaning, ...MEANING_DISTRACTORS],
      scenario.targetMeaning,
      `The passage uses "${scenario.targetWord}" to mean ${scenario.targetMeaning}.`
    ),
  };
}

export const READING_PASSAGES: ReadingPassage[] = READING_SCENARIOS.flatMap((scenario) =>
  READING_FRAMES.map((frame) => buildReadingPassage(scenario, frame))
);

export function createReadingQueue(excludedIds: string[] = []) {
  const pool = READING_PASSAGES.filter((passage) => !excludedIds.includes(passage.id));
  const source = pool.length ? pool : READING_PASSAGES;
  return shuffleArray(source);
}

export function getReadingPassageById(id: string) {
  return READING_PASSAGES.find((passage) => passage.id === id) ?? null;
}
