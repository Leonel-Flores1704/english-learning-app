/* eslint-disable no-console, @typescript-eslint/no-require-imports */

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const vocabulary = [
  // Nouns
  ["agency", "NOUN", "agencia"],
  ["armour", "NOUN", "armadura"],
  ["atonement", "NOUN", "expiacion, reparacion"],
  ["appraisal", "NOUN", "evaluacion, tasacion"],
  ["barkentines", "NOUN", "barcos de vela tipo bricbarca"],
  ["Barrymore", "NOUN", "apellido o nombre propio"],
  ["bidding", "NOUN", "oferta, subasta, mandato"],
  ["binning", "NOUN", "clasificacion o descarte en contenedores"],
  ["blankets", "NOUN", "mantas"],
  ["booth", "NOUN", "puesto, cabina"],
  ["boundary", "NOUN", "limite, frontera"],
  ["breeds", "NOUN", "razas, tipos"],
  ["broadswords", "NOUN", "espadas anchas"],
  ["bundles", "NOUN", "paquetes, fardos"],
  ["cavalry", "NOUN", "caballeria"],
  ["chap", "NOUN", "tipo, muchacho"],
  ["clerk", "NOUN", "empleado, dependiente"],
  ["coat", "NOUN", "abrigo, capa"],
  ["counterfeit", "NOUN", "falsificacion"],
  ["cutoffs", "NOUN", "recortes, limites, pantalones cortados"],
  ["diseases", "NOUN", "enfermedades"],
  ["discouragement", "NOUN", "desanimo"],
  ["dueling", "NOUN", "duelo"],
  ["embedding", "NOUN", "incrustacion, integracion"],
  ["fairness", "NOUN", "justicia, equidad"],
  ["female", "NOUN", "hembra, mujer"],
  ["fighting", "NOUN", "lucha, pelea"],
  ["flattery", "NOUN", "halago interesado"],
  ["flatness", "NOUN", "planitud, falta de relieve"],
  ["freight", "NOUN", "carga, flete"],
  ["grocery", "NOUN", "tienda de comestibles"],
  ["half-dozen", "NOUN", "media docena"],
  ["hay", "NOUN", "heno"],
  ["heavens", "NOUN", "cielos"],
  ["heating", "NOUN", "calefaccion"],
  ["hindsight", "NOUN", "retrospectiva"],
  ["hogs", "NOUN", "cerdos"],
  ["homing", "NOUN", "regreso al hogar, orientacion"],
  ["household", "NOUN", "hogar, familia"],
  ["illness", "NOUN", "enfermedad"],
  ["injustice", "NOUN", "injusticia"],
  ["islands", "NOUN", "islas"],
  ["knell", "NOUN", "toque funebre, presagio"],
  ["lens", "NOUN", "lente"],
  ["leverage", "NOUN", "influencia, apalancamiento"],
  ["liability", "NOUN", "responsabilidad, deuda"],
  ["lodging", "NOUN", "alojamiento"],
  ["luster", "NOUN", "brillo"],
  ["madness", "NOUN", "locura"],
  ["manner", "NOUN", "manera, forma"],
  ["mortgage", "NOUN", "hipoteca"],
  ["muslin", "NOUN", "muselina"],
  ["odds", "NOUN", "probabilidades"],
  ["outage", "NOUN", "corte de servicio"],
  ["overlap", "NOUN", "superposicion"],
  ["palliative", "NOUN", "paliativo"],
  ["pioneer", "NOUN", "pionero"],
  ["plunder", "NOUN", "saqueo, botin"],
  ["poverty", "NOUN", "pobreza"],
  ["profit", "NOUN", "ganancia, beneficio"],
  ["quotations", "NOUN", "citas, cotizaciones"],
  ["railway", "NOUN", "ferrocarril"],
  ["relief", "NOUN", "alivio"],
  ["Renaissance", "NOUN", "Renacimiento"],
  ["resentment", "NOUN", "resentimiento"],
  ["ribbons", "NOUN", "cintas"],
  ["sack", "NOUN", "saco, saqueo"],
  ["self-esteem", "NOUN", "autoestima"],
  ["Shakespeare", "NOUN", "Shakespeare"],
  ["shrieks", "NOUN", "gritos agudos"],
  ["sickness", "NOUN", "enfermedad, nauseas"],
  ["spouses", "NOUN", "conyuges"],
  ["steel", "NOUN", "acero"],
  ["stove", "NOUN", "estufa"],
  ["streetcar", "NOUN", "tranvia"],
  ["stuff", "NOUN", "cosas, material"],
  ["suitability", "NOUN", "idoneidad"],
  ["sword", "NOUN", "espada"],
  ["tears", "NOUN", "lagrimas"],
  ["trousers", "NOUN", "pantalones"],
  ["trowel", "NOUN", "paleta de jardineria"],
  ["wren", "NOUN", "chochin, pajaro pequeno"],
  ["lad", "NOUN", "muchacho"],
  ["argument", "NOUN", "argumento, discusion"],
  ["arrangement", "NOUN", "arreglo, disposicion"],
  ["autumn", "NOUN", "otono"],
  ["fleck", "NOUN", "mota, mancha pequena"],
  ["futility", "NOUN", "inutilidad"],
  ["glance", "NOUN", "mirada rapida"],
  ["gnawing", "NOUN", "sensacion que carcome; roedura"],
  ["hades", "NOUN", "infierno, hades"],
  ["hummingbird", "NOUN", "colibri"],
  ["hollyhocks", "NOUN", "malvarrosas"],
  ["dandruff", "NOUN", "caspa"],
  ["sheep", "NOUN", "oveja, ovejas"],
  ["bulwark", "NOUN", "baluarte, defensa"],
  ["clearances", "NOUN", "autorizaciones, espacios libres"],
  ["staff", "NOUN", "personal, plantilla"],
  ["lath", "NOUN", "liston delgado"],
  ["nerve", "NOUN", "nervio, valor"],
  ["nightgown", "NOUN", "camison"],
  ["pleas", "NOUN", "ruegos, suplicas"],
  ["sand", "NOUN", "arena"],
  ["seeking", "NOUN", "busqueda"],
  ["sidewalk", "NOUN", "acera"],
  ["thyroid", "NOUN", "tiroides"],
  ["butcher", "NOUN", "carnicero"],
  ["baker", "NOUN", "panadero"],
  ["insurance", "NOUN", "seguro"],
  ["detriment", "NOUN", "perjuicio"],
  ["complaint", "NOUN", "queja"],
  ["cottage", "NOUN", "cabana, casa de campo"],
  ["liking", "NOUN", "gusto, agrado"],
  ["maids", "NOUN", "criadas, empleadas domesticas"],
  ["hatred", "NOUN", "odio"],
  ["widow", "NOUN", "viuda"],
  ["concern", "NOUN", "preocupacion"],
  ["whoops", "NOUN", "exclamacion de sorpresa o error"],
  ["wireless", "NOUN", "radio, comunicacion inalambrica"],
  ["wives", "NOUN", "esposas"],
  ["chatte", "NOUN", "termino del listado original; revisar contexto"],
  ["agravios", "NOUN", "grievances, agravios"],
  ["manera", "NOUN", "manner, way"],
  ["corredor", "NOUN", "corridor, runner"],
  ["empleados", "NOUN", "employees"],
  ["exterior", "NOUN", "outside, exterior"],
  ["alegria", "NOUN", "joy"],
  ["carta constitutiva", "NOUN", "charter"],
  ["salon", "NOUN", "hall, salon"],
  ["corona", "NOUN", "crown"],
  ["pulmones", "NOUN", "lungs"],
  ["crisalida", "NOUN", "chrysalis"],

  // Adjectives
  ["ashamed", "ADJECTIVE", "avergonzado"],
  ["deepest", "ADJECTIVE", "mas profundo"],
  ["dreadful", "ADJECTIVE", "terrible, espantoso"],
  ["feeble", "ADJECTIVE", "debil"],
  ["heavy", "ADJECTIVE", "pesado"],
  ["lavish", "ADJECTIVE", "lujoso, generoso"],
  ["lurid", "ADJECTIVE", "escabroso, chillon"],
  ["mighty", "ADJECTIVE", "poderoso"],
  ["mightiest", "ADJECTIVE", "el mas poderoso"],
  ["nauseated", "ADJECTIVE", "nauseado"],
  ["perplexing", "ADJECTIVE", "desconcertante"],
  ["profitable", "ADJECTIVE", "rentable"],
  ["sagging", "ADJECTIVE", "hundido, caido"],
  ["several", "ADJECTIVE", "varios"],
  ["shallow", "ADJECTIVE", "poco profundo, superficial"],
  ["sharp", "ADJECTIVE", "afilado, agudo"],
  ["shipwrecked", "ADJECTIVE", "naufrago"],
  ["silly", "ADJECTIVE", "tonto"],
  ["stricken", "ADJECTIVE", "afligido, golpeado"],
  ["thick", "ADJECTIVE", "grueso, espeso"],
  ["wild", "ADJECTIVE", "salvaje"],
  ["eager", "ADJECTIVE", "ansioso, entusiasmado"],
  ["futile", "ADJECTIVE", "futil, inutil"],
  ["proper", "ADJECTIVE", "adecuado, correcto"],
  ["vague", "ADJECTIVE", "vago, impreciso"],
  ["handicapped", "ADJECTIVE", "discapacitado"],
  ["hollow", "ADJECTIVE", "hueco"],
  ["sandy", "ADJECTIVE", "arenoso"],
  ["dry", "ADJECTIVE", "seco"],
  ["wet", "ADJECTIVE", "mojado"],
  ["courteous", "ADJECTIVE", "cortes"],
  ["brief", "ADJECTIVE", "breve"],
  ["barren", "ADJECTIVE", "esteril, arido"],
  ["uncanny", "ADJECTIVE", "extrano, inquietante"],
  ["asleep", "ADJECTIVE", "dormido"],
  ["half-witted", "ADJECTIVE", "tonto, corto de entendimiento"],
  ["hasty", "ADJECTIVE", "apresurado"],
  ["scattered", "ADJECTIVE", "disperso, esparcido"],
  ["euforico", "ADJECTIVE", "euphoric"],
  ["grunon", "ADJECTIVE", "grumpy"],

  // Adverbs
  ["arguably", "ADVERB", "posiblemente, discutiblemente"],
  ["hereafter", "ADVERB", "de ahora en adelante, en el mas alla"],
  ["instead", "ADVERB", "en lugar de eso"],
  ["moreover", "ADVERB", "ademas"],
  ["regardless", "ADVERB", "sin importar, de todos modos"],
  ["seldom", "ADVERB", "rara vez"],
  ["surely", "ADVERB", "seguramente"],
  ["heedlessly", "ADVERB", "imprudentemente"],
  ["naturally", "ADVERB", "naturalmente"],
  ["savagely", "ADVERB", "ferozmente"],
  ["regarding", "ADVERB", "con respecto a"],
  ["relaying", "ADVERB", "retransmitiendo, pasando informacion"],
  ["ought", "ADVERB", "deberia, deber"],
];

const connectors = [
  ["inasmuch as", "en la medida en que", "Inasmuch as the storm damaged the line, the clerk delayed the freight."],
  ["whether", "si, ya sea que", "We must decide whether the reading is fiction or history."],
  ["throughout", "a lo largo de", "The same symbol appears throughout the passage."],
  ["unlike", "a diferencia de", "Unlike the first text, this one uses formal language."],
  ["moreover", "ademas", "The plan is fair; moreover, it is profitable."],
  ["regardless", "sin importar", "Regardless of the outage, the staff kept working."],
  ["instead", "en lugar de eso", "Instead of leaving, the pioneer stayed."],
  ["regarding", "con respecto a", "Regarding the complaint, the clerk stayed calm."],
];

const verbs = [
  ["admonish", "admonished", "admonished", "amonestar, advertir"],
  ["amass", "amassed", "amassed", "acumular"],
  ["arouse", "aroused", "aroused", "despertar, provocar"],
  ["bet", "bet", "bet", "apostar"],
  ["blink", "blinked", "blinked", "parpadear"],
  ["blow", "blew", "blown", "soplar"],
  ["cast", "cast", "cast", "lanzar, elegir elenco"],
  ["cherish", "cherished", "cherished", "apreciar, valorar"],
  ["churn", "churned", "churned", "batir, agitar"],
  ["condemn", "condemned", "condemned", "condenar"],
  ["crawl", "crawled", "crawled", "gatear, arrastrarse"],
  ["criticize", "criticized", "criticized", "criticar"],
  ["devote", "devoted", "devoted", "dedicar"],
  ["discharge", "discharged", "discharged", "descargar, despedir"],
  ["enhance", "enhanced", "enhanced", "mejorar, realzar"],
  ["encompass", "encompassed", "encompassed", "abarcar, incluir"],
  ["encompasses", "encompassed", "encompassed", "abarca, incluye"],
  ["fade", "faded", "faded", "desvanecerse"],
  ["gnaw", "gnawed", "gnawed", "roer, carcomer"],
  ["grant", "granted", "granted", "conceder, otorgar"],
  ["hand", "handed", "handed", "entregar"],
  ["harangue", "harangued", "harangued", "arengar, sermonear"],
  ["handle", "handled", "handled", "manejar, encargarse de"],
  ["loathe", "loathed", "loathed", "detestar"],
  ["nag", "nagged", "nagged", "reprender insistentemente"],
  ["neglect", "neglected", "neglected", "descuidar"],
  ["nod", "nodded", "nodded", "asentir con la cabeza"],
  ["nourish", "nourished", "nourished", "nutrir"],
  ["overcome", "overcame", "overcome", "superar"],
  ["persuade", "persuaded", "persuaded", "persuadir"],
  ["praise", "praised", "praised", "elogiar"],
  ["reap", "reaped", "reaped", "cosechar, obtener"],
  ["rebuke", "rebuked", "rebuked", "reprender"],
  ["relay", "relayed", "relayed", "transmitir, retransmitir"],
  ["scold", "scolded", "scolded", "reprender"],
  ["seek", "sought", "sought", "buscar"],
  ["shout", "shouted", "shouted", "gritar"],
  ["sputter", "sputtered", "sputtered", "chisporrotear, farfullar"],
  ["stand", "stood", "stood", "estar de pie"],
  ["study", "studied", "studied", "estudiar"],
  ["sweep", "swept", "swept", "barrer, arrasar"],
  ["tie", "tied", "tied", "atar, empatar"],
  ["tour", "toured", "toured", "recorrer, hacer un tour"],
  ["usher", "ushered", "ushered", "acompanar, guiar hacia un lugar"],
  ["urge", "urged", "urged", "instar, urgir"],
  ["visualize", "visualized", "visualized", "visualizar"],
  ["wink", "winked", "winked", "hacer un guino"],
  ["wound", "wounded", "wounded", "herir"],
  ["accrue", "accrued", "accrued", "acumularse, devengarse"],
];

const phrasalVerbs = [
  ["call out", "llamar en voz alta; denunciar", "The clerk had to call out the next bid.", "TRANSITIVE_SEPARABLE"],
  ["suck it up", "aguantarse, aceptar algo dificil", "He had to suck it up and finish the route.", "TRANSITIVE_INSEPARABLE"],
  ["take control", "tomar el control", "The pioneer decided to take control of the agency.", "TRANSITIVE_INSEPARABLE"],
  ["make up", "inventar; compensar; reconciliarse", "The actor tried to make up a better ending.", "TRANSITIVE_SEPARABLE"],
  ["go up", "subir, aumentar", "The mortgage payments went up after the appraisal.", "INTRANSITIVE_INSEPARABLE"],
  ["went up", "subio, aumento (pasado de go up)", "The mortgage payments went up after the appraisal.", "INTRANSITIVE_INSEPARABLE"],
  ["pay off", "dar resultado; pagar una deuda", "The careful plan began to pay off.", "INTRANSITIVE_INSEPARABLE"],
  ["drop into", "pasar por un lugar brevemente", "The widow would drop into the grocery every morning.", "TRANSITIVE_INSEPARABLE"],
  ["go by", "pasar el tiempo; guiarse por", "Several weeks went by before the railway reopened.", "INTRANSITIVE_INSEPARABLE"],
  ["went by", "paso el tiempo (pasado de go by)", "Several weeks went by before the railway reopened.", "INTRANSITIVE_INSEPARABLE"],
  ["fed up", "estar harto de algo", "The staff were fed up with the outage.", "TRANSITIVE_INSEPARABLE"],
];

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
    targetWords: ["binning", "breeds", "churn", "crawled", "female", "gnawing", "handed", "heavy", "homing", "nod", "seeking", "steel", "stuff", "toured", "discharge", "ushered", "scattered", "chatte", "asleep", "wireless", "ought", "relaying", "sidewalk", "wives"],
    text: "At the warehouse, the staff toured a steel room where binning errors had scattered labels across the floor. A female inspector handed the clerk a heavy ledger about homing birds and different breeds. One tired pigeon crawled under a crate, asleep after gnawing at the rope, while a wireless operator kept relaying updates about the freight discharge. The guide ushered everyone to the sidewalk and gave a nod to the wives who were seeking missing supplies. 'We ought to check every box,' he said. In an old note, the strange word chatte appeared beside other stuff that needed review.",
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

async function createVocabulary() {
  let inserted = 0;
  let skipped = 0;

  for (const [word, type, meaning] of vocabulary) {
    const existing = await prisma.vocabulary.findFirst({
      where: {
        userId: null,
        type,
        word: { equals: word, mode: "insensitive" },
      },
      select: { id: true },
    });

    if (existing) {
      skipped += 1;
      continue;
    }

    await prisma.vocabulary.create({
      data: {
        word,
        type,
        meaning,
        example: null,
        level: null,
        image: null,
        userId: null,
      },
    });
    inserted += 1;
  }

  return { inserted, skipped };
}

async function createConnectors() {
  let inserted = 0;
  let skipped = 0;

  for (const [word, meaning, example] of connectors) {
    const existing = await prisma.connector.findFirst({
      where: { word: { equals: word, mode: "insensitive" } },
      select: { id: true },
    });

    if (existing) {
      skipped += 1;
      continue;
    }

    await prisma.connector.create({
      data: { word, meaning, example, level: null },
    });
    inserted += 1;
  }

  return { inserted, skipped };
}

async function createVerbs() {
  let inserted = 0;
  let skipped = 0;
  const irregular = new Set(["bet", "blow", "cast", "seek", "stand", "sweep"]);

  for (const [base, pastSimple, pastParticiple, meaning] of verbs) {
    const existing = await prisma.verb.findFirst({
      where: { base: { equals: base, mode: "insensitive" } },
      select: { id: true },
    });

    if (existing) {
      skipped += 1;
      continue;
    }

    await prisma.verb.create({
      data: {
        base,
        pastSimple,
        pastParticiple,
        meaning,
        level: null,
        type: irregular.has(base) ? "IRREGULAR" : "REGULAR",
        examples: [],
        audioUrl: null,
      },
    });
    inserted += 1;
  }

  return { inserted, skipped };
}

async function createPhrasalVerbs() {
  let inserted = 0;
  let skipped = 0;

  for (const [verb, meaning, example, category] of phrasalVerbs) {
    const existing = await prisma.phrasalVerb.findFirst({
      where: { verb: { equals: verb, mode: "insensitive" } },
      select: { id: true },
    });

    if (existing) {
      skipped += 1;
      continue;
    }

    await prisma.phrasalVerb.create({
      data: { verb, meaning, example, category, level: null },
    });
    inserted += 1;
  }

  return { inserted, skipped };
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
  const vocab = await createVocabulary();
  const conn = await createConnectors();
  const verb = await createVerbs();
  const phrasal = await createPhrasalVerbs();
  const reading = await createReadings();

  console.log(`[seed-reading-vocabulary] Vocabulary: inserted=${vocab.inserted} skipped=${vocab.skipped}`);
  console.log(`[seed-reading-vocabulary] Connectors: inserted=${conn.inserted} skipped=${conn.skipped}`);
  console.log(`[seed-reading-vocabulary] Verbs: inserted=${verb.inserted} skipped=${verb.skipped}`);
  console.log(`[seed-reading-vocabulary] Phrasal verbs: inserted=${phrasal.inserted} skipped=${phrasal.skipped}`);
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
