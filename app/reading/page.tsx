"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, RefreshCw, Sparkles, XCircle } from "lucide-react";

import {
  READING_PASSAGES,
  type ReadingPassage,
} from "@/lib/reading/bank";

const STORAGE_KEY = "english-app.reading.recent.v1";
const RECENT_LIMIT = 5;

type AnswerState = Record<string, string>;
type CheckedState = Record<string, boolean>;

const pageBg = {
  background:
    "radial-gradient(1100px circle at 10% 0%, rgba(168,85,247,0.18), rgba(2,6,23,0.96) 48%, rgba(2,6,23,1) 100%)",
};

const cardStyle = {
  background: "linear-gradient(145deg, rgba(15,23,42,0.76) 0%, rgba(15,23,42,0.92) 100%)",
  border: "1px solid rgba(168,85,247,0.18)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.24)",
};

const primaryButton = {
  background: "linear-gradient(90deg, #7c3aed, #a855f7)",
};

function loadRecentIds() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry): entry is string => typeof entry === "string");
  } catch {
    return [];
  }
}

function saveRecentIds(ids: string[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.slice(0, RECENT_LIMIT)));
}

function createQueue(passages: ReadingPassage[], excludedIds: string[] = []) {
  const pool = passages.filter((passage) => !excludedIds.includes(passage.id));
  const source = pool.length ? pool : passages;
  return [...source].sort(() => Math.random() - 0.5);
}

function pickRandomPassage(passages: ReadingPassage[], excludedIds: string[] = []) {
  const queue = createQueue(passages, excludedIds);
  return queue[0] ?? READING_PASSAGES[0];
}

export default function ReadingPage() {
  const [ready, setReady] = useState(false);
  const [passages, setPassages] = useState<ReadingPassage[]>(READING_PASSAGES);
  const [passage, setPassage] = useState<ReadingPassage | null>(null);
  const [answers, setAnswers] = useState<AnswerState>({});
  const [checked, setChecked] = useState<CheckedState>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const timeoutId = window.setTimeout(async () => {
      let source = READING_PASSAGES;

      try {
        const res = await fetch("/api/reading");
        if (res.ok) {
          const payload = (await res.json()) as { items?: ReadingPassage[] };
          if (payload.items?.length) {
            source = [...payload.items, ...READING_PASSAGES];
          }
        }
      } catch {
        source = READING_PASSAGES;
      }

      if (cancelled) return;

      const recentIds = loadRecentIds();
      const selected = pickRandomPassage(source, recentIds);
      setPassages(source);
      setPassage(selected);
      setReady(true);
      saveRecentIds([selected.id, ...recentIds]);
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, []);

  const currentQuestion = passage?.questions[currentQuestionIndex] ?? null;
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] ?? "" : "";
  const currentChecked = currentQuestion ? Boolean(checked[currentQuestion.id]) : false;
  const currentCorrect = currentQuestion ? currentAnswer === currentQuestion.answer : false;
  const isLastQuestion = passage ? currentQuestionIndex === passage.questions.length - 1 : false;

  const selectOption = (questionId: string, option: string) => {
    setAnswers((current) => ({ ...current, [questionId]: option }));
  };

  const advanceQuestion = () => {
    if (!passage || !currentQuestion || !currentAnswer.trim()) return;

    setChecked((current) => ({ ...current, [currentQuestion.id]: true }));

    if (!isLastQuestion) {
      setCurrentQuestionIndex((current) => Math.min(current + 1, passage.questions.length - 1));
    }
  };

  const loadNewPassage = () => {
    const recentIds = loadRecentIds();
    const next = pickRandomPassage(passages, passage ? [passage.id, ...recentIds] : recentIds);
    setPassage(next);
    setAnswers({});
    setChecked({});
    setCurrentQuestionIndex(0);
    saveRecentIds([next.id, ...(passage ? [passage.id, ...recentIds] : recentIds)].filter((value, index, array) => array.indexOf(value) === index));
  };

  if (!ready || !passage) {
    return (
      <div className="min-h-screen text-white" style={pageBg}>
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10">
          <div className="rounded-3xl p-10" style={cardStyle}>
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-violet-300" size={22} />
              <p className="text-sm uppercase tracking-[0.28em] text-violet-200/80">Cargando lectura</p>
            </div>
            <h1 className="text-4xl font-bold mb-3">Reading</h1>
            <p className="text-zinc-400">Buscando un texto aleatorio con preguntas de comprensión y vocabulario.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white" style={pageBg}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 space-y-8">
        <section>
          <div className="rounded-3xl p-8 sm:p-10 flex flex-col justify-between" style={cardStyle}>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <Sparkles className="text-amber-300" size={22} />
                  <h2 className="text-2xl font-bold">Datos de esta lectura</h2>
                </div>
                <button
                  onClick={loadNewPassage}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:opacity-95"
                  style={primaryButton}
                >
                  Nueva lectura
                  <RefreshCw size={16} />
                </button>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl px-5 py-4" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500 mb-1">Nivel</p>
                  <p className="text-lg font-semibold text-violet-200">{passage.level}</p>
                </div>
                <div className="rounded-2xl px-5 py-4" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500 mb-1">Longitud</p>
                  <p className="text-lg font-semibold text-zinc-100">{passage.length === "short" ? "Corto" : "Largo"}</p>
                </div>
                <div className="rounded-2xl px-5 py-4" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500 mb-1">Tema</p>
                  <p className="text-lg font-semibold text-zinc-100">{passage.topic}</p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm text-zinc-500">
              Palabra clave para vocabulario: <span className="text-violet-200 font-medium">{passage.targetWord}</span>
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.78fr)] items-start">
          <div className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-zinc-500 mb-2">Lectura actual</p>
                <h2 className="text-3xl font-bold">{passage.title}</h2>
              </div>
              <span className="px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(168,85,247,0.14)", color: "#ddd6fe" }}>
                {passage.level} - {passage.length === "short" ? "Corto" : "Largo"}
              </span>
            </div>

            <p className="text-zinc-300 leading-8 text-base whitespace-pre-line">{passage.text}</p>
          </div>

          {currentQuestion ? (
            <div className="rounded-3xl p-6 sm:p-7 lg:sticky lg:top-6" style={cardStyle}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs px-3 py-1.5 rounded-full font-medium" style={{ background: "rgba(168,85,247,0.14)", color: "#ddd6fe" }}>
                    {currentQuestion.kind === "main_idea" ? "Comprension global" : currentQuestion.kind === "detail" ? "Detalle" : "Vocabulario"}
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    Pregunta {currentQuestionIndex + 1} de {passage.questions.length}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-semibold leading-snug mb-5">{currentQuestion.prompt}</h3>

              <div className="grid gap-3">
                {currentQuestion.options.map((option, optionIndex) => {
                  const selectedOption = currentAnswer === option;
                  const optionCorrect = currentChecked && option === currentQuestion.answer;
                  const optionWrong = currentChecked && selectedOption && !optionCorrect;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => selectOption(currentQuestion.id, option)}
                      disabled={currentChecked}
                      className="w-full text-left rounded-2xl px-4 py-4 transition-all disabled:opacity-95"
                      style={{
                        background: optionCorrect
                          ? "rgba(34,197,94,0.14)"
                          : optionWrong
                            ? "rgba(239,68,68,0.14)"
                            : selectedOption
                              ? "rgba(168,85,247,0.14)"
                              : "rgba(255,255,255,0.04)",
                        border: optionCorrect
                          ? "1px solid rgba(34,197,94,0.45)"
                          : optionWrong
                            ? "1px solid rgba(239,68,68,0.45)"
                            : selectedOption
                              ? "1px solid rgba(168,85,247,0.45)"
                              : "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0" style={{ background: "rgba(255,255,255,0.08)" }}>
                          {String.fromCharCode(65 + optionIndex)}
                        </span>
                        <span className="text-sm sm:text-base">{option}</span>
                        {currentChecked && optionCorrect ? <CheckCircle2 className="ml-auto text-green-400 shrink-0" size={18} /> : null}
                        {currentChecked && optionWrong ? <XCircle className="ml-auto text-red-400 shrink-0" size={18} /> : null}
                      </span>
                    </button>
                  );
                })}
              </div>

              {currentChecked ? (
                <div
                  className="rounded-2xl p-4 mt-5"
                  style={{
                    background: currentCorrect ? "rgba(34,197,94,0.10)" : "rgba(239,68,68,0.10)",
                    border: `1px solid ${currentCorrect ? "rgba(34,197,94,0.28)" : "rgba(239,68,68,0.28)"}`,
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {currentCorrect ? <CheckCircle2 className="text-green-400" size={18} /> : <XCircle className="text-red-400" size={18} />}
                    <span className="font-semibold" style={{ color: currentCorrect ? "#86efac" : "#fca5a5" }}>
                      {currentCorrect ? "Correcto" : `Respuesta correcta: ${currentQuestion.answer}`}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400">{currentQuestion.explanation}</p>
                </div>
              ) : null}

              <button
                onClick={advanceQuestion}
                disabled={!currentAnswer.trim() || currentChecked}
                className="mt-5 w-full px-5 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95 disabled:opacity-40"
                style={primaryButton}
              >
                {currentChecked ? "Completado" : isLastQuestion ? "Terminar" : "Siguiente"}
              </button>
            </div>
          ) : null}
        </section>

      </div>
    </div>
  );
}
