/* eslint-disable no-console, @typescript-eslint/no-require-imports */

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const { seedCatalog } = require("./seed-catalog");

const readings = [
  {
    slug: "agency-appraisal-boundary",
    title: "The Agency Appraisal",
    level: "B2",
    length: "LONG",
    topic: "Work, fairness, and finance",
    targetWords: ["agency", "appraisal", "clerk", "grocery", "mortgage", "liability", "insurance", "boundary", "sidewalk", "staff", "proper", "arrangement", "clearances", "profitable", "profit", "leverage", "enhance", "fairness", "injustice", "complaint", "pleas", "persuade", "regardless", "regarding", "surely", "instead", "several", "moreover", "approach", "effort", "schedule"],
    text: "At the small agency near the grocery, a clerk reviewed an appraisal for a cottage on the boundary line. The mortgage, liability, and insurance papers were stacked beside a map of the sidewalk, and the staff knew the proper arrangement would require several clearances. The owner hoped the project would be profitable and bring real profit, but fairness mattered more than leverage. Regarding the complaint, the clerk listened to the pleas and tried to persuade the owner to enhance the plan. Regardless of pressure, she chose a careful approach instead of a hasty one; moreover, she said the schedule would only work with honest effort.",
  },
  {
    slug: "railway-freight-outage",
    title: "The Railway Outage",
    level: "B1",
    length: "LONG",
    topic: "Transport and weather",
    targetWords: ["railway", "freight", "outage", "wireless", "relaying", "booth", "streetcar", "heating", "stove", "blankets", "bundles", "hay", "hogs", "sheep", "swept", "blew", "thick", "wet", "dry", "shallow", "deepest", "islands", "shipwrecked", "wren", "hummingbird", "autumn", "wild", "supplies", "engines", "rope"],
    text: "During the autumn storm, the railway stopped every freight car after a wireless outage. A worker in the booth kept relaying messages while a streetcar waited beside the station. The heating failed, so passengers gathered near a stove with blankets, bundles of supplies, and dry hay for the sheep and hogs. Wind blew hard and swept wet leaves across the thick mud. Beyond the shallow river, the deepest water covered the islands, and one shipwrecked sailor joked that even a wren and a hummingbird would avoid such wild weather. The engines were tied with a rope until the line was safe.",
  },
  {
    slug: "renaissance-theater-duel",
    title: "The Renaissance Theater Duel",
    level: "C1",
    length: "LONG",
    topic: "Theater and history",
    targetWords: ["Renaissance", "Shakespeare", "Barrymore", "cast", "armour", "broadswords", "sword", "dueling", "fighting", "cavalry", "chap", "lad", "shouted", "call out", "make up", "pay off", "went by", "went up", "take control", "drop into", "silly", "half-witted", "whoops", "hades", "heavens", "shrieks", "winked", "blinked", "mighty", "mightiest"],
    text: "The Renaissance club prepared a Shakespeare scene inspired by Barrymore. The cast wore armour, carried broadswords, and practiced a sword fight with careful dueling steps. A chap from the cavalry display shouted to call out each move, while a nervous lad blinked, winked, and whispered, 'whoops, heavens, this may go to hades.' Hours went by, the ticket price went up, and the director had to take control. She told them not to make up silly, half-witted lines, because discipline would pay off. When the shrieks began in the balcony, even the mightiest actor looked less mighty.",
  },
  {
    slug: "household-illness-relief",
    title: "Relief in the Household",
    level: "B2",
    length: "LONG",
    topic: "Health and family",
    targetWords: ["household", "illness", "sickness", "diseases", "thyroid", "pulmones", "palliative", "relief", "nourish", "feeble", "wounded", "stricken", "wound", "nauseated", "asleep", "nightgown", "wet", "dry", "tears", "ashamed", "self-esteem", "discouragement", "neglected", "spouses", "wives", "widow", "lodging", "cherish", "overcome"],
    text: "In the quiet household, illness had made everyone careful. The doctor studied diseases of the thyroid and explained that pulmones means lungs in Spanish. A palliative tea brought relief, and warm soup helped nourish the feeble widow who felt nauseated and stricken. Her nightgown was wet with tears, but a dry blanket helped her fall asleep. She felt ashamed of needing help, yet her spouses-and-wives support group told her not to let discouragement wound her self-esteem. No one neglected her lodging; they cherished her and helped her overcome the sickness.",
  },
  {
    slug: "harbor-counterfeit-bidding",
    title: "Counterfeit Bidding at the Harbor",
    level: "C1",
    length: "LONG",
    topic: "History and conflict",
    targetWords: ["barkentines", "counterfeit", "bidding", "plunder", "sack", "luster", "lurid", "madness", "atonement", "condemn", "rebuke", "criticized", "criticize", "admonish", "scolded", "nagged", "harangued", "resentment", "hatred", "loathe", "dreadful", "savagely", "urge", "ought", "heedlessly", "hasty", "knell", "hereafter"],
    text: "Two old barkentines entered the harbor after a dreadful auction. The bidding looked counterfeit, and rumors of plunder filled every sack on the dock. A lurid sunset gave the water a false luster, like a knell warning of madness. The captain sought atonement, but the judge would condemn him, rebuke him, and admonish the crew for acting heedlessly. Critics criticized the hasty sale; others continued to criticize the clerk. The crowd scolded, nagged, and harangued him so savagely that resentment turned into hatred. 'You ought to loathe such fraud hereafter,' one witness urged.",
  },
  {
    slug: "garden-cottage-glossary",
    title: "The Garden Cottage Glossary",
    level: "B1",
    length: "LONG",
    topic: "Home, garden, and bilingual words",
    targetWords: ["cottage", "hollyhocks", "trowel", "lath", "hollow", "barren", "sandy", "sand", "fleck", "muslin", "ribbons", "coat", "trousers", "cutoffs", "maids", "butcher", "baker", "courteous", "brief", "manner", "corredor", "empleados", "exterior", "alegria", "carta constitutiva", "salon", "corona", "crisalida", "agravios", "manera", "euforico", "grunon"],
    text: "Behind the cottage, hollyhocks grew beside a sandy path. A maid used a trowel to move sand from a barren bed, then found a hollow lath with a fleck of blue paint. In the salon, muslin curtains and ribbons hung near a coat, trousers, and cutoffs left by the butcher and the baker. The guide was courteous but brief as he explained bilingual notes: corredor meant corridor, empleados meant employees, exterior meant outside, alegria meant joy, carta constitutiva meant charter, corona meant crown, crisalida meant chrysalis, agravios meant grievances, and manera meant manner. One guest was euforico; another was grunon.",
  },
  {
    slug: "learning-lab-hindsight",
    title: "Hindsight in the Learning Lab",
    level: "C1",
    length: "LONG",
    topic: "Study and reasoning",
    targetWords: ["embedding", "encompasses", "overlap", "lens", "visualized", "hindsight", "vague", "perplexing", "suitability", "proper", "argument", "quotations", "devote", "pioneer", "desire", "eager", "naturally", "seldom", "throughout", "unlike", "whether", "arguably", "granted", "futile", "flatness"],
    text: "The pioneer teacher used a lens to show how embedding vocabulary in stories encompasses grammar, memory, and emotion. Students visualized each scene, then used hindsight to see where ideas overlap. One vague argument became less perplexing when they added quotations throughout the essay. Unlike a list, a story tests whether a word has proper suitability in context. The class was eager to devote more time to the method, and the teacher granted extra practice. Arguably, it was naturally useful; grammar drills seldom felt so alive. Without examples, memorization had a futile flatness.",
  },
  {
    slug: "profits-odds-and-poverty",
    title: "Odds, Profit, and Poverty",
    level: "B2",
    length: "LONG",
    topic: "Business and social choices",
    targetWords: ["amass", "accrue", "bet", "odds", "reap", "profitable", "profit", "poverty", "mortgage", "liability", "insurance", "appraisal", "lavish", "flattery", "praise", "fed up", "suck it up", "handle", "tie", "nerve", "sputter", "glance", "dandruff", "bulwark", "detriment", "concern"],
    text: "The investor wanted to amass wealth and let interest accrue, but the odds made every bet dangerous. A profitable plan could reap profit, yet poverty in the town made lavish flattery sound cruel. After the appraisal, the mortgage, liability, and insurance costs worried everyone. The mayor offered praise, but the workers were fed up. 'We cannot just suck it up,' said one baker, trying to handle the concern with nerve. A clerk gave a nervous glance, began to sputter, and brushed dandruff from his coat. The union became a bulwark against any plan that worked to the town's detriment.",
  },
  {
    slug: "street-argument-outage",
    title: "The Street Argument",
    level: "B1",
    length: "LONG",
    topic: "Daily conflict",
    targetWords: ["arouse", "futility", "futile", "scolded", "nagged", "pleas", "stood", "praise", "lavish", "wet", "dry", "nightgown", "sand", "sandy", "fleck", "went up", "winked", "shouted", "drop into", "uncanny", "liking", "hatred"],
    text: "The wet street began to arouse an uncanny argument after the power went out. A woman in a nightgown stood on the sandy steps, shouted at the boys, and scolded them for throwing sand at the gate. Her pleas sounded sincere, but one boy winked and nagged his brother until tempers went up. A dry fleck of paint fell from the door. The neighbors tried lavish praise, hoping kindness would help, but the effort felt futile. Later, they would drop into the cottage and admit the futility of hatred; even people with no liking for each other could speak calmly.",
  },
  {
    slug: "warehouse-homing-ledger",
    title: "The Warehouse Homing Ledger",
    level: "B2",
    length: "LONG",
    topic: "Animals, shipping, and records",
    targetWords: ["binning", "breeds", "churn", "crawled", "female", "gnawing", "handed", "heavy", "homing", "nod", "seeking", "steel", "stuff", "toured", "discharge", "ushered", "scattered", "asleep", "wireless", "ought", "relaying", "sidewalk", "wives"],
    text: "At the warehouse, the staff toured a steel room where binning errors had scattered labels across the floor. A female inspector handed the clerk a heavy ledger about homing birds and different breeds. One tired pigeon crawled under a crate, asleep after gnawing at the rope, while a wireless operator kept relaying updates about the freight discharge. The guide ushered everyone to the sidewalk and gave a nod to the wives who were seeking missing supplies. 'We ought to check every box,' he said. The clerk made a note of the stuff that still needed review.",
  },
];

function readingQuestions(slug, title, targetWords) {
  const focus = targetWords[0];
  return [
    {
      id: `${slug}-q1`,
      kind: "main_idea",
      prompt: "What is the passage mostly about?",
      options: [
        title,
        "A recipe with no conflict",
        "A sports match with no vocabulary focus",
        "A vacation advertisement",
      ],
      answer: title,
      explanation: "The passage centers on the situation described in the title.",
    },
    {
      id: `${slug}-q2`,
      kind: "detail",
      prompt: "Which word appears in the passage?",
      options: [focus, "microchip", "volcano", "submarine"],
      answer: focus,
      explanation: `The passage includes the vocabulary item "${focus}".`,
    },
    {
      id: `${slug}-q3`,
      kind: "vocabulary",
      prompt: "What should you do with the target words?",
      options: [
        "Read them in context and review their meaning",
        "Ignore them completely",
        "Translate only the title",
        "Delete the examples",
      ],
      answer: "Read them in context and review their meaning",
      explanation: "The texts are designed to practice vocabulary through context.",
    },
  ];
}

async function createReadings() {
  let inserted = 0;
  let updated = 0;

  for (const reading of readings) {
    const existing = await prisma.readingPassage.findUnique({
      where: { slug: reading.slug },
      select: { id: true },
    });

    const data = {
      title: reading.title,
      level: reading.level,
      length: reading.length,
      topic: reading.topic,
      targetWords: reading.targetWords,
      text: reading.text,
      questions: readingQuestions(reading.slug, reading.title, reading.targetWords),
    };

    if (existing) {
      await prisma.readingPassage.update({ where: { slug: reading.slug }, data });
      updated += 1;
    } else {
      await prisma.readingPassage.create({ data: { slug: reading.slug, ...data } });
      inserted += 1;
    }
  }

  return { inserted, updated };
}

async function main() {
  await seedCatalog(prisma);
  const reading = await createReadings();
  console.log(`[seed-reading-vocabulary] Readings: inserted=${reading.inserted} updated=${reading.updated}`);
}

main()
  .catch((err) => {
    console.error("[seed-reading-vocabulary] failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
