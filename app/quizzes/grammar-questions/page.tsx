"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type QuizQuestion = {
  id: number;
  text: string;
  options: string[];
  correct: string;
  feedback: string;
};

type QuizSessionRecord = {
  questionOrder: number[];
  optionOrders: Record<number, string[]>;
};

const QUIZ_SESSION_STORAGE_KEY = "english-app:quizzes:last-order";

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    text: "The students _________ to visit a museum tomorrow.",
    options: ["is going", "will going", "are going", "will be go"],
    correct: "are going",
    feedback: "\"Are going\" es correcto porque el sujeto es plural (the students) y \"tomorrow\" indica un plan futuro ya decidido.",
  },
  {
    id: 2,
    text: "There _________ twenty-five grammar questions on the test yesterday.",
    options: ["is", "are", "was", "were"],
    correct: "were",
    feedback: "\"Were\" va con \"twenty-five grammar questions\" porque es plural y \"yesterday\" exige pasado.",
  },
  {
    id: 3,
    text: "The birthday party _________ last week.",
    options: ["had", "is", "was", "will be"],
    correct: "was",
    feedback: "\"Was\" es el pasado de \"be\" para un sujeto singular: \"the birthday party\". La pista temporal es \"last week\".",
  },
  {
    id: 4,
    text: "The children _________ their books as the class finished.",
    options: ["have read", "are reading", "reading", "were reading"],
    correct: "were reading",
    feedback: "\"Were reading\" describe una accion en progreso en el pasado cuando otra accion ocurrio: \"as the class finished\".",
  },
  {
    id: 5,
    text: "My neighbor has a blue car. _________ favorite color is blue.",
    options: ["She's", "Hers", "Her", "She"],
    correct: "Her",
    feedback: "\"Her\" es adjetivo posesivo y acompaña al sustantivo \"favorite color\".",
  },
  {
    id: 6,
    text: "Vegetables are _________ to eat than breads and desserts.",
    options: ["healthy", "healthier", "healthiest", "health"],
    correct: "healthier",
    feedback: "\"Healthier\" es comparativo. La palabra \"than\" marca comparacion entre dos grupos.",
  },
  {
    id: 7,
    text: "I wanted to buy some ice cream, _________ I didn't have any money.",
    options: ["so", "or", "but", "nor"],
    correct: "but",
    feedback: "\"But\" introduce contraste: queria comprar helado, pero no tenia dinero.",
  },
  {
    id: 8,
    text: "That sandwich was terrible! I _________ sick since I ate it.",
    options: ["would be", "had been", "am", "have been"],
    correct: "have been",
    feedback: "\"Have been\" es present perfect: el malestar empezo cuando comio el sandwich y continua hasta ahora. La pista es \"since\".",
  },
  {
    id: 9,
    text: "I _________ to your office unless you're not in today.",
    options: ["came", "could have come", "will come", "had come"],
    correct: "will come",
    feedback: "\"Will come\" expresa una accion futura condicionada por \"unless\".",
  },
  {
    id: 10,
    text: "If _________ TV is your hobby, you may be called a \"couch potato\".",
    options: ["watching", "to watch", "watch", "watches"],
    correct: "watching",
    feedback: "\"Watching TV\" funciona como gerundio, es decir, como actividad/sustantivo dentro de la frase.",
  },
  {
    id: 11,
    text: "_________ his outstanding performance at the recital, he didn't win a prize.",
    options: ["Although", "In spite", "Since", "Despite"],
    correct: "Despite",
    feedback: "\"Despite\" va seguido de un sustantivo o frase nominal: \"his outstanding performance\". \"Although\" necesitaria una clausula completa.",
  },
  {
    id: 12,
    text: "If I _________, I would live in a castle and enjoy fabulous meals every day.",
    options: ["am a king", "were a king", "would be a king", "had been a king"],
    correct: "were a king",
    feedback: "\"Were a king\" forma el second conditional: if + past simple, would + verbo.",
  },
  {
    id: 13,
    text: "Look at the prices! Those imported fruits cost _________ those grown here.",
    options: ["twice much as", "twice as much as", "twice much than", "twice more than"],
    correct: "twice as much as",
    feedback: "La estructura correcta para comparar cantidad o precio es \"twice as much as\".",
  },
  {
    id: 14,
    text: "Slightly crumbly and pale yellow with blue-green veins, _________ in many recipes.",
    options: [
      "you can use the versatile favorite, Stilton cheese",
      "Stilton cheese is a versatile favorite that can be used",
      "you can use Stilton cheese, the versatile favorite",
      "a versatile favorite that can be used is Stilton cheese"
    ],
    correct: "Stilton cheese is a versatile favorite that can be used",
    feedback: "La frase inicial describe al sujeto, por eso debe seguir \"Stilton cheese\". Asi se evita un dangling modifier.",
  },
  {
    id: 15,
    text: "(Encuentra el error) He is studying law at the university in order becoming an attorney.",
    options: ["is studying", "in order", "becoming", "an"],
    correct: "becoming",
    feedback: "Despues de \"in order\" usamos infinitivo: \"in order to become an attorney\".",
  },
  {
    id: 16,
    text: "(Encuentra el error) One of the greatest German composers is Beethoven, who wrote a often-performed Symphony No. 5 in C minor.",
    options: ["of", "the", "a", "who"],
    correct: "a",
    feedback: "Antes de sonido vocal se usa \"an\": \"an often-performed Symphony\".",
  },
  {
    id: 17,
    text: "(Encuentra el error) Much doctors urge their patients to exercise more.",
    options: ["Much", "urge", "their", "to exercise"],
    correct: "Much",
    feedback: "\"Doctors\" es contable plural, asi que se usa \"many doctors\", no \"much doctors\".",
  },
  {
    id: 18,
    text: "(Encuentra el error) Steve is driving his car to work every day, five days a week.",
    options: ["is driving", "to", "day", "a week"],
    correct: "is driving",
    feedback: "\"Every day\" indica rutina. Debe ser present simple: \"Steve drives his car to work\".",
  },
  {
    id: 19,
    text: "(Encuentra el error) The teacher is happy meanwhile the students do their homework.",
    options: ["The teacher", "is", "meanwhile", "do"],
    correct: "meanwhile",
    feedback: "\"Meanwhile\" no funciona como conjuncion aqui. Lo natural es \"while the students do their homework\".",
  },
  {
    id: 20,
    text: "(Encuentra el error) Once Tom and Melinda move into their new house, they celebrate with a party for their friends.",
    options: ["Once", "move", "celebrate", "their"],
    correct: "celebrate",
    feedback: "Con \"once\" para un evento futuro, la clausula principal necesita futuro: \"they will celebrate\".",
  },
  {
    id: 21,
    text: "(Encuentra el error) I didn't hear the phone ring because I am just starting to take a shower.",
    options: ["didn't hear", "ring", "am just starting", "take"],
    correct: "am just starting",
    feedback: "La accion ocurrio en el pasado. Debe ser \"I was just starting to take a shower\".",
  },
  {
    id: 22,
    text: "(Encuentra el error) The dog was played outside, and now he is covered with mud.",
    options: ["The", "played", "is", "covered"],
    correct: "played",
    feedback: "\"Play\" aqui es accion activa del perro. Lo correcto es \"The dog was playing outside\" o \"played outside\".",
  },
  {
    id: 23,
    text: "(Encuentra el error) You're sure to succeed if you keep in with your studies.",
    options: ["sure to", "if", "keep in", "with"],
    correct: "keep in",
    feedback: "La expresion correcta es \"keep up with your studies\", que significa mantenerse al dia.",
  },
  {
    id: 24,
    text: "(Encuentra el error) One of the obvious difference between living in an urban environment and a rural one is the density of the population.",
    options: ["One of", "difference", "the", "living"],
    correct: "difference",
    feedback: "Despues de \"one of the\" va plural: \"one of the obvious differences\".",
  },
  {
    id: 25,
    text: "(Encuentra el error) Although you read today's newspaper, you may come across an article about tornados.",
    options: ["Although", "read", "today's", "come"],
    correct: "Although",
    feedback: "Aqui no hay contraste real. La idea es condicional: \"If you read today's newspaper...\".",
  },
  {
    id: 26,
    text: "(Encuentra el error) Buffalo, which once roam the United States by the millions, had been reduced to a population of only 1,500 by the late 19th century.",
    options: ["which", "roam", "by", "had been"],
    correct: "roam",
    feedback: "\"Once\" habla del pasado, asi que debe ser \"once roamed\".",
  },
  {
    id: 27,
    text: "(Encuentra el error) Rarely do people take the time watching a sunset, look at the stars, or follow a rainbow.",
    options: ["Rarely do", "watching", "look at", "follow"],
    correct: "watching",
    feedback: "Despues de \"take the time\" usamos infinitivo: \"to watch a sunset\".",
  },
  {
    id: 28,
    text: "The word \"unscrupulous\" as used in the passage means:",
    options: ["unprofitable", "entrepreneurial", "dishonest", "secret"],
    correct: "dishonest",
    feedback: "\"Unscrupulous\" describe a alguien sin principios morales, por eso significa \"dishonest\".",
  },
  {
    id: 29,
    text: "My mother _________ dinner when the phone rang.",
    options: ["cooked", "cooks", "was cooking", "is cooking"],
    correct: "was cooking",
    feedback: "\"Was cooking\" muestra una accion en progreso en el pasado interrumpida por otra: \"the phone rang\".",
  },
  {
    id: 30,
    text: "My brother's name is John. _________ wife is a doctor.",
    options: ["His", "He", "He's", "Him"],
    correct: "His",
    feedback: "\"His\" es posesivo y acompaña a \"wife\". \"He\" y \"him\" no pueden modificar un sustantivo.",
  },
  {
    id: 31,
    text: "A luxury car is _________ expensive than an economy car.",
    options: ["much", "most", "more", "many"],
    correct: "more",
    feedback: "\"More expensive than\" es la forma comparativa correcta para adjetivos largos como \"expensive\".",
  },
  {
    id: 32,
    text: "Mike had tickets to a concert, _________ he lost them accidentally.",
    options: ["so", "or", "for", "but"],
    correct: "but",
    feedback: "\"But\" conecta dos ideas opuestas: tenia boletos, pero los perdio.",
  },
  {
    id: 33,
    text: "Her hobby is traveling. She _________ many countries already.",
    options: ["is visiting", "has visited", "will visit", "visits"],
    correct: "has visited",
    feedback: "\"Has visited\" es present perfect. \"Already\" sugiere experiencia acumulada hasta ahora.",
  },
  {
    id: 34,
    text: "I _________ to the dentist unless I feel better.",
    options: ["had gone", "would go", "went", "will go"],
    correct: "will go",
    feedback: "\"Will go\" expresa una decision futura condicionada por \"unless I feel better\".",
  },
  {
    id: 35,
    text: "The students asked for more time _________ the material that will be on the test.",
    options: ["to review", "review", "reviewing", "for review"],
    correct: "to review",
    feedback: "\"To review\" expresa proposito: pidieron mas tiempo para repasar el material.",
  },
  {
    id: 36,
    text: "_________ what some people believe, a tomato is actually considered a fruit.",
    options: ["However", "In spite", "Despite", "Although"],
    correct: "Despite",
    feedback: "\"Despite\" va antes de una frase nominal: \"what some people believe\". Introduce contraste.",
  },
  {
    id: 37,
    text: "If Jenny _________, she would travel all around the world, visiting many places.",
    options: ["is rich", "rich", "have rich", "were rich"],
    correct: "were rich",
    feedback: "\"Were rich\" pertenece al second conditional para situaciones hipoteticas: if + past, would + verb.",
  },
  {
    id: 38,
    text: "The cost of living in urban areas _________ in rural ones.",
    options: [
      "are often twice as much as those",
      "is often two times more than those",
      "is often twice as much as that",
      "are often twice more than that"
    ],
    correct: "is often twice as much as that",
    feedback: "\"The cost\" es singular, por eso \"is\". Ademas, comparamos cost con cost: \"as much as that in rural ones\".",
  },
  {
    id: 39,
    text: "A model student and outstanding athlete, _________ his perseverance and enthusiasm.",
    options: [
      "Michael's success is in large part due to",
      "Michael has succeeded in large part due to",
      "success for Michael is due in large part to",
      "success is due in large part to Michael and"
    ],
    correct: "Michael has succeeded in large part due to",
    feedback: "La frase inicial describe a Michael, asi que la clausula debe empezar con \"Michael\" para evitar un modificador mal colocado.",
  },
  {
    id: 40,
    text: "(Encuentra el error) Shakespeare is generally considered a best playwright in the English language.",
    options: ["is", "a", "best", "the"],
    correct: "a",
    feedback: "Con superlativos usamos \"the\": \"the best playwright\", no \"a best playwright\".",
  },
  {
    id: 41,
    text: "(Encuentra el error) Most people would recommend to travel by plane since it is faster than by car.",
    options: ["Most", "to travel", "faster", "by car"],
    correct: "to travel",
    feedback: "Despues de \"recommend\" usamos gerundio: \"recommend traveling by plane\".",
  },
  {
    id: 42,
    text: "(Encuentra el error) Robert riding his bike to school every morning.",
    options: ["riding", "his", "to", "every"],
    correct: "riding",
    feedback: "La oracion necesita verbo conjugado. Con rutina seria: \"Robert rides his bike...\".",
  },
  {
    id: 43,
    text: "(Encuentra el error) Athletes become tired during playing a big game.",
    options: ["Athletes", "become", "during", "playing"],
    correct: "during",
    feedback: "\"During\" va con sustantivo. Con una accion usamos \"while playing a big game\".",
  },
  {
    id: 44,
    text: "(Encuentra el error) I will call you next week after I will receive your letter.",
    options: ["will call", "after", "will receive", "your"],
    correct: "will receive",
    feedback: "Despues de conectores temporales como \"after\", usamos present simple para futuro: \"after I receive your letter\".",
  },
  {
    id: 45,
    text: "(Encuentra el error) She has never been in an English-speaking country until she visited Australia.",
    options: ["has never been", "an", "English-speaking", "visited"],
    correct: "has never been",
    feedback: "Con \"until she visited Australia\" hablamos de un punto pasado. Lo natural es \"She had never been... until she visited...\".",
  },
  {
    id: 46,
    text: "(Encuentra el error) You shouldn't turn in a good opportunity when you get one.",
    options: ["shouldn't", "turn in", "when", "you get"],
    correct: "turn in",
    feedback: "El phrasal verb correcto es \"turn down\" para rechazar una oportunidad. \"Turn in\" significa entregar o irse a dormir.",
  },
  {
    id: 47,
    text: "(Encuentra el error) Whether effective an explanation is depends on how clearly it is understood.",
    options: ["Whether", "an explanation", "depends", "is understood"],
    correct: "Whether",
    feedback: "La forma correcta es \"How effective an explanation is...\". \"Whether\" introduce alternativas, no grado.",
  },
  {
    id: 48,
    text: "(Encuentra el error) After arriving in a new city, you should meeting some of the locals, eat some of the native foods, and visit the recommended sights.",
    options: ["arriving", "meeting", "eat", "recommended"],
    correct: "meeting",
    feedback: "Despues de \"should\" usamos verbo base: \"you should meet..., eat..., and visit...\".",
  }
];

function shuffleArray<T>(items: readonly T[]) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

function hasSameOrder<T>(
  items: readonly T[],
  previousOrder: readonly (number | string)[] | undefined,
  getValue: (item: T) => number | string
) {
  return Boolean(
    previousOrder &&
      items.length === previousOrder.length &&
      items.every((item, index) => getValue(item) === previousOrder[index])
  );
}

function avoidSameOrder<T>(
  items: T[],
  previousOrder: readonly (number | string)[] | undefined,
  getValue: (item: T) => number | string
) {
  if (items.length < 2 || !hasSameOrder(items, previousOrder, getValue)) {
    return items;
  }

  return [items[1], items[0], ...items.slice(2)];
}

function createQuizSession(previousSession: QuizSessionRecord | null = null): QuizQuestion[] {
  const shuffledQuestions = avoidSameOrder(
    shuffleArray(quizQuestions),
    previousSession?.questionOrder,
    (question) => question.id
  );

  return shuffledQuestions.map((question) => ({
    ...question,
    options: avoidSameOrder(
      shuffleArray(question.options),
      previousSession?.optionOrders[question.id],
      (option) => option
    ),
  }));
}

function createQuizSessionRecord(questions: readonly QuizQuestion[]): QuizSessionRecord {
  return {
    questionOrder: questions.map((question) => question.id),
    optionOrders: questions.reduce<Record<number, string[]>>((orders, question) => {
      orders[question.id] = question.options;
      return orders;
    }, {}),
  };
}

function readPreviousQuizSession() {
  if (typeof window === "undefined") return null;

  try {
    const storedSession = window.localStorage.getItem(QUIZ_SESSION_STORAGE_KEY);
    if (!storedSession) return null;

    return JSON.parse(storedSession) as QuizSessionRecord;
  } catch {
    return null;
  }
}

function saveQuizSession(questions: readonly QuizQuestion[]) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(
    QUIZ_SESSION_STORAGE_KEY,
    JSON.stringify(createQuizSessionRecord(questions))
  );
}

export default function QuizzesPage() {
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const cardStyle = {
    background: "linear-gradient(145deg, rgba(30,58,120,0.4) 0%, rgba(15,23,42,0.6) 100%)",
    border: "1px solid rgba(59,130,246,0.2)",
  };

  const currentQuestion = sessionQuestions[currentQuestionIndex];
  const totalQuestions = sessionQuestions.length || quizQuestions.length;

  useEffect(() => {
    const nextSession = createQuizSession(readPreviousQuizSession());
    // localStorage is only available after mount, so the randomized session starts here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSessionQuestions(nextSession);
    saveQuizSession(nextSession);
  }, []);

  const handleSelect = (option: string) => {
    if (isAnswered || !currentQuestion) return;
    setSelectedAnswer(option);
    setIsAnswered(true);

    if (option === currentQuestion.correct) {
      setScore((currentScore) => currentScore + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex + 1 < sessionQuestions.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    const nextSession = createQuizSession(createQuizSessionRecord(sessionQuestions));
    setSessionQuestions(nextSession);
    saveQuizSession(nextSession);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6">
      <header className="mb-5 text-center">
        <h1 className="text-3xl font-bold">Test de Nivel General</h1>
      </header>

      {!currentQuestion && !showResult ? (
        <div className="rounded-2xl p-5 md:p-6 text-center text-zinc-300" style={cardStyle}>
          Preparando quiz...
        </div>
      ) : !showResult && currentQuestion ? (
        <div className="rounded-2xl p-5 md:p-6" style={cardStyle}>
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-zinc-400">
              Pregunta {currentQuestionIndex + 1} de {totalQuestions}
            </span>
            <span className="text-sm font-semibold text-blue-400">
              Puntuación: {score}
            </span>
          </div>

          <h2 className="text-xl font-semibold mb-5 text-zinc-100 leading-snug">
            {currentQuestion.text}
          </h2>

          <div className="flex flex-col gap-2.5 mb-5">
            {currentQuestion.options.map((option) => {
              let buttonStyle = "bg-white/5 border-white/10 hover:bg-white/10 text-zinc-200";
              
              if (isAnswered) {
                if (option === currentQuestion.correct) {
                  buttonStyle = "bg-green-500/20 border-green-500/50 text-green-300"; // Correct answer styling
                } else if (option === selectedAnswer) {
                  buttonStyle = "bg-red-500/20 border-red-500/50 text-red-300"; // Incorrect selected answer
                } else {
                  buttonStyle = "bg-white/5 border-white/10 opacity-50"; // Unselected answers
                }
              }

              return (
                <button
                  key={`${currentQuestion.id}-${option}`}
                  onClick={() => handleSelect(option)}
                  disabled={isAnswered}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 font-medium ${buttonStyle}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {isAnswered ? (
            <div
              className="rounded-2xl px-4 py-3 mb-5"
              style={{
                background:
                  selectedAnswer === currentQuestion.correct
                    ? "rgba(34,197,94,0.12)"
                    : "rgba(239,68,68,0.12)",
                border:
                  selectedAnswer === currentQuestion.correct
                    ? "1px solid rgba(34,197,94,0.28)"
                    : "1px solid rgba(239,68,68,0.28)",
              }}
            >
              <p
                className="text-sm font-bold mb-2"
                style={{
                  color:
                    selectedAnswer === currentQuestion.correct ? "#86efac" : "#fca5a5",
                }}
              >
                {selectedAnswer === currentQuestion.correct
                  ? "Correcto"
                  : `Respuesta correcta: ${currentQuestion.correct}`}
              </p>
              <p className="text-sm text-zinc-300 leading-snug">
                {currentQuestion.feedback}
              </p>
            </div>
          ) : null}

          <div className="flex justify-end">
            <button
              onClick={handleNext}
              disabled={!isAnswered}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                isAnswered
                  ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg hover:shadow-blue-500/25"
                  : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
              }`}
            >
              {currentQuestionIndex + 1 === totalQuestions ? "Ver Resultados" : "Siguiente Pregunta"}
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl p-8 text-center" style={cardStyle}>
          <h2 className="text-3xl font-bold mb-4">¡Test Completado!</h2>
          <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 mb-6">
            {score} / {totalQuestions}
          </div>
          <p className="text-zinc-300 mb-8 max-w-md mx-auto">
            {score > 40
              ? "¡Excelente trabajo! Tienes un dominio muy sólido del idioma."
              : score > 25
              ? "Buen trabajo. Estás en el camino correcto, sigue practicando para afinar los detalles."
              : "Es un buen punto de partida. Te recomendamos repasar las bases de gramática y vocabulario."}
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={restartQuiz}
              className="px-6 py-3 rounded-full text-sm font-bold transition-all bg-white/10 hover:bg-white/20 text-white"
            >
              Reintentar Quiz
            </button>
            <Link
              href="/exercises"
              className="px-6 py-3 rounded-full text-sm font-bold transition-all bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25"
            >
              Volver a Ejercicios
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
