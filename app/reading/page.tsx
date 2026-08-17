"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, CheckCircle2, RefreshCw, Sparkles, XCircle } from "lucide-react";

import {
  createReadingQueue,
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

const secondaryButton = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.10)",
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

function pickRandomPassage(excludedIds: string[] = []) {
  const queue = createReadingQueue(excludedIds);
  return queue[0] ?? READING_PASSAGES[0];
}

export default function ReadingPage() {
  const [ready, setReady] = useState(false);
  const [passage, setPassage] = useState<ReadingPassage | null>(null);
  const [answers, setAnswers] = useState<AnswerState>({});
  const [checked, setChecked] = useState<CheckedState>({});

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const recentIds = loadRecentIds();
      const selected = pickRandomPassage(recentIds);
      setPassage(selected);
      setReady(true);
      saveRecentIds([selected.id, ...recentIds]);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const allChecked = passage ? passage.questions.every((question) => checked[question.id]) : false;
  const score = passage ? passage.questions.filter((question) => checked[question.id] && answers[question.id] === question.answer).length : 0;

  const questionCountLabel = useMemo(() => {
    if (!passage) return "0 preguntas";
    return `${passage.questions.length} preguntas`;
  }, [passage]);

  const selectOption = (questionId: string, option: string) => {
    setAnswers((current) => ({ ...current, [questionId]: option }));
  };

  const checkQuestion = (questionId: string) => {
    setChecked((current) => ({ ...current, [questionId]: true }));
  };

  const loadNewPassage = () => {
    const recentIds = loadRecentIds();
    const next = pickRandomPassage(passage ? [passage.id, ...recentIds] : recentIds);
    setPassage(next);
    setAnswers({});
    setChecked({});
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
        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-stretch">
          <div className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
            <div className="flex items-center gap-3 mb-5">
              <BookOpen className="text-violet-300" size={28} />
              <span className="text-sm uppercase tracking-[0.28em] text-violet-200/80">Reading</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Texto aleatorio con preguntas de comprensión y vocabulario.
            </h1>
            <p className="text-zinc-400 mt-4 text-lg max-w-2xl">
              Cada vez que entras se carga una lectura distinta, desde A1 hasta C2, con textos cortos y largos.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              <button
                onClick={loadNewPassage}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95"
                style={primaryButton}
              >
                Nueva lectura
                <RefreshCw size={16} />
              </button>
              <span className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-sm text-zinc-300" style={secondaryButton}>
                {questionCountLabel}
              </span>
            </div>
          </div>

          <div className="rounded-3xl p-8 sm:p-10 flex flex-col justify-between" style={cardStyle}>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="text-amber-300" size={22} />
                <h2 className="text-2xl font-bold">Datos de esta lectura</h2>
              </div>
              <div className="grid gap-3">
                <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500 mb-1">Nivel</p>
                  <p className="text-lg font-semibold text-violet-200">{passage.level}</p>
                </div>
                <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500 mb-1">Longitud</p>
                  <p className="text-lg font-semibold text-zinc-100">{passage.length === "short" ? "Corto" : "Largo"}</p>
                </div>
                <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500 mb-1">Tema</p>
                  <p className="text-lg font-semibold text-zinc-100">{passage.topic}</p>
                </div>
              </div>
            </div>

            <p className="mt-8 text-sm text-zinc-500">
              Palabra clave para vocabulario: <span className="text-violet-200 font-medium">{passage.targetWord}</span>
            </p>
          </div>
        </section>

        <section className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-zinc-500 mb-2">Lectura actual</p>
              <h2 className="text-3xl font-bold">{passage.title}</h2>
            </div>
            <span className="px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(168,85,247,0.14)", color: "#ddd6fe" }}>
              {passage.level} - {passage.length === "short" ? "Corto" : "Largo"}
            </span>
          </div>

          <p className="text-zinc-300 leading-8 text-base sm:text-lg whitespace-pre-line">{passage.text}</p>
        </section>

        <section className="grid gap-4">
          {passage.questions.map((question) => {
            const selected = answers[question.id] ?? "";
            const isChecked = Boolean(checked[question.id]);
            const isCorrect = selected === question.answer;

            return (
              <div key={question.id} className="rounded-3xl p-6 sm:p-7" style={cardStyle}>
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="text-xs px-3 py-1.5 rounded-full font-medium" style={{ background: "rgba(168,85,247,0.14)", color: "#ddd6fe" }}>
                    {question.kind === "main_idea" ? "Comprension global" : question.kind === "detail" ? "Detalle" : "Vocabulario"}
                  </span>
                  <h3 className="text-xl font-semibold">{question.prompt}</h3>
                </div>

                <div className="grid gap-3">
                  {question.options.map((option) => {
                    const selectedOption = selected === option;
                    const optionCorrect = isChecked && option === question.answer;
                    const optionWrong = isChecked && selectedOption && !optionCorrect;

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => selectOption(question.id, option)}
                        disabled={isChecked}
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
                            {String.fromCharCode(65 + question.options.indexOf(option))}
                          </span>
                          <span className="text-sm sm:text-base">{option}</span>
                          {isChecked && optionCorrect ? <CheckCircle2 className="ml-auto text-green-400 shrink-0" size={18} /> : null}
                          {isChecked && optionWrong ? <XCircle className="ml-auto text-red-400 shrink-0" size={18} /> : null}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {isChecked ? (
                  <div
                    className="rounded-2xl p-4 mt-5"
                    style={{
                      background: isCorrect ? "rgba(34,197,94,0.10)" : "rgba(239,68,68,0.10)",
                      border: `1px solid ${isCorrect ? "rgba(34,197,94,0.28)" : "rgba(239,68,68,0.28)"}`,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {isCorrect ? <CheckCircle2 className="text-green-400" size={18} /> : <XCircle className="text-red-400" size={18} />}
                      <span className="font-semibold" style={{ color: isCorrect ? "#86efac" : "#fca5a5" }}>
                        {isCorrect ? "Correcto" : `Respuesta correcta: ${question.answer}`}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400">{question.explanation}</p>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-3 mt-5">
                  {!isChecked ? (
                    <button
                      onClick={() => checkQuestion(question.id)}
                      disabled={!selected.trim()}
                      className="px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:opacity-95 disabled:opacity-40"
                      style={primaryButton}
                    >
                      Verificar
                    </button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </section>

        <section className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm text-zinc-400">
                Aciertos: <span className="text-violet-200 font-semibold">{score}</span> de {passage.questions.length}
              </p>
              <p className="text-sm text-zinc-500 mt-1">
                {allChecked
                  ? "Ya completaste todas las preguntas. Puedes abrir otra lectura cuando quieras."
                  : "Responde las tres preguntas para completar la lectura."}
              </p>
            </div>

            <button onClick={loadNewPassage} className="px-6 py-3 rounded-full font-semibold text-sm" style={secondaryButton}>
              Otra lectura
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
