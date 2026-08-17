"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, CheckCircle2, RefreshCw, Shuffle, Sparkles, Trophy, XCircle } from "lucide-react";

import {
  createFreshDeck,
  drawSession,
  normalizeDeck,
  QUESTION_TYPE_DEFINITIONS,
  SESSION_SIZE,
  TOTAL_BANK_SIZE,
  type ExerciseDeck,
  type ExerciseQuestion,
} from "@/lib/exercises/bank";

const STORAGE_KEY = "english-app.exercises.deck.v2";

type Mode = "menu" | "active" | "finished";

const pageBg = {
  background:
    "radial-gradient(1200px circle at 20% 0%, rgba(37,99,235,0.20), rgba(2,6,23,0.98) 52%, rgba(2,6,23,1) 100%)",
};

const cardStyle = {
  background: "linear-gradient(145deg, rgba(15,23,42,0.72) 0%, rgba(15,23,42,0.92) 100%)",
  border: "1px solid rgba(59,130,246,0.18)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.24)",
};

const primaryButton = {
  background: "linear-gradient(90deg, #2563eb, #3b82f6)",
};

const secondaryButton = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.10)",
};

const AUTO_ADVANCE_DELAY_MS = 900;

function loadDeckFromStorage() {
  if (typeof window === "undefined") {
    return createFreshDeck();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createFreshDeck();
    }

    const parsed = JSON.parse(raw);
    return normalizeDeck(parsed) ?? createFreshDeck();
  } catch {
    return createFreshDeck();
  }
}

export default function ExercisesPage() {
  const [deck, setDeck] = useState<ExerciseDeck | null>(null);
  const [deckReady, setDeckReady] = useState(false);
  const [mode, setMode] = useState<Mode>("menu");
  const [sessionQuestions, setSessionQuestions] = useState<ExerciseQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const advanceTimerRef = useRef<number | null>(null);
  const submitLockRef = useRef(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDeck(loadDeckFromStorage());
      setDeckReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!deckReady || !deck) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(deck));
  }, [deck, deckReady]);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const currentQuestion = sessionQuestions[current] ?? null;
  const totalQuestions = sessionQuestions.length || SESSION_SIZE;
  const progress = sessionQuestions.length
    ? ((current + (checked ? 1 : 0)) / sessionQuestions.length) * 100
    : 0;

  const resetSessionState = () => {
    submitLockRef.current = false;
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setCurrent(0);
    setSelectedAnswer("");
    setChecked(false);
    setCorrect(false);
    setScore(0);
  };

  const beginSession = () => {
    if (!deck) return;
    const next = drawSession(deck);
    setDeck(next.nextDeck);
    setSessionQuestions(next.questions);
    resetSessionState();
    setMode("active");
  };

  const goHome = () => {
    setMode("menu");
    setSessionQuestions([]);
    resetSessionState();
  };

  const resetBank = () => {
    const freshDeck = createFreshDeck();
    setDeck(freshDeck);
    setSessionQuestions([]);
    resetSessionState();
    setMode("menu");
  };

  const submitAnswer = (answer: string) => {
    if (!currentQuestion || checked || submitLockRef.current) return;

    submitLockRef.current = true;
    setSelectedAnswer(answer);

    const isCorrect = answer.trim().toLowerCase() === currentQuestion.correctAnswer.trim().toLowerCase();
    setCorrect(isCorrect);
    if (isCorrect) {
      setScore((value) => value + 1);
    }
    setChecked(true);

    advanceTimerRef.current = window.setTimeout(() => {
      advanceTimerRef.current = null;
      submitLockRef.current = false;
      nextQuestion();
    }, AUTO_ADVANCE_DELAY_MS);
  };

  const nextQuestion = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    submitLockRef.current = false;

    if (current + 1 >= sessionQuestions.length) {
      setMode("finished");
      return;
    }

    setCurrent((value) => value + 1);
    setSelectedAnswer("");
    setChecked(false);
    setCorrect(false);
  };

  if (!deckReady) {
    return (
      <div className="min-h-screen text-white" style={pageBg}>
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10">
          <div className="rounded-3xl p-10" style={cardStyle}>
            <div className="flex items-center gap-3 mb-4">
              <Shuffle className="text-sky-300" size={22} />
              <p className="text-sm uppercase tracking-[0.28em] text-sky-200/80">Cargando banco</p>
            </div>
            <h1 className="text-4xl font-bold mb-3">Ejercicios prácticos</h1>
            <p className="text-zinc-400">Preparando las 2,000 preguntas del banco y la rotación sin repeticiones.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white" style={pageBg}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10">
        {mode === "menu" ? (
          <div className="space-y-8">
            <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] items-stretch">
              <div className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
                <div className="flex items-center gap-3 mb-5">
                  <BookOpen className="text-sky-300" size={26} />
                  <span className="text-sm uppercase tracking-[0.28em] text-sky-200/80">Banco de práctica</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
                  Ejercicios aleatorios, sin repeticiones y con variedad real.
                </h1>
                <p className="text-zinc-400 mt-4 text-lg max-w-2xl">
                  Cada vez que pulses comenzar se arma una ronda nueva con 30 preguntas distintas, tomadas de un banco de
                  alrededor de 2,000 preguntas y rotadas sin repetir hasta agotar cada tipo.
                </p>

                <div className="flex flex-wrap gap-3 mt-6">
                  <button
                    onClick={beginSession}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95 disabled:opacity-40"
                    style={primaryButton}
                    disabled={!deckReady}
                  >
                    Comenzar ejercicios
                    <Shuffle size={16} />
                  </button>
                  <button
                    onClick={resetBank}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95"
                    style={secondaryButton}
                  >
                    Reiniciar banco
                    <RefreshCw size={16} />
                  </button>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Banco total", value: `${TOTAL_BANK_SIZE.toLocaleString()}` },
                    { label: "Por ronda", value: `${SESSION_SIZE}` },
                    { label: "Tipos distintos", value: `${QUESTION_TYPE_DEFINITIONS.length}` },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.04)" }}>
                      <p className="text-3xl font-bold text-sky-300">{item.value}</p>
                      <p className="text-sm text-zinc-400 mt-1">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl p-8 sm:p-10 flex flex-col justify-between" style={cardStyle}>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="text-amber-300" size={22} />
                    <h2 className="text-2xl font-bold">Qué hace esta ronda</h2>
                  </div>
                  <ul className="space-y-4 text-zinc-300">
                    <li className="flex items-start gap-3">
                      <span className="text-sky-300 mt-1">•</span>
                      <span>Selecciona 30 preguntas de 30 tipos distintos.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-sky-300 mt-1">•</span>
                      <span>Baraja el orden de la ronda cada vez que empiezas.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-sky-300 mt-1">•</span>
                      <span>Guarda la rotación para no repetir hasta agotar el banco.</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-sm uppercase tracking-[0.24em] text-zinc-500 mb-3">Tipos incluidos</p>
                  <div className="flex flex-wrap gap-2">
                    {QUESTION_TYPE_DEFINITIONS.map((definition) => (
                      <span
                        key={definition.type}
                        className="px-3 py-1.5 rounded-full text-xs sm:text-sm"
                        style={{ background: "rgba(59,130,246,0.12)", color: "#bfdbfe" }}
                      >
                        {definition.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Más variedad",
                  text: "Cada tipo trae variantes generadas con sujetos, verbos y contextos distintos.",
                },
                {
                  title: "Sin repeticiones",
                  text: "La app consume una cola persistente para evitar que salgan las mismas preguntas seguidas.",
                },
                {
                  title: "Respuesta guiada",
                  text: "Cada ejercicio muestra opciones y una explicación clara al verificar.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl p-6" style={cardStyle}>
                  <p className="font-semibold mb-2">{item.title}</p>
                  <p className="text-sm text-zinc-400">{item.text}</p>
                </div>
              ))}
            </section>
          </div>
        ) : mode === "finished" ? (
          <div className="max-w-2xl mx-auto">
            <div className="rounded-3xl p-8 sm:p-10 text-center" style={cardStyle}>
              <div className="flex justify-center mb-5">
                <Trophy className="text-amber-300" size={56} />
              </div>
              <h2 className="text-4xl font-bold mb-3">Ronda completada</h2>
              <p className="text-zinc-400 mb-6">
                Respondiste {score} de {sessionQuestions.length} preguntas correctamente.
              </p>

              <div className="w-full rounded-full h-3 mb-4" style={{ background: "rgba(255,255,255,0.08)" }}>
                <div
                  className="h-3 rounded-full transition-all"
                  style={{
                    width: `${sessionQuestions.length ? (score / sessionQuestions.length) * 100 : 0}%`,
                    background: "linear-gradient(90deg, #22c55e, #16a34a)",
                  }}
                />
              </div>

              <p className="text-sm text-zinc-500 mb-8">
                La próxima ronda volverá a mezclar el banco para darte preguntas nuevas.
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <button onClick={beginSession} className="px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95" style={primaryButton}>
                  Nueva ronda
                </button>
                <button onClick={goHome} className="px-6 py-3 rounded-full font-semibold text-sm" style={secondaryButton}>
                  Volver al inicio
                </button>
              </div>
            </div>
          </div>
        ) : currentQuestion ? (
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between gap-4 mb-5">
              <p className="text-sm text-zinc-400">
                Pregunta {current + 1} de {totalQuestions}
              </p>
              <p className="text-sm text-zinc-400">
                Puntuación: <span className="text-green-400 font-semibold">{score}</span>
              </p>
            </div>

            <div className="w-full rounded-full h-2 mb-8" style={{ background: "rgba(255,255,255,0.08)" }}>
              <div
                className="h-2 rounded-full transition-all"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #2563eb, #3b82f6)",
                }}
              />
            </div>

            <div className="rounded-3xl p-7 sm:p-8" style={cardStyle}>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="text-xs px-3 py-1.5 rounded-full font-medium" style={{ background: "rgba(59,130,246,0.15)", color: "#93c5fd" }}>
                  {currentQuestion.title}
                </span>
                <span
                  className="text-xs px-3 py-1.5 rounded-full font-medium"
                  style={{ background: "rgba(34,197,94,0.12)", color: "#86efac" }}
                >
                  {currentQuestion.level}
                </span>
              </div>

              <p className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">{currentQuestion.prompt}</p>
              {currentQuestion.hint ? <p className="text-sm text-zinc-500 mt-4">Pista: {currentQuestion.hint}</p> : null}

              <div className="grid gap-3 mt-7">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrectOption = option.trim().toLowerCase() === currentQuestion.correctAnswer.trim().toLowerCase();
                  const showCorrect = checked && isCorrectOption;
                  const showWrong = checked && isSelected && !isCorrectOption;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => submitAnswer(option)}
                      disabled={checked}
                      className="w-full text-left rounded-2xl px-4 py-4 transition-all disabled:opacity-95"
                      style={{
                        background: showCorrect
                          ? "rgba(34,197,94,0.14)"
                          : showWrong
                            ? "rgba(239,68,68,0.14)"
                            : isSelected
                              ? "rgba(59,130,246,0.14)"
                              : "rgba(255,255,255,0.04)",
                        border: showCorrect
                          ? "1px solid rgba(34,197,94,0.45)"
                          : showWrong
                            ? "1px solid rgba(239,68,68,0.45)"
                            : isSelected
                              ? "1px solid rgba(59,130,246,0.45)"
                              : "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0" style={{ background: "rgba(255,255,255,0.08)" }}>
                          {String.fromCharCode(65 + currentQuestion.options.indexOf(option))}
                        </span>
                        <span className="text-sm sm:text-base">{option}</span>
                        {checked && isCorrectOption ? <CheckCircle2 className="ml-auto text-green-400 shrink-0" size={18} /> : null}
                        {checked && isSelected && !isCorrectOption ? <XCircle className="ml-auto text-red-400 shrink-0" size={18} /> : null}
                      </span>
                    </button>
                  );
                })}
              </div>

              {checked ? (
                <div
                  className="rounded-2xl p-5 mt-6"
                  style={{
                    background: correct ? "rgba(34,197,94,0.10)" : "rgba(239,68,68,0.10)",
                    border: `1px solid ${correct ? "rgba(34,197,94,0.28)" : "rgba(239,68,68,0.28)"}`,
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {correct ? <CheckCircle2 className="text-green-400" size={18} /> : <XCircle className="text-red-400" size={18} />}
                    <span className="font-semibold" style={{ color: correct ? "#86efac" : "#fca5a5" }}>
                      {correct ? "Respuesta correcta" : `Respuesta correcta: ${currentQuestion.correctAnswer}`}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400">{currentQuestion.explanation}</p>
                  <p className="text-xs text-zinc-500 mt-3">Avanzando automáticamente...</p>
                </div>
              ) : null}

              <div className="flex flex-wrap gap-3 mt-7">
                <button onClick={goHome} className="px-6 py-3 rounded-full font-semibold text-sm" style={secondaryButton}>
                  Salir
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
