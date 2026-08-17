/* eslint-disable no-console, @typescript-eslint/no-require-imports */

const { PrismaClient } = require("@prisma/client");
const { seedPhonetics } = require("./seed-phonetic");

const prisma = new PrismaClient();

const NOUNS_ES = [
  { word: "Pigeon", meaning: "Paloma" },
  { word: "cents", meaning: "Centavos" },
  { word: "spite", meaning: "Rencor, despecho" },
  { word: "profit", meaning: "Ganancia, beneficio" },
  { word: "allowance", meaning: "Subsidio, asignación, permiso" },
  { word: "enquiry", meaning: "Consulta, investigación" },
  { word: "wonder", meaning: "Maravilla, asombro" },
  { word: "supplies", meaning: "Suministros, provisiones" },
  { word: "cacophony", meaning: "Cacofonía" },
  { word: "serendipity", meaning: "Serendipia, hallazgo afortunado" },
  { word: "mindset", meaning: "Modo de pensar" },
  { word: "throughput", meaning: "Rendimiento, tasa de transmisión" },
  { word: "budgets", meaning: "Presupuestos" },
  { word: "lake", meaning: "Lago" },
  { word: "insights", meaning: "Perspectiva, comprensión, análisis" },
  { word: "accuracy", meaning: "Exactitud, precisión" },
  { word: "roof", meaning: "Techo" },
  { word: "rash", meaning: "Sarpullido" },
  { word: "issues", meaning: "Problemas, fallos, asuntos, cuestiones" },
  { word: "trails", meaning: "Senderos, rutas, rastro, huella, registro" },
  { word: "approach", meaning: "Enfoque, método, estrategia" },
  { word: "workload", meaning: "Carga de trabajo" },
  { word: "schedule", meaning: "Horario, programa, agenda" },
  { word: "effort", meaning: "Esfuerzo" },
  { word: "sentiment", meaning: "Sentimiento, opinión" },
  { word: "wrangling", meaning: "Disputa, discusión, altercado" },
  { word: "behavior", meaning: "Comportamiento, conducta" },
  { word: "rise", meaning: "Subida, aumento, ascenso" },
  { word: "saucers", meaning: "Platillos" },
  { word: "upturn", meaning: "Mejora, repunte" },
  { word: "input", meaning: "Entrada, aportación, contribución" },
  { word: "upkeep", meaning: "Mantenimiento, conservación" },
  { word: "storeys", meaning: "Pisos (de un edificio)" },
  { word: "soil", meaning: "Tierra, suelo" },
  { word: "bearing", meaning: "Rumbo, orientación, relación, comportamiento" },
  { word: "engines", meaning: "Motores" },
  { word: "shovel", meaning: "Pala" },
  { word: "rope", meaning: "Cuerda, soga" },
  { word: "regret", meaning: "Arrepentimiento, pesar" },
  { word: "demeanor", meaning: "Comportamiento, actitud, conducta" },
  { word: "speech", meaning: "Discurso, habla" },
  { word: "surge", meaning: "Oleada, aumento repentino" },
  { word: "time-keeping", meaning: "Control del tiempo, puntualidad" },
  { word: "scheme", meaning: "Plan, proyecto, sistema, esquema" },
  { word: "proposal", meaning: "Propuesta" },
  { word: "purpose", meaning: "Propósito, objetivo" },
  { word: "ambition", meaning: "Ambición" },
  { word: "sensitivity", meaning: "Sensibilidad" },
  { word: "ignorance", meaning: "Ignorancia" },
  { word: "furniture", meaning: "Muebles" },
  { word: "child-rearing", meaning: "Crianza de los hijos" },
  { word: "worth", meaning: "Valor, mérito" },
  { word: "wellness", meaning: "Bienestar" },
  { word: "effectiveness", meaning: "Efectividad, eficacia" },
  { word: "appropriateness", meaning: "Idoneidad, conveniencia" },
  { word: "amateurs", meaning: "Aficionados, amateur" },
  { word: "chief", meaning: "Jefe, líder" },
  { word: "assets", meaning: "Activos, bienes, recursos" },
  { word: "commitment", meaning: "Compromiso" },
  { word: "steward", meaning: "Administrador, encargado, mayordomo" },
  { word: "matter", meaning: "Asunto, tema, materia" },
  { word: "staff", meaning: "Personal, empleados" },
  { word: "bill", meaning: "Factura, cuenta, proyecto de ley" },
  { word: "wedding", meaning: "Boda" },
  { word: "guests", meaning: "Invitados" },
  { word: "handkerchiefs", meaning: "Pañuelos" },
  { word: "ducks", meaning: "Patos" },
  { word: "plot", meaning: "Trama, argumento, parcela, complot" },
  { word: "Strike", meaning: "Huelga" },
  { word: "scepter", meaning: "Cetro" },
];

const VERBS_ES = [
  { no: 1, base: "threaten", pastSimple: "threatened", pastParticiple: "threatened", meaning: "Amenazar / Amenazado, en peligro" },
  { no: 2, base: "announce", pastSimple: "announced", pastParticiple: "announced", meaning: "Anunciar / Anunciado" },
  { no: 3, base: "near", pastSimple: "neared", pastParticiple: "neared", meaning: "Acercarse / Se acercó" },
  { no: 4, base: "draw", pastSimple: "drew", pastParticiple: "drawn", meaning: "Dibujar, atraer, sacar" },
  { no: 5, base: "grasp", pastSimple: "grasped", pastParticiple: "grasped", meaning: "Comprender" },
  { no: 6, base: "clutch", pastSimple: "clutched", pastParticiple: "clutched", meaning: "Agarrar, sujetar (generalmente por miedo o ansiedad)" },
  { no: 7, base: "clasp", pastSimple: "clasped", pastParticiple: "clasped", meaning: "Abrochar, Abrazar, sujetar" },
  { no: 8, base: "grip", pastSimple: "gripped", pastParticiple: "gripped", meaning: "Agarrar, sujetar" },
  { no: 9, base: "furnish", pastSimple: "furnished", pastParticiple: "furnished", meaning: "Suministrar, amueblar / Suministra, amuebla" },
  { no: 10, base: "cater", pastSimple: "catered", pastParticiple: "catered", meaning: "Satisfacer, proveer / Satisface, provee" },
  { no: 11, base: "earn", pastSimple: "earned", pastParticiple: "earned", meaning: "Ganar / Ganancia, beneficio, ganar" },
  { no: 12, base: "argue", pastSimple: "argued", pastParticiple: "argued", meaning: "Discutir" },
  { no: 13, base: "agree", pastSimple: "agreed", pastParticiple: "agreed", meaning: "Estar de acuerdo" },
  { no: 14, base: "stretch", pastSimple: "stretched", pastParticiple: "stretched", meaning: "Estirarse" },
  { no: 15, base: "engage", pastSimple: "engaged", pastParticiple: "engaged", meaning: "Comprometer, involucrar, contratar" },
  { no: 16, base: "breathe", pastSimple: "breathed", pastParticiple: "breathed", meaning: "Respirar" },
  { no: 17, base: "wonder", pastSimple: "wondered", pastParticiple: "wondered", meaning: "Preguntarse, maravillarse" },
  { no: 18, base: "highlight", pastSimple: "highlighted", pastParticiple: "highlighted", meaning: "Resaltar, subrayar, destacar" },
  { no: 19, base: "approach", pastSimple: "approached", pastParticiple: "approached", meaning: "Acercarse, aproximarse, abordar" },
  { no: 20, base: "enforce", pastSimple: "enforced", pastParticiple: "enforced", meaning: "Hacer cumplir, imponer, aplicar (ley, etc.)" },
  { no: 21, base: "troubleshoot", pastSimple: "troubleshoot", pastParticiple: "troubleshoot", meaning: "Solucionar problemas, diagnosticar fallas" },
  { no: 22, base: "jog", pastSimple: "jogged", pastParticiple: "jogged", meaning: "Trotar" },
  { no: 23, base: "chop", pastSimple: "chopped", pastParticiple: "chopped", meaning: "Cortar, picar, trocear" },
  { no: 24, base: "dig", pastSimple: "dug", pastParticiple: "dug", meaning: "Cavar, excavar" },
  { no: 25, base: "seek", pastSimple: "sought", pastParticiple: "sought", meaning: "Buscar, solicitar" },
  { no: 26, base: "desire", pastSimple: "desired", pastParticiple: "desired", meaning: "Desear" },
  { no: 27, base: "rise", pastSimple: "rose", pastParticiple: "risen", meaning: "Subir, levantarse, aumentar" },
  { no: 28, base: "accuse", pastSimple: "accused", pastParticiple: "accused", meaning: "Acusar" },
  { no: 29, base: "blame", pastSimple: "blamed", pastParticiple: "blamed", meaning: "Culpar, echar la culpa" },
  { no: 30, base: "deny", pastSimple: "denied", pastParticiple: "denied", meaning: "Negar" },
  { no: 31, base: "wipe", pastSimple: "wiped", pastParticiple: "wiped", meaning: "Limpiar, secar, borrar" },
  { no: 32, base: "lay", pastSimple: "laid", pastParticiple: "laid", meaning: "Poner, colocar, tender" },
  { no: 33, base: "handle", pastSimple: "handled", pastParticiple: "handled", meaning: "Manejar, gestionar, tratar" },
  { no: 34, base: "notice", pastSimple: "noticed", pastParticiple: "noticed", meaning: "Notar, darse cuenta, observar" },
  { no: 35, base: "beg", pastSimple: "begged", pastParticiple: "begged", meaning: "Suplicar, rogar, mendigar" },
  { no: 36, base: "suit", pastSimple: "suited", pastParticiple: "suited", meaning: "Venir bien, convenir, ser adecuado" },
  { no: 37, base: "regret", pastSimple: "regretted", pastParticiple: "regretted", meaning: "Arrepentirse, lamentar" },
  { no: 38, base: "regard", pastSimple: "regarded", pastParticiple: "regarded", meaning: "Considerar, ver, respetar" },
  { no: 39, base: "emerge", pastSimple: "emerged", pastParticiple: "emerged", meaning: "Surgir, emerger, aparecer" },
  { no: 40, base: "reverberate", pastSimple: "reverberated", pastParticiple: "reverberated", meaning: "Resonar, repercutir" },
  { no: 41, base: "tremble", pastSimple: "trembled", pastParticiple: "trembled", meaning: "Temblar" },
  { no: 42, base: "resound", pastSimple: "resounded", pastParticiple: "resounded", meaning: "Resonar, retumbar" },
  { no: 43, base: "struggle", pastSimple: "struggled", pastParticiple: "struggled", meaning: "Luchar, esforzarse, batallar" },
  { no: 45, base: "collide", pastSimple: "collided", pastParticiple: "collided", meaning: "Chocar, colisionar" },
  { no: 46, base: "clash", pastSimple: "clashed", pastParticiple: "clashed", meaning: "Chocar, enfrentarse" },
  { no: 47, base: "fulfill", pastSimple: "fulfilled", pastParticiple: "fulfilled", meaning: "Cumplir, realizar" },
  { no: 48, base: "treat", pastSimple: "treated", pastParticiple: "treated", meaning: "Tratar, invitar" },
  { no: 49, base: "outperform", pastSimple: "outperformed", pastParticiple: "outperformed", meaning: "Superar en rendimiento" },
  { no: 50, base: "oversee", pastSimple: "oversaw", pastParticiple: "overseen", meaning: "Supervisar, vigilar" },
  { no: 51, base: "inquire", pastSimple: "inquired", pastParticiple: "inquired", meaning: "Preguntar, investigar, indagar" },
  { no: 52, base: "hire", pastSimple: "hired", pastParticiple: "hired", meaning: "Contratar, alquilar" },
  { no: 53, base: "realize", pastSimple: "realized", pastParticiple: "realized", meaning: "Darse cuenta" },
  { no: 54, base: "roam", pastSimple: "roamed", pastParticiple: "roamed", meaning: "VAGAR" },
  { no: 55, base: "smash", pastSimple: null, pastParticiple: null, meaning: "Romper, golpear fuerte, aplastar" },
];

async function seedVocabularyNouns() {
  const normalized = NOUNS_ES.map((entry) => ({
    word: entry.word.trim(),
    meaning: entry.meaning.trim(),
  })).filter((entry) => entry.word.length > 0 && entry.meaning.length > 0);

  const existing = await prisma.vocabulary.findMany({
    where: {
      type: "NOUN",
      userId: null,
      OR: normalized.map((entry) => ({
        word: { equals: entry.word, mode: "insensitive" },
      })),
    },
    select: { word: true },
  });

  const existingLower = new Set(existing.map((row) => row.word.toLowerCase()));

  const toCreate = normalized
    .filter((entry) => !existingLower.has(entry.word.toLowerCase()))
    .map((entry) => ({
      word: entry.word,
      meaning: entry.meaning,
      type: "NOUN",
      example: null,
      level: null,
      image: null,
      userId: null,
    }));

  if (toCreate.length > 0) {
    await prisma.vocabulary.createMany({ data: toCreate });
  }

  return { inserted: toCreate.length, skipped: normalized.length - toCreate.length };
}

async function seedVerbs() {
  const normalized = VERBS_ES.map((entry) => ({
    no: entry.no,
    base: entry.base.trim(),
    pastSimple: entry.pastSimple ? entry.pastSimple.trim() : null,
    pastParticiple: entry.pastParticiple ? entry.pastParticiple.trim() : null,
    meaning: entry.meaning.trim(),
  })).filter((entry) => entry.base.length > 0 && entry.meaning.length > 0);

  const irregularBases = new Set([
    "draw",
    "dig",
    "seek",
    "rise",
    "lay",
    "oversee",
    "troubleshoot",
  ]);

  const existing = await prisma.verb.findMany({
    where: {
      OR: normalized.map((entry) => ({
        base: { equals: entry.base, mode: "insensitive" },
      })),
    },
    select: { base: true },
  });

  const existingLower = new Set(existing.map((row) => row.base.toLowerCase()));

  const toCreate = normalized
    .filter((entry) => !existingLower.has(entry.base.toLowerCase()))
    .map((entry) => ({
      base: entry.base,
      pastSimple: entry.pastSimple,
      pastParticiple: entry.pastParticiple,
      meaning: entry.meaning,
      level: null,
      type: irregularBases.has(entry.base.toLowerCase()) ? "IRREGULAR" : "REGULAR",
      examples: [],
      audioUrl: null,
    }));

  if (toCreate.length > 0) {
    await prisma.verb.createMany({ data: toCreate });
  }

  return { inserted: toCreate.length, skipped: normalized.length - toCreate.length };
}

async function main() {
  const res = await seedVocabularyNouns();
  console.log(
    `[seed] Vocabulary (NOUN): inserted=${res.inserted} skipped=${res.skipped}`
  );

  const verbs = await seedVerbs();
  console.log(`[seed] Verbs: inserted=${verbs.inserted} skipped=${verbs.skipped}`);

  await seedPhonetics(prisma);
}

main()
  .catch((err) => {
    console.error("[seed] failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
