import { shuffleArray } from "@/lib/shuffle";
import { createReadingQueue } from "@/lib/reading/bank";

export type RoutinePhaseId = "reading" | "writing" | "listening" | "grammar" | "speaking";

export type MultipleChoiceQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
};

export type WritingPrompt = {
  id: string;
  title: string;
  debateTopic: string;
  focus: string;
  minimumWords: number;
  targetVocabulary: string[];
  vocabularyGuide: { term: string; meaning: string }[];
};

export type ListeningLesson = {
  id: string;
  title: string;
  level: string;
  topic: string;
  text: string;
  questions: MultipleChoiceQuestion[];
};

export type StudyCard = {
  id: string;
  label: string;
  meaning: string;
  example: string;
  kind: "vocabulary" | "phrasal_verb";
};

export type GrammarDrill = {
  id: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
};

export type SpeakingPrompt = {
  id: string;
  topic: string;
  question: string;
  whyItMatters: string;
  seconds: number;
};

export type RoutinePhase = {
  id: RoutinePhaseId;
  title: string;
  subtitle: string;
};

export const ROUTINE_PHASES: RoutinePhase[] = [
  {
    id: "reading",
    title: "Reading",
    subtitle: "Read a short passage and answer comprehension questions.",
  },
  {
    id: "writing",
    title: "Writing",
    subtitle: "Write a short response to practice your ideas.",
  },
  {
    id: "listening",
    title: "Listening",
    subtitle: "Listen to a random text and answer after hearing it.",
  },
  {
    id: "grammar",
    title: "Grammar",
    subtitle: "Practice grammar and verb drills with fresh exercises each routine.",
  },
  {
    id: "speaking",
    title: "Speaking",
    subtitle: "Speak about challenging topics with a timer.",
  },
];

type DiscussionTheme = {
  id: string;
  label: string;
  issue: string;
  contrast: string;
  example: string;
  challenge: string;
};

type PromptFrame = {
  id: string;
  title: string;
  baseWords: number;
  buildPrompt: (theme: DiscussionTheme) => string;
  buildFocus: (theme: DiscussionTheme) => string;
};

type SpeakingFrame = {
  id: string;
  title: string;
  seconds: number;
  buildTopic: (theme: DiscussionTheme) => string;
  buildQuestion: (theme: DiscussionTheme) => string;
  buildWhyItMatters: (theme: DiscussionTheme) => string;
};

const DISCUSSION_THEMES: DiscussionTheme[] = [
  {
    id: "education",
    label: "Education",
    issue: "students should start school later",
    contrast: "the current morning schedule",
    example: "many teenagers feel tired before first period",
    challenge: "balancing sleep with family routines",
  },
  {
    id: "technology",
    label: "Technology",
    issue: "people should limit screen time after dinner",
    contrast: "staying online late every night",
    example: "friends keep checking their phones during meals",
    challenge: "setting clear boundaries with devices",
  },
  {
    id: "environment",
    label: "Environment",
    issue: "towns should ban single-use plastic bags",
    contrast: "keeping the current plastic bag habit",
    example: "shoppers forget to bring reusable bags",
    challenge: "changing daily habits in a practical way",
  },
  {
    id: "health",
    label: "Health",
    issue: "everyone should walk 30 minutes a day",
    contrast: "sitting for most of the day",
    example: "office workers feel stiff after long hours",
    challenge: "finding time before or after work",
  },
  {
    id: "work",
    label: "Work",
    issue: "companies should allow more remote days",
    contrast: "everyone working only from the office",
    example: "commuting takes too much time for many workers",
    challenge: "keeping teamwork strong from a distance",
  },
  {
    id: "city-life",
    label: "City Life",
    issue: "cities should add more parks",
    contrast: "building more parking lots",
    example: "neighborhoods need more green space",
    challenge: "finding land and money for new parks",
  },
  {
    id: "countryside",
    label: "Countryside",
    issue: "more people should consider living in smaller towns",
    contrast: "staying in busy cities",
    example: "some jobs are easier to find in the city",
    challenge: "staying connected to services and schools",
  },
  {
    id: "social-media",
    label: "Social Media",
    issue: "teens should spend less time on social media",
    contrast: "checking apps all day",
    example: "many students miss real conversations with friends",
    challenge: "avoiding pressure from constant notifications",
  },
  {
    id: "travel",
    label: "Travel",
    issue: "students should learn one local transport app before a trip",
    contrast: "asking strangers for directions each time",
    example: "people often get lost in a new city",
    challenge: "planning ahead without overcomplicating the trip",
  },
  {
    id: "sports",
    label: "Sports",
    issue: "schools should require one sports choice every term",
    contrast: "leaving exercise completely optional",
    example: "some students prefer solo exercise to team games",
    challenge: "making activities inclusive for everyone",
  },
  {
    id: "arts",
    label: "Arts",
    issue: "schools should keep art classes compulsory",
    contrast: "focusing only on exam subjects",
    example: "creative thinking helps in many subjects",
    challenge: "balancing creativity with a crowded timetable",
  },
  {
    id: "music",
    label: "Music",
    issue: "young people should learn an instrument",
    contrast: "only listening to music passively",
    example: "practice takes time and patience",
    challenge: "finding affordable lessons or practice spaces",
  },
  {
    id: "reading",
    label: "Reading",
    issue: "everyone should read for pleasure every day",
    contrast: "reading only when homework requires it",
    example: "books can build attention spans and vocabulary",
    challenge: "choosing books that people actually enjoy",
  },
  {
    id: "family",
    label: "Family",
    issue: "families should eat together more often",
    contrast: "everyone eating at different times",
    example: "busy evenings make shared meals harder",
    challenge: "protecting shared time in a crowded schedule",
  },
  {
    id: "money",
    label: "Money",
    issue: "teenagers should learn budgeting at school",
    contrast: "spending without planning",
    example: "small purchases can add up quickly",
    challenge: "practicing with real examples instead of theory only",
  },
  {
    id: "volunteering",
    label: "Volunteering",
    issue: "schools should include community service hours",
    contrast: "keeping schedules focused only on classes",
    example: "helping others can build empathy",
    challenge: "finding projects that fit nearby students",
  },
  {
    id: "transportation",
    label: "Transportation",
    issue: "cities should improve buses at night",
    contrast: "keeping the current limited service",
    example: "many late shifts finish after dark",
    challenge: "funding and safety",
  },
  {
    id: "food",
    label: "Food",
    issue: "school canteens should offer healthier snacks",
    contrast: "selling sugary snacks all day",
    example: "students want food that still tastes good",
    challenge: "making healthy choices appealing",
  },
  {
    id: "friendships",
    label: "Friendships",
    issue: "classmates should talk face-to-face more often",
    contrast: "communicating only by text",
    example: "misunderstandings grow when people do not meet in person",
    challenge: "choosing time to connect in real life",
  },
  {
    id: "future-plans",
    label: "Future Plans",
    issue: "people should set goals for the next year",
    contrast: "living completely day by day",
    example: "clear goals can give direction",
    challenge: "staying flexible when plans change",
  },
];

const WRITING_VOCABULARY_POOL = [
  { term: "on balance", meaning: "en conjunto, considerando todo" },
  { term: "carry out", meaning: "llevar a cabo" },
  { term: "long-term", meaning: "a largo plazo" },
  { term: "play a part in", meaning: "tener un papel en algo" },
  { term: "be worth it", meaning: "valer la pena" },
  { term: "take into account", meaning: "tomar en cuenta" },
  { term: "in the long run", meaning: "a la larga" },
  { term: "bear in mind", meaning: "tener en cuenta" },
  { term: "a double-edged sword", meaning: "un arma de doble filo" },
  { term: "keep up with", meaning: "mantenerse al día con" },
  { term: "take for granted", meaning: "dar por sentado" },
  { term: "come up with", meaning: "idear o encontrar una idea" },
  { term: "lead to", meaning: "conducir a o causar" },
  { term: "depend on", meaning: "depender de" },
  { term: "work out", meaning: "resolver o salir bien" },
  { term: "set aside", meaning: "reservar o apartar" },
  { term: "point out", meaning: "señalar o destacar" },
  { term: "build up", meaning: "acumular o desarrollar" },
  { term: "turn into", meaning: "convertirse en" },
  { term: "speak up", meaning: "hablar más fuerte o expresar una opinión" },
  { term: "cut down on", meaning: "reducir" },
  { term: "figure out", meaning: "descubrir o entender" },
  { term: "get used to", meaning: "acostumbrarse a" },
  { term: "put off", meaning: "posponer" },
  { term: "bring about", meaning: "provocar o producir" },
] as const;

const WRITING_FRAMES: PromptFrame[] = [
  {
    id: "opinion",
    title: "Opinion essay",
    baseWords: 60,
    buildPrompt: (theme) => `Do you think ${theme.issue}? Explain your opinion with examples.`,
    buildFocus: (theme) => `State your position clearly and connect it to ${theme.label.toLowerCase()}.`,
  },
  {
    id: "compare",
    title: "Compare ideas",
    baseWords: 65,
    buildPrompt: (theme) => `Compare ${theme.issue} with ${theme.contrast}. Which option works better for people?`,
    buildFocus: (theme) => `Show both sides before choosing the best option for ${theme.label.toLowerCase()}.`,
  },
  {
    id: "problem-solution",
    title: "Problem and solution",
    baseWords: 70,
    buildPrompt: (theme) => `What problems could appear if ${theme.issue}, and how could people solve them?`,
    buildFocus: (theme) => `Describe one realistic problem and one practical solution for ${theme.label.toLowerCase()}.`,
  },
  {
    id: "experience",
    title: "Personal experience",
    baseWords: 60,
    buildPrompt: (theme) => `Write about a time when ${theme.example}. What did you learn?`,
    buildFocus: (theme) => `Use a personal example and explain what it taught you about ${theme.label.toLowerCase()}.`,
  },
  {
    id: "future",
    title: "Future change",
    baseWords: 70,
    buildPrompt: (theme) => `How might daily life change if ${theme.issue}?`,
    buildFocus: (theme) => `Predict long-term effects and mention how ${theme.label.toLowerCase()} could improve or worsen.`,
  },
  {
    id: "advice",
    title: "Advice letter",
    baseWords: 65,
    buildPrompt: (theme) => `What advice would you give to someone facing ${theme.challenge}?`,
    buildFocus: (theme) => `Give practical advice and explain why it helps in ${theme.label.toLowerCase()}.`,
  },
  {
    id: "balanced",
    title: "Balanced discussion",
    baseWords: 70,
    buildPrompt: (theme) => `Discuss the advantages and disadvantages of ${theme.issue}.`,
    buildFocus: (theme) => `Stay balanced before giving your final opinion about ${theme.label.toLowerCase()}.`,
  },
  {
    id: "project",
    title: "Community project",
    baseWords: 75,
    buildPrompt: (theme) => `Imagine a community project that could solve ${theme.challenge}. Describe it.`,
    buildFocus: (theme) => `Explain how the project would work step by step and why it matters for ${theme.label.toLowerCase()}.`,
  },
  {
    id: "reflection",
    title: "Reflection",
    baseWords: 60,
    buildPrompt: (theme) => `Why does ${theme.label.toLowerCase()} matter in everyday life?`,
    buildFocus: (theme) => `Connect the topic to real life and use specific examples about ${theme.label.toLowerCase()}.`,
  },
  {
    id: "action-plan",
    title: "Action plan",
    baseWords: 75,
    buildPrompt: (theme) => `If your school or town wanted to improve ${theme.label.toLowerCase()}, what plan would you propose?`,
    buildFocus: (theme) => `Write clear actions and mention the expected result for ${theme.label.toLowerCase()}.`,
  },
];

const SPEAKING_FRAMES: SpeakingFrame[] = [
  {
    id: "either-or",
    title: "Either or",
    seconds: 60,
    buildTopic: (theme) => `${theme.label} - choice`,
    buildQuestion: (theme) => `Would you rather ${theme.issue} or keep ${theme.contrast}? Explain your choice.`,
    buildWhyItMatters: (theme) => `This helps you compare two options and give a clear opinion about ${theme.label.toLowerCase()}.`,
  },
  {
    id: "opinion",
    title: "Opinion",
    seconds: 75,
    buildTopic: (theme) => `${theme.label} - opinion`,
    buildQuestion: (theme) => `Should people ${theme.issue}? Why or why not?`,
    buildWhyItMatters: (theme) => `It trains you to give reasons and examples about ${theme.label.toLowerCase()}.`,
  },
  {
    id: "story",
    title: "Story",
    seconds: 75,
    buildTopic: (theme) => `${theme.label} - story`,
    buildQuestion: (theme) => `Tell us about a time when ${theme.example}.`,
    buildWhyItMatters: (theme) => `Storytelling helps you speak naturally and connect ${theme.label.toLowerCase()} to real life.`,
  },
  {
    id: "solution",
    title: "Solution",
    seconds: 90,
    buildTopic: (theme) => `${theme.label} - solution`,
    buildQuestion: (theme) => `How would you solve the challenge of ${theme.challenge}?`,
    buildWhyItMatters: (theme) => `It pushes you to think quickly and suggest practical ideas about ${theme.label.toLowerCase()}.`,
  },
  {
    id: "prediction",
    title: "Prediction",
    seconds: 90,
    buildTopic: (theme) => `${theme.label} - prediction`,
    buildQuestion: (theme) => `What would happen if ${theme.issue}?`,
    buildWhyItMatters: (theme) => `Prediction practice helps you explain cause and effect clearly in ${theme.label.toLowerCase()}.`,
  },
  {
    id: "preference",
    title: "Preference",
    seconds: 60,
    buildTopic: (theme) => `${theme.label} - preference`,
    buildQuestion: (theme) => `Do you prefer ${theme.contrast} or the ideas behind ${theme.issue}?`,
    buildWhyItMatters: (theme) => `It gives you a simple way to compare options and defend your choice about ${theme.label.toLowerCase()}.`,
  },
  {
    id: "advice",
    title: "Advice",
    seconds: 75,
    buildTopic: (theme) => `${theme.label} - advice`,
    buildQuestion: (theme) => `What advice would you give someone dealing with ${theme.challenge}?`,
    buildWhyItMatters: (theme) => `Advice questions help you speak in a supportive and practical way about ${theme.label.toLowerCase()}.`,
  },
  {
    id: "importance",
    title: "Importance",
    seconds: 60,
    buildTopic: (theme) => `${theme.label} - importance`,
    buildQuestion: (theme) => `Why is ${theme.label.toLowerCase()} important in everyday life?`,
    buildWhyItMatters: (theme) => `This helps you explain why ${theme.label.toLowerCase()} matters beyond the classroom.`,
  },
  {
    id: "future",
    title: "Future",
    seconds: 90,
    buildTopic: (theme) => `${theme.label} - future`,
    buildQuestion: (theme) => `Imagine the future of ${theme.label.toLowerCase()}. What changes do you expect?`,
    buildWhyItMatters: (theme) => `It asks you to think ahead about ${theme.label.toLowerCase()} and use clear predictions.`,
  },
  {
    id: "compare",
    title: "Compare",
    seconds: 90,
    buildTopic: (theme) => `${theme.label} - compare`,
    buildQuestion: (theme) => `Compare the benefits of ${theme.issue} and ${theme.contrast}.`,
    buildWhyItMatters: (theme) => `Comparison practice improves your ability to organize ideas quickly for ${theme.label.toLowerCase()}.`,
  },
];

function buildVocabularyGuide(seedIndex: number) {
  const guide: { term: string; meaning: string }[] = [];
  const seen = new Set<string>();

  for (let offset = 0; guide.length < 5 && offset < WRITING_VOCABULARY_POOL.length * 2; offset += 1) {
    const entry = WRITING_VOCABULARY_POOL[(seedIndex + offset * 3) % WRITING_VOCABULARY_POOL.length];
    if (seen.has(entry.term)) continue;
    seen.add(entry.term);
    guide.push({ term: entry.term, meaning: entry.meaning });
  }

  return guide;
}

function buildWritingPrompt(theme: DiscussionTheme, themeIndex: number, frame: PromptFrame, frameIndex: number): WritingPrompt {
  const seedIndex = themeIndex * WRITING_FRAMES.length + frameIndex;
  const vocabularyGuide = buildVocabularyGuide(seedIndex);

  return {
    id: `write-${theme.id}-${frame.id}`,
    title: `${frame.title} - ${theme.label}`,
    debateTopic: frame.buildPrompt(theme),
    focus: frame.buildFocus(theme),
    minimumWords: frame.baseWords + (themeIndex % 3) * 5,
    targetVocabulary: vocabularyGuide.map((entry) => entry.term),
    vocabularyGuide,
  };
}

function buildSpeakingPrompt(theme: DiscussionTheme, themeIndex: number, frame: SpeakingFrame, frameIndex: number): SpeakingPrompt {
  return {
    id: `speak-${theme.id}-${frame.id}`,
    topic: frame.buildTopic(theme),
    question: frame.buildQuestion(theme),
    whyItMatters: frame.buildWhyItMatters(theme),
    seconds: frame.seconds + ((themeIndex + frameIndex) % 3) * 5,
  };
}

export const WRITING_PROMPTS: WritingPrompt[] = DISCUSSION_THEMES.flatMap((theme, themeIndex) =>
  WRITING_FRAMES.map((frame, frameIndex) => buildWritingPrompt(theme, themeIndex, frame, frameIndex))
);

export const LISTENING_LESSONS: ListeningLesson[] = [
  {
    id: "listen-market-change",
    title: "A market changes",
    level: "B1",
    topic: "Community and business",
    text:
      "Every Saturday, the local market opens early and closes after lunch. This week, however, the owners decide to stay open one hour later because many workers finish their shifts in the afternoon. A few customers are surprised at first, but most of them like the change because it gives them more time to shop without rushing.",
    questions: [
      {
        id: "listen-market-change-q1",
        prompt: "Why do the owners stay open later?",
        options: [
          "Because many workers finish in the afternoon",
          "Because the market is empty at noon",
          "Because the weather is cold",
          "Because the market is moving to another city",
        ],
        answer: "Because many workers finish in the afternoon",
        explanation: "The text says the owners stay open later because many workers finish their shifts in the afternoon.",
      },
      {
        id: "listen-market-change-q2",
        prompt: "How do most customers feel about the change?",
        options: ["They hate it", "They like it", "They ignore it", "They cancel their shopping"],
        answer: "They like it",
        explanation: "Most customers like the change because it gives them more time to shop.",
      },
      {
        id: "listen-market-change-q3",
        prompt: "What does 'without rushing' mean?",
        options: ["Very slowly and calmly", "In a hurry", "While sleeping", "With no money"],
        answer: "Very slowly and calmly",
        explanation: "'Without rushing' means not hurrying and having enough time.",
      },
    ],
  },
  {
    id: "listen-study-habit",
    title: "A study habit",
    level: "A2",
    topic: "Education",
    text:
      "Lina listens to a short podcast every evening while she prepares dinner. She writes down new words in a notebook and checks their meanings the next morning. After two weeks, she notices that she remembers more vocabulary and feels more confident in class.",
    questions: [
      {
        id: "listen-study-habit-q1",
        prompt: "When does Lina listen to the podcast?",
        options: ["Every evening", "Only on Sundays", "During exams only", "At school with her teacher"],
        answer: "Every evening",
        explanation: "The text says Lina listens every evening.",
      },
      {
        id: "listen-study-habit-q2",
        prompt: "What does she write in a notebook?",
        options: ["New words", "Movie reviews", "Phone numbers", "Recipes"],
        answer: "New words",
        explanation: "Lina writes down new words in a notebook.",
      },
      {
        id: "listen-study-habit-q3",
        prompt: "What happens after two weeks?",
        options: [
          "She remembers more vocabulary",
          "She forgets everything",
          "She stops studying",
          "She changes schools",
        ],
        answer: "She remembers more vocabulary",
        explanation: "The text says she remembers more vocabulary and feels more confident.",
      },
    ],
  },
  {
    id: "listen-festival-plan",
    title: "Festival plans",
    level: "B2",
    topic: "Planning and events",
    text:
      "The city plans a small music festival in the central park. Organizers want to invite local bands, food trucks, and volunteers from the community. Because the park is close to the train station, they expect visitors from nearby towns to arrive easily. If the event goes well, the city may make it an annual tradition.",
    questions: [
      {
        id: "listen-festival-plan-q1",
        prompt: "What does the city plan to organize?",
        options: ["A music festival", "A sports match", "A book fair", "A winter parade"],
        answer: "A music festival",
        explanation: "The text says the city plans a small music festival.",
      },
      {
        id: "listen-festival-plan-q2",
        prompt: "Why do they expect visitors to arrive easily?",
        options: [
          "Because the park is close to the train station",
          "Because tickets are free for everyone",
          "Because the city is empty",
          "Because the bands live in the park",
        ],
        answer: "Because the park is close to the train station",
        explanation: "The park is close to the train station, so visitors can arrive easily.",
      },
      {
        id: "listen-festival-plan-q3",
        prompt: "What could happen if the event goes well?",
        options: [
          "It may become an annual tradition",
          "It will close the park forever",
          "It will stop the trains",
          "It will be canceled immediately",
        ],
        answer: "It may become an annual tradition",
        explanation: "The text says the city may make it an annual tradition.",
      },
    ],
  },
];

const VOCABULARY_BANK: StudyCard[] = [
  { id: "voc-1", label: "Curious", meaning: "inquisitive or eager to know", example: "She was curious about the new class.", kind: "vocabulary" },
  { id: "voc-2", label: "Reliable", meaning: "someone or something you can trust", example: "He is a reliable study partner.", kind: "vocabulary" },
  { id: "voc-3", label: "Notice", meaning: "to become aware of something", example: "I noticed a small mistake in the sentence.", kind: "vocabulary" },
  { id: "voc-4", label: "Improve", meaning: "to make something better", example: "You can improve by practicing every day.", kind: "vocabulary" },
  { id: "voc-5", label: "Challenge", meaning: "a difficult task", example: "Speaking in public is a real challenge.", kind: "vocabulary" },
  { id: "voc-6", label: "Careful", meaning: "not doing things too quickly or carelessly", example: "Be careful when you write the final answer.", kind: "vocabulary" },
];

const PHRASAL_VERB_BANK: StudyCard[] = [
  { id: "pv-1", label: "take up", meaning: "start a new hobby or activity", example: "I want to take up painting.", kind: "phrasal_verb" },
  { id: "pv-2", label: "find out", meaning: "discover information", example: "We found out the class starts at 8.", kind: "phrasal_verb" },
  { id: "pv-3", label: "carry on", meaning: "continue", example: "Please carry on with your explanation.", kind: "phrasal_verb" },
  { id: "pv-4", label: "set up", meaning: "start or organize something", example: "They set up a small study group.", kind: "phrasal_verb" },
  { id: "pv-5", label: "look after", meaning: "take care of", example: "She looks after her younger brother.", kind: "phrasal_verb" },
  { id: "pv-6", label: "run into", meaning: "meet someone by chance", example: "I ran into my teacher at the store.", kind: "phrasal_verb" },
];

const GRAMMAR_BANK: GrammarDrill[] = [
  {
    id: "gram-1",
    prompt: "Choose the correct sentence.",
    options: ["She don't like the plan.", "She doesn't like the plan.", "She not like the plan.", "She doesn't likes the plan."],
    answer: "She doesn't like the plan.",
    explanation: "With third-person singular, use 'doesn't' + base verb.",
  },
  {
    id: "verb-1",
    prompt: "What is the past simple of 'go'?",
    options: ["goed", "went", "gone", "going"],
    answer: "went",
    explanation: "'Went' is the irregular past simple of 'go'.",
  },
  {
    id: "verb-2",
    prompt: "What does 'look after' mean?",
    options: ["ignore", "take care of", "look at again", "run away from"],
    answer: "take care of",
    explanation: "'Look after' means to take care of someone or something.",
  },
  {
    id: "gram-2",
    prompt: "Which sentence uses present perfect correctly?",
    options: ["I have saw that movie.", "I have seen that movie.", "I seen that movie yesterday.", "I have see that movie."],
    answer: "I have seen that movie.",
    explanation: "Present perfect uses have/has + past participle.",
  },
  {
    id: "verb-3",
    prompt: "What is the past participle of 'write'?",
    options: ["wrote", "written", "writed", "writing"],
    answer: "written",
    explanation: "'Written' is the past participle of 'write'.",
  },
  {
    id: "gram-3",
    prompt: "Choose the best connector.",
    options: ["While", "Because", "Although", "However"],
    answer: "While",
    explanation: "'While' is useful for two simultaneous actions.",
  },
  {
    id: "verb-4",
    prompt: "What does 'carry out' mean?",
    options: ["cancel", "do or complete", "hide", "begin again"],
    answer: "do or complete",
    explanation: "'Carry out' means to do something or complete a plan.",
  },
  {
    id: "gram-4",
    prompt: "Which sentence is correct?",
    options: [
      "If I will have time, I call you.",
      "If I have time, I will call you.",
      "If I have time, I call you tomorrow.",
      "If I will have time, I will call you.",
    ],
    answer: "If I have time, I will call you.",
    explanation: "In the first conditional, the 'if' clause uses present simple.",
  },
  {
    id: "verb-5",
    prompt: "What is the past simple of 'teach'?",
    options: ["teached", "taught", "teach", "taughted"],
    answer: "taught",
    explanation: "'Taught' is the irregular past simple of 'teach'.",
  },
  {
    id: "verb-6",
    prompt: "What does 'bear in mind' mean?",
    options: ["forget quickly", "ignore completely", "remember or consider", "move faster"],
    answer: "remember or consider",
    explanation: "'Bear in mind' means to remember or consider something.",
  },
  {
    id: "verb-7",
    prompt: "What is the past simple of 'buy'?",
    options: ["buyed", "bought", "brought", "buied"],
    answer: "bought",
    explanation: "'Bought' is the irregular past simple of 'buy'.",
  },
  {
    id: "verb-8",
    prompt: "What does 'take up' mean?",
    options: ["start a new hobby or activity", "put something down", "give something away", "finish early"],
    answer: "start a new hobby or activity",
    explanation: "'Take up' means to start doing a hobby or activity.",
  },
];

export const SPEAKING_BANK: SpeakingPrompt[] = DISCUSSION_THEMES.flatMap((theme, themeIndex) =>
  SPEAKING_FRAMES.map((frame, frameIndex) => buildSpeakingPrompt(theme, themeIndex, frame, frameIndex))
);

function pickRandomDistinct<T extends { id: string }>(items: readonly T[], previousId?: string) {
  const availableItems = previousId ? items.filter((item) => item.id !== previousId) : items;
  const pool = availableItems.length > 0 ? availableItems : items;

  return shuffleArray(pool)[0] ?? pool[0];
}

function shuffleUntilDifferent<T extends { id: string }>(items: readonly T[], previousIds: string[] = []) {
  const fallback = shuffleArray(items);
  if (previousIds.length === 0 || items.length !== previousIds.length) {
    return fallback;
  }

  let next = fallback;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const sameOrder = next.every((item, index) => item.id === previousIds[index]);
    if (!sameOrder) return next;
    next = shuffleArray(items);
  }

  return next;
}

function shuffleSubsetUntilDifferent<T extends { id: string }>(
  items: readonly T[],
  previousIds: string[] = [],
  count = 6
) {
  const size = Math.min(count, items.length);
  const fallback = shuffleArray(items).slice(0, size);
  if (previousIds.length === 0 || previousIds.length !== size) {
    return fallback;
  }

  let next = fallback;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const currentIds = next.map((item) => item.id).sort();
    const previousSorted = [...previousIds].sort();
    const sameSet = currentIds.every((id, index) => id === previousSorted[index]);
    if (!sameSet) return next;
    next = shuffleArray(items).slice(0, size);
  }

  return next;
}

export function getRoutineReadingPassage(previousId?: string) {
  const queue = createReadingQueue(previousId ? [previousId] : []);
  return queue[0] ?? createReadingQueue()[0];
}

export function getRoutineListeningLesson(previousId?: string) {
  return pickRandomDistinct(LISTENING_LESSONS, previousId) ?? LISTENING_LESSONS[0];
}

export function getRoutineStudyCards(previousIds: string[] = []) {
  return shuffleUntilDifferent([...VOCABULARY_BANK, ...PHRASAL_VERB_BANK], previousIds);
}

export function getRoutineGrammarDrills(previousIds: string[] = []) {
  return shuffleSubsetUntilDifferent(GRAMMAR_BANK, previousIds, 6);
}

export function getRoutineWritingPrompt(previousId?: string) {
  return pickRandomDistinct(WRITING_PROMPTS, previousId) ?? WRITING_PROMPTS[0];
}

export function getRoutineSpeakingPrompt(previousId?: string) {
  return pickRandomDistinct(SPEAKING_BANK, previousId) ?? SPEAKING_BANK[0];
}
