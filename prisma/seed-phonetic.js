/* eslint-disable no-console, @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// ====================================================================
// FONÉTICAS IPA
// ====================================================================

const VOCABULARY_PHONETICS = {
    accuracy: "/ˈækjərəsi/",
    aggressive: "/əˈɡrɛsɪv/",
    aims: "/eɪmz/",
    allowance: "/əˈlaʊəns/",
    amateurs: "/ˈæmətərz/",
    ambition: "/æmˈbɪʃən/",
    approach: "/əˈproʊtʃ/",
    appropriateness: "/əˈproʊpriətnəs/",
    assertive: "/əˈsɜːrtɪv/",
    assets: "/ˈæsɛts/",
    assumption: "/əˈsʌmpʃən/",
    backdrop: "/ˈbækdrɒp/",
    backpropagation: "/ˌbækˌprɒpəˈɡeɪʃən/",
    bearing: "/ˈbɛrɪŋ/",
    behavior: "/bɪˈheɪvjər/",
    benevolent: "/bɪˈnɛvələnt/",
    bill: "/bɪl/",
    blade: "/bleɪd/",
    bounds: "/baʊndz/",
    broadly: "/ˈbrɔːdli/",
    budgets: "/ˈbʌdʒɪts/",
    cacophony: "/kəˈkɒfəni/",
    cane: "/keɪn/",
    cents: "/sɛnts/",
    charming: "/ˈtʃɑːrmɪŋ/",
    cheerful: "/ˈtʃɪərfəl/",
    chief: "/tʃiːf/",
    "child-rearing": "/ˈtʃaɪld ˌrɪərɪŋ/",
    clusters: "/ˈklʌstərz/",
    comforting: "/ˈkʌmfərtɪŋ/",
    commitment: "/kəˈmɪtmənt/",
    demeanor: "/dɪˈmiːnər/",
    dizzy: "/ˈdɪzi/",
    ducks: "/dʌks/",
    due: "/djuː/",
    earnest: "/ˈɜːrnɪst/",
    effectiveness: "/ɪˈfɛktɪvnəs/",
    effort: "/ˈɛfərt/",
    engines: "/ˈɛndʒɪnz/",
    enormous: "/ɪˈnɔːrməs/",
    enquiry: "/ɪnˈkwaɪəri/",
    ephemeral: "/ɪˈfɛmərəl/",
    fading: "/ˈfeɪdɪŋ/",
    fancy: "/ˈfænsi/",
    fluffy: "/ˈflʌfi/",
    forward: "/ˈfɔːrwərd/",
    furniture: "/ˈfɜːrnɪtʃər/",
    grace: "/ɡreɪs/",
    greater: "/ˈɡreɪtər/",
    guests: "/ɡɛsts/",
    guilty: "/ˈɡɪlti/",
    handkerchiefs: "/ˈhæŋkərtʃɪfs/",
    headlines: "/ˈhɛdlaɪnz/",
    homely: "/ˈhoʊmli/",
    ignorance: "/ˈɪɡnərəns/",
    input: "/ˈɪnpʊt/",
    insights: "/ˈɪnsaɪts/",
    issues: "/ˈɪʃuːz/",
    lake: "/leɪk/",
    lame: "/leɪm/",
    landscape: "/ˈlændskeɪp/",
    libations: "/laɪˈbeɪʃənz/",
    "long-term": "/ˌlɒŋ ˈtɜːrm/",
    luminous: "/ˈluːmɪnəs/",
    marvelous: "/ˈmɑːrvələs/",
    matter: "/ˈmætər/",
    mellifluous: "/mɛˈlɪfluəs/",
    mindset: "/ˈmaɪndˌsɛt/",
    miraculous: "/mɪˈrækjələs/",
    nightfall: "/ˈnaɪtfɔːl/",
    perhaps: "/pərˈhæps/",
    pigeon: "/ˈpɪdʒɪn/",
    plot: "/plɒt/",
    poor: "/pʊər/",
    profit: "/ˈprɒfɪt/",
    proposal: "/prəˈpoʊzəl/",
    purpose: "/ˈpɜːrpəs/",
    quite: "/kwaɪt/",
    quixotic: "/kwɪkˈsɒtɪk/",
    rash: "/ræʃ/",
    regret: "/rɪˈɡrɛt/",
    rise: "/raɪz/",
    roof: "/ruːf/",
    rope: "/roʊp/",
    saucers: "/ˈsɔːsərz/",
    scepter: "/ˈsɛptər/",
    schedule: "/ˈskɛdʒuːl/",
    scheme: "/skiːm/",
    scraps: "/skræps/",
    segments: "/ˈsɛɡmənts/",
    sensitivity: "/ˌsɛnsɪˈtɪvɪti/",
    sentiment: "/ˈsɛntɪmənt/",
    serendipity: "/ˌsɛrənˈdɪpɪti/",
    shovel: "/ˈʃʌvəl/",
    sober: "/ˈsoʊbər/",
    soil: "/sɔɪl/",
    solemn: "/ˈsɒləm/",
    sorceress: "/ˈsɔːrsərɪs/",
    spark: "/spɑːrk/",
    speech: "/spiːtʃ/",
    spite: "/spaɪt/",
    staff: "/stæf/",
    steward: "/ˈstuːərd/",
    stingy: "/ˈstɪndʒi/",
    storeys: "/ˈstɔːriz/",
    strike: "/straɪk/",
    stunning: "/ˈstʌnɪŋ/",
    suitable: "/ˈsuːɪtəbəl/",
    sullen: "/ˈsʌlən/",
    supplies: "/səˈplaɪz/",
    surge: "/sɜːrdʒ/",
    surly: "/ˈsɜːrli/",
    surrounded: "/səˈraʊndɪd/",
    takeaways: "/ˈteɪkəweɪz/",
    teal: "/tiːl/",
    throughput: "/ˈθruːpʊt/",
    tight: "/taɪt/",
    "time-keeping": "/ˈtaɪm ˌkiːpɪŋ/",
    trails: "/treɪlz/",
    tranquil: "/ˈtræŋkwɪl/",
    ubiquitous: "/juːˈbɪkwɪtəs/",
    untapped: "/ˌʌnˈtæpt/",
    upkeep: "/ˈʌpkiːp/",
    upturn: "/ˈʌptɜːrn/",
    weak: "/wiːk/",
    wedding: "/ˈwɛdɪŋ/",
    wellness: "/ˈwɛlnəs/",
    wise: "/waɪz/",
    witness: "/ˈwɪtnəs/",
    wits: "/wɪts/",
    wonder: "/ˈwʌndər/",
    workload: "/ˈwɜːrkloʊd/",
    worth: "/wɜːrθ/",
    wrangling: "/ˈræŋɡlɪŋ/",
    witcher: "/ˈwɪtʃər/",
    "washed out": "/ˈwɒʃt aʊt/",
};

const VERB_PHONETICS = {
    accuse: "/əˈkjuːz/",
    agree: "/əˈɡriː/",
    announce: "/əˈnaʊns/",
    approach: "/əˈproʊtʃ/",
    argue: "/ˈɑːrɡjuː/",
    beg: "/bɛɡ/",
    blame: "/bleɪm/",
    breathe: "/briːð/",
    brew: "/bruː/",
    cater: "/ˈkeɪtər/",
    chop: "/tʃɒp/",
    clash: "/klæʃ/",
    clasp: "/klæsp/",
    clutch: "/klʌtʃ/",
    collide: "/kəˈlaɪd/",
    deny: "/dɪˈnaɪ/",
    desire: "/dɪˈzaɪər/",
    dig: "/dɪɡ/",
    draw: "/drɔː/",
    earn: "/ɜːrn/",
    emerge: "/ɪˈmɜːrdʒ/",
    enforce: "/ɪnˈfɔːrs/",
    engage: "/ɪnˈɡeɪdʒ/",
    fade: "/feɪd/",
    fetch: "/fɛtʃ/",
    fit: "/fɪt/",
    fulfill: "/fʊlˈfɪl/",
    furnish: "/ˈfɜːrnɪʃ/",
    grasp: "/ɡræsp/",
    grip: "/ɡrɪp/",
    handle: "/ˈhændəl/",
    highlight: "/ˈhaɪlaɪt/",
    hire: "/haɪər/",
    inquire: "/ɪnˈkwaɪər/",
    jog: "/dʒɒɡ/",
    lay: "/leɪ/",
    near: "/nɪər/",
    notice: "/ˈnoʊtɪs/",
    outperform: "/ˌaʊtpərˈfɔːrm/",
    oversee: "/ˌoʊvərˈsiː/",
    preen: "/priːn/",
    realize: "/ˈriːəlaɪz/",
    regard: "/rɪˈɡɑːrd/",
    regret: "/rɪˈɡrɛt/",
    remind: "/rɪˈmaɪnd/",
    resound: "/rɪˈzaʊnd/",
    reverberate: "/rɪˈvɜːrbəreɪt/",
    rise: "/raɪz/",
    roam: "/roʊm/",
    seek: "/siːk/",
    smash: "/smæʃ/",
    stretch: "/strɛtʃ/",
    struggle: "/ˈstrʌɡəl/",
    suit: "/suːt/",
    threaten: "/ˈθrɛtən/",
    treat: "/triːt/",
    tremble: "/ˈtrɛmbəl/",
    troubleshoot: "/ˈtrʌbəlʃuːt/",
    unravel: "/ˌʌnˈrævəl/",
    unseat: "/ˌʌnˈsiːt/",
    wipe: "/waɪp/",
    wonder: "/ˈwʌndər/",
    yield: "/jiːld/",
};

const CONNECTOR_PHONETICS = {
    although: "/ɔːlˈðoʊ/",
    "as a result": "/æz ə rɪˈzʌlt/",
    besides: "/bɪˈsaɪdz/",
    "by contrast": "/baɪ ˈkɒntræst/",
    despite: "/dɪˈspaɪt/",
    "even though": "/ˈiːvən ðoʊ/",
    furthermore: "/ˈfɜːrðərˌmɔːr/",
    however: "/haʊˈɛvər/",
    "in addition": "/ɪn əˈdɪʃən/",
    "in fact": "/ɪn fækt/",
    instead: "/ɪnˈstɛd/",
    meanwhile: "/ˈmiːnˌwaɪl/",
    moreover: "/ˌmɔːrˈoʊvər/",
    nevertheless: "/ˌnɛvərðəˈlɛs/",
    "on the other hand": "/ɒn ði ˈʌðər hænd/",
    otherwise: "/ˈʌðərwaɪz/",
    therefore: "/ˈðɛərfɔːr/",
    throughout: "/θruːˈaʊt/",
    unless: "/ənˈlɛs/",
    whose: "/huːz/",
    overnight: "/ˌoʊvərˈnaɪt/",
    slightly: "/ˈslaɪtli/",
    quite: "/kwaɪt/",
    crumbly: "/ˈkrʌmbli/",
};

const PHRASAL_VERB_PHONETICS = {
    "agree with": "/əˈɡriː wɪð/",
    "back in": "/bæk ɪn/",
    "back off": "/bæk ɒf/",
    "believe in": "/bɪˈliːv ɪn/",
    "break down": "/breɪk daʊn/",
    "break off": "/breɪk ɒf/",
    "break out": "/breɪk aʊt/",
    "break up": "/breɪk ʌp/",
    "call off": "/kɔːl ɒf/",
    "carry on": "/ˈkæri ɒn/",
    "catch up": "/kætʃ ʌp/",
    "check in": "/tʃɛk ɪn/",
    "check out": "/tʃɛk aʊt/",
    "come along": "/kʌm əˈlɒŋ/",
    "come back": "/kʌm bæk/",
    "come in": "/kʌm ɪn/",
    "come into": "/kʌm ˈɪntə/",
    "come on": "/kʌm ɒn/",
    "come over": "/kʌm ˈoʊvər/",
    "cut off": "/kʌt ɒf/",
    "deal with": "/diːl wɪð/",
    "depend on": "/dɪˈpɛnd ɒn/",
    "dig into": "/dɪɡ ˈɪntə/",
    "drop by": "/drɒp baɪ/",
    "drop out": "/drɒp aʊt/",
    "eat out": "/iːt aʊt/",
    "fall apart": "/fɔːl əˈpɑːrt/",
    "fall down": "/fɔːl daʊn/",
    "fall out": "/fɔːl aʊt/",
    "fill in": "/fɪl ɪn/",
    "find out": "/faɪnd aʊt/",
    "get along with": "/ɡɛt əˈlɒŋ wɪð/",
    "get away": "/ɡɛt əˈweɪ/",
    "get by": "/ɡɛt baɪ/",
    "get going": "/ɡɛt ˈɡoʊɪŋ/",
    "get into": "/ɡɛt ˈɪntə/",
    "get on": "/ɡɛt ɒn/",
    "get over": "/ɡɛt ˈoʊvər/",
    "get together": "/ɡɛt təˈɡɛðər/",
    "get up": "/ɡɛt ʌp/",
    "give away": "/ɡɪv əˈweɪ/",
    "give back": "/ɡɪv bæk/",
    "give in": "/ɡɪv ɪn/",
    "give up": "/ɡɪv ʌp/",
    "go along with": "/ɡoʊ əˈlɒŋ wɪð/",
    "go away": "/ɡoʊ əˈweɪ/",
    "go off": "/ɡoʊ ɒf/",
    "go on": "/ɡoʊ ɒn/",
    "go out": "/ɡoʊ aʊt/",
    "go over": "/ɡoʊ ˈoʊvər/",
    "grow up": "/ɡroʊ ʌp/",
    "hang on": "/hæŋ ɒn/",
    "hang out": "/hæŋ aʊt/",
    "hold on": "/hoʊld ɒn/",
    "hold up": "/hoʊld ʌp/",
    "hurry up": "/ˈhʌri ʌp/",
    "join in": "/dʒɔɪn ɪn/",
    "keep on": "/kiːp ɒn/",
    "level off": "/ˈlɛvəl ɒf/",
    "lie down": "/laɪ daʊn/",
    "listen to": "/ˈlɪsən tə/",
    "look after": "/lʊk ˈɑːftər/",
    "look around": "/lʊk əˈraʊnd/",
    "look for": "/lʊk fɔːr/",
    "look forward to": "/lʊk ˈfɔːrwərd tə/",
    "look out": "/lʊk aʊt/",
    "make for": "/meɪk fɔːr/",
    "move on": "/muːv ɒn/",
    "move out": "/muːv aʊt/",
    "pass away": "/pæs əˈweɪ/",
    "pass out": "/pæs aʊt/",
    "pull over": "/pʊl ˈoʊvər/",
    "put across": "/pʊt əˈkrɒs/",
    "put away": "/pʊt əˈweɪ/",
    "put down": "/pʊt daʊn/",
    "put in": "/pʊt ɪn/",
    "put off": "/pʊt ɒf/",
    "put out": "/pʊt aʊt/",
    "put through": "/pʊt θruː/",
    "put together": "/pʊt təˈɡɛðər/",
    "put up with": "/pʊt ʌp wɪð/",
    "run away": "/rʌn əˈweɪ/",
    "run into": "/rʌn ˈɪntə/",
    "run out": "/rʌn aʊt/",
    "set out": "/sɛt aʊt/",
    "set up": "/sɛt ʌp/",
    "show off": "/ʃoʊ ɒf/",
    "show up": "/ʃoʊ ʌp/",
    "sit down": "/sɪt daʊn/",
    "sleep in": "/sliːp ɪn/",
    "speak up": "/spiːk ʌp/",
    "stand up": "/stænd ʌp/",
    "stand up for": "/stænd ʌp fɔːr/",
    "start up": "/stɑːrt ʌp/",
    "take part in": "/teɪk pɑːrt ɪn/",
    "take up": "/teɪk ʌp/",
    "try on": "/traɪ ɒn/",
    "turn on": "/tɜːrn ɒn/",
    "turn up": "/tɜːrn ʌp/",
    "wait for": "/weɪt fɔːr/",
    "wipe off": "/waɪp ɒf/",
    "wipe up": "/waɪp ʌp/",
};

// ====================================================================
// FUNCIONES DE ACTUALIZACIÓN
// ====================================================================

async function updateVocabulary() {
    const records = await prisma.vocabulary.findMany({
        where: { phonetic: null },
        select: { id: true, word: true },
    });

    let updated = 0, skipped = 0;

    for (const r of records) {
        const key = r.word.toLowerCase().trim();
        const phonetic = VOCABULARY_PHONETICS[key] || VOCABULARY_PHONETICS[r.word.trim()];
        if (phonetic) {
            await prisma.vocabulary.update({ where: { id: r.id }, data: { phonetic } });
            console.log(`  ✅ [Vocab] ${r.word} → ${phonetic}`);
            updated++;
        } else {
            console.log(`  ⚠️  [Vocab] ${r.word} → sin fonética`);
            skipped++;
        }
    }

    return { updated, skipped };
}

async function updateVerbs() {
    const records = await prisma.verb.findMany({
        where: { phonetic: null },
        select: { id: true, base: true },
    });

    let updated = 0, skipped = 0;

    for (const r of records) {
        const phonetic = VERB_PHONETICS[r.base.toLowerCase().trim()];
        if (phonetic) {
            await prisma.verb.update({ where: { id: r.id }, data: { phonetic } });
            console.log(`  ✅ [Verb] ${r.base} → ${phonetic}`);
            updated++;
        } else {
            console.log(`  ⚠️  [Verb] ${r.base} → sin fonética`);
            skipped++;
        }
    }

    return { updated, skipped };
}

async function updatePhrasalVerbs() {
    const records = await prisma.phrasalVerb.findMany({
        where: { phonetic: null },
        select: { id: true, verb: true },
    });

    let updated = 0, skipped = 0;

    for (const r of records) {
        const phonetic = PHRASAL_VERB_PHONETICS[r.verb.toLowerCase().trim()];
        if (phonetic) {
            await prisma.phrasalVerb.update({ where: { id: r.id }, data: { phonetic } });
            console.log(`  ✅ [Phrasal] ${r.verb} → ${phonetic}`);
            updated++;
        } else {
            console.log(`   [Phrasal] ${r.verb} → sin fonética`);
            skipped++;
        }
    }

    return { updated, skipped };
}

async function updateConnectors() {
    const records = await prisma.connector.findMany({
        where: { phonetic: null },
        select: { id: true, word: true },
    });

    let updated = 0, skipped = 0;

    for (const r of records) {
        const phonetic = CONNECTOR_PHONETICS[r.word.toLowerCase().trim()];
        if (phonetic) {
            await prisma.connector.update({ where: { id: r.id }, data: { phonetic } });
            console.log(`  [Connector] ${r.word} → ${phonetic}`);
            updated++;
        } else {
            console.log(`   [Connector] ${r.word} → sin fonética`);
            skipped++;
        }
    }

    return { updated, skipped };
}

// ====================================================================
// MAIN
// ====================================================================

async function main() {
    console.log("\n🌱 Iniciando seed de fonéticas...\n");

    const vocab = await updateVocabulary();
    const verbs = await updateVerbs();
    const phrasal = await updatePhrasalVerbs();
    const conn = await updateConnectors();

    console.log("\n Resumen:");
    console.log(`  Vocabulary:    updated=${vocab.updated}   skipped=${vocab.skipped}`);
    console.log(`  Verbs:         updated=${verbs.updated}   skipped=${verbs.skipped}`);
    console.log(`  PhrasalVerbs:  updated=${phrasal.updated} skipped=${phrasal.skipped}`);
    console.log(`  Connectors:    updated=${conn.updated}    skipped=${conn.skipped}`);
    console.log("\nListo.\n");
}

main()
    .catch((err) => {
        console.error("[seed-phonetic] failed:", err);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });