"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  Clock3,
  Headphones,
  Languages,
  Mic,
  Send,
  Sparkles,
  Shuffle,
  XCircle,
} from "lucide-react";

import { VocabularyChallenge } from "@/components/routine/vocabulary-challenge";
import { type ReadingPassage } from "@/lib/reading/bank";
import {
  getRoutineGrammarDrills,
  getRoutineListeningLesson,
  getRoutineReadingPassage,
  getRoutineWritingPrompt,
  getRoutineSpeakingPrompt,
  ROUTINE_PHASES,
  type GrammarDrill,
  type ListeningLesson,
  type MultipleChoiceQuestion,
  type RoutinePhaseId,
  type SpeakingPrompt,
  type WritingPrompt,
} from "@/lib/routine/bank";
import { countWords, getVocabularyMatches } from "@/lib/routine/vocabulary";
import { easeOutCubic } from "@/lib/easing";
import { cn } from "@/lib/utils";

type AnswerMap = Record<string, string>;
type CheckedMap = Record<string, boolean>;
type RoutineSelectionSnapshot = {
  readingId?: string;
  writingId?: string;
  listeningId?: string;
  speakingId?: string;
  grammarIds?: string[];
};

const WRITING_STORAGE_KEY = "english-app.routine.writing.v1";
const ROUTINE_SNAPSHOT_STORAGE_KEY = "english-app.routine.snapshot.v1";
const SPEAKING_STORAGE_KEY = "english-app.routine.speaking.v1";

const pageBg = {
  background:
    "radial-gradient(1200px circle at 15% 0%, rgba(59,130,246,0.20), rgba(2,6,23,0.98) 48%, rgba(2,6,23,1) 100%)",
};

const cardStyle = {
  background: "linear-gradient(145deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.94) 100%)",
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

function loadStoredValue(key: string) {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function saveStoredValue(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted browsers.
  }
}

function clearStoredValue(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors in restricted browsers.
  }
}

function loadRoutineSnapshot() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(ROUTINE_SNAPSHOT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as RoutineSelectionSnapshot;
  } catch {
    return null;
  }
}

function saveRoutineSnapshot(snapshot: RoutineSelectionSnapshot) {
  try {
    window.localStorage.setItem(ROUTINE_SNAPSHOT_STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage errors in restricted browsers.
  }
}

function createRoutineSelection(previous?: RoutineSelectionSnapshot) {
  return {
    readingPassage: getRoutineReadingPassage(previous?.readingId),
    writingPrompt: getRoutineWritingPrompt(previous?.writingId),
    listeningLesson: getRoutineListeningLesson(previous?.listeningId),
    grammarDrills: getRoutineGrammarDrills(previous?.grammarIds ?? []),
    speakingPrompt: getRoutineSpeakingPrompt(previous?.speakingId),
  };
}

function getRoutineSnapshot(selection: ReturnType<typeof createRoutineSelection>): RoutineSelectionSnapshot {
  return {
    readingId: selection.readingPassage.id,
    writingId: selection.writingPrompt.id,
    listeningId: selection.listeningLesson.id,
    speakingId: selection.speakingPrompt.id,
    grammarIds: selection.grammarDrills.map((drill) => drill.id),
  };
}

function shuffleAnswerState(questions: Array<{ id: string }>) {
  return questions.reduce<AnswerMap>((accumulator, question) => {
    accumulator[question.id] = "";
    return accumulator;
  }, {});
}

function createCheckedState(questions: Array<{ id: string }>) {
  return questions.reduce<CheckedMap>((accumulator, question) => {
    accumulator[question.id] = false;
    return accumulator;
  }, {});
}

function QuestionCard({
  question,
  selected,
  checked,
  onSelect,
  onCheck,
  onRetry,
}: {
  question: MultipleChoiceQuestion;
  selected: string;
  checked: boolean;
  onSelect: (value: string) => void;
  onCheck: () => void;
  onRetry?: () => void;
}) {
  const isCorrect = selected === question.answer;

  return (
    <div className="rounded-3xl p-6 sm:p-7" style={cardStyle}>
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <span className="text-xs px-3 py-1.5 rounded-full font-medium" style={{ background: "rgba(59,130,246,0.14)", color: "#bfdbfe" }}>
          Question
        </span>
        <h3 className="text-xl font-semibold">{question.prompt}</h3>
      </div>

      <div className="grid gap-3">
        {question.options.map((option) => {
          const selectedOption = selected === option;
          const optionCorrect = checked && option === question.answer;
          const optionWrong = checked && selectedOption && !optionCorrect;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(option)}
              disabled={checked}
              className="w-full text-left rounded-2xl px-4 py-4 transition-all disabled:opacity-95"
              style={{
                background: optionCorrect
                  ? "rgba(34,197,94,0.14)"
                  : optionWrong
                    ? "rgba(239,68,68,0.14)"
                    : selectedOption
                      ? "rgba(59,130,246,0.14)"
                      : "rgba(255,255,255,0.04)",
                border: optionCorrect
                  ? "1px solid rgba(34,197,94,0.45)"
                  : optionWrong
                    ? "1px solid rgba(239,68,68,0.45)"
                    : selectedOption
                      ? "1px solid rgba(59,130,246,0.45)"
                      : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0" style={{ background: "rgba(255,255,255,0.08)" }}>
                  {String.fromCharCode(65 + question.options.indexOf(option))}
                </span>
                <span className="text-sm sm:text-base">{option}</span>
                {checked && optionCorrect ? <CheckCircle2 className="ml-auto text-green-400 shrink-0" size={18} /> : null}
                {checked && optionWrong ? <XCircle className="ml-auto text-red-400 shrink-0" size={18} /> : null}
              </span>
            </button>
          );
        })}
      </div>

      {checked ? (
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
              {isCorrect ? "Correct" : `Correct answer: ${question.answer}`}
            </span>
          </div>
          <p className="text-sm text-zinc-400">{question.explanation}</p>
          {onRetry && !isCorrect ? (
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 px-4 py-2 rounded-full text-sm font-semibold transition-all hover:opacity-95"
              style={secondaryButton}
            >
              Retry question
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3 mt-5">
        {!checked ? (
          <button
            onClick={onCheck}
            disabled={!selected.trim()}
            className="px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:opacity-95 disabled:opacity-40"
            style={primaryButton}
          >
            Check
          </button>
        ) : null}
      </div>
    </div>
  );
}

function SpeakingCountdown({
  secondsLeft,
  totalSeconds,
}: {
  secondsLeft: number;
  totalSeconds: number;
}) {
  const percentage = totalSeconds ? Math.max(0, Math.min(100, (secondsLeft / totalSeconds) * 100)) : 0;

  return (
    <div className="rounded-3xl p-6" style={cardStyle}>
      <p className="text-sm uppercase tracking-[0.28em] text-sky-200/80 mb-2">Contador</p>
      <div className="flex items-end gap-4">
        <p className="text-5xl font-bold">{secondsLeft}</p>
        <p className="text-zinc-400 mb-1">segundos restantes</p>
      </div>
      <div className="w-full rounded-full h-3 mt-5" style={{ background: "rgba(255,255,255,0.08)" }}>
        <div
          className="h-3 rounded-full transition-all"
          style={{
            width: `${percentage}%`,
            background: "linear-gradient(90deg, #38bdf8, #2563eb)",
          }}
        />
      </div>
    </div>
  );
}

export default function RoutinePage() {
  const [ready, setReady] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);

  const [readingPassage, setReadingPassage] = useState<ReadingPassage | null>(null);
  const [readingAnswers, setReadingAnswers] = useState<AnswerMap>({});
  const [readingChecked, setReadingChecked] = useState<CheckedMap>({});

  const [writingPrompt, setWritingPrompt] = useState<WritingPrompt | null>(null);
  const [writingText, setWritingText] = useState("");

  const [listeningLesson, setListeningLesson] = useState<ListeningLesson | null>(null);
  const [listeningAnswers, setListeningAnswers] = useState<AnswerMap>({});
  const [listeningChecked, setListeningChecked] = useState<CheckedMap>({});
  const [listeningPlayed, setListeningPlayed] = useState(false);

  const [grammarDrills, setGrammarDrills] = useState<GrammarDrill[]>([]);
  const [grammarAnswers, setGrammarAnswers] = useState<AnswerMap>({});
  const [grammarChecked, setGrammarChecked] = useState<CheckedMap>({});

  const [speakingPrompt, setSpeakingPrompt] = useState<SpeakingPrompt | null>(null);
  const [speakingNotes, setSpeakingNotes] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [speakingRunning, setSpeakingRunning] = useState(false);
  const [speakingDone, setSpeakingDone] = useState(false);

  const intervalRef = useRef<number | null>(null);

  const updateRoutineSnapshot = (
    nextWritingPrompt = writingPrompt,
    nextSpeakingPrompt = speakingPrompt
  ) => {
    if (!readingPassage || !nextWritingPrompt || !listeningLesson || !nextSpeakingPrompt) {
      return;
    }

    saveRoutineSnapshot({
      readingId: readingPassage.id,
      writingId: nextWritingPrompt.id,
      listeningId: listeningLesson.id,
      speakingId: nextSpeakingPrompt.id,
      grammarIds: grammarDrills.map((drill) => drill.id),
    });
  };

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const nextRoutine = createRoutineSelection(loadRoutineSnapshot() ?? undefined);

      setReadingPassage(nextRoutine.readingPassage);
      setReadingAnswers(shuffleAnswerState(nextRoutine.readingPassage.questions));
      setReadingChecked(createCheckedState(nextRoutine.readingPassage.questions));

      setWritingPrompt(nextRoutine.writingPrompt);
      setWritingText("");

      setListeningLesson(nextRoutine.listeningLesson);
      setListeningAnswers(shuffleAnswerState(nextRoutine.listeningLesson.questions));
      setListeningChecked(createCheckedState(nextRoutine.listeningLesson.questions));
      setListeningPlayed(false);

      setGrammarDrills(nextRoutine.grammarDrills);
      setGrammarAnswers(shuffleAnswerState(nextRoutine.grammarDrills));
      setGrammarChecked(createCheckedState(nextRoutine.grammarDrills));

      setSpeakingPrompt(nextRoutine.speakingPrompt);
      setSpeakingNotes(loadStoredValue(SPEAKING_STORAGE_KEY));
      setSecondsLeft(nextRoutine.speakingPrompt.seconds);
      setSpeakingRunning(false);
      setSpeakingDone(false);
      saveRoutineSnapshot(getRoutineSnapshot(nextRoutine));

      setReady(true);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveStoredValue(WRITING_STORAGE_KEY, writingText);
  }, [ready, writingText]);

  useEffect(() => {
    if (!ready) return;
    saveStoredValue(SPEAKING_STORAGE_KEY, speakingNotes);
  }, [ready, speakingNotes]);

  useEffect(() => {
    if (!speakingRunning) {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          if (intervalRef.current !== null) {
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          setSpeakingRunning(false);
          setSpeakingDone(true);
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [speakingRunning]);

  const currentPhase = ROUTINE_PHASES[phaseIndex];

  const readingScore = useMemo(() => {
    if (!readingPassage) return 0;
    return readingPassage.questions.filter((question) => readingChecked[question.id] && readingAnswers[question.id] === question.answer).length;
  }, [readingAnswers, readingChecked, readingPassage]);

  const listeningScore = useMemo(() => {
    if (!listeningLesson) return 0;
    return listeningLesson.questions.filter((question) => listeningChecked[question.id] && listeningAnswers[question.id] === question.answer).length;
  }, [listeningAnswers, listeningChecked, listeningLesson]);

  const grammarScore = useMemo(() => {
    return grammarDrills.filter((question) => grammarChecked[question.id] && grammarAnswers[question.id] === question.answer).length;
  }, [grammarAnswers, grammarChecked, grammarDrills]);

  const writingMatches = useMemo(() => {
    if (!writingPrompt) return [];
    return getVocabularyMatches(writingText, writingPrompt.targetVocabulary);
  }, [writingPrompt, writingText]);

  const completedPhases = useMemo(() => {
    const readingDone = Boolean(
      readingPassage &&
        readingPassage.questions.every(
          (question) => readingChecked[question.id] && readingAnswers[question.id] === question.answer
        )
    );
    const writingDone = Boolean(
      writingPrompt &&
        countWords(writingText) >= writingPrompt.minimumWords &&
        writingMatches.filter((item) => item.matched).length >= Math.min(2, writingPrompt.targetVocabulary.length)
    );
    const listeningDone = Boolean(
      listeningLesson &&
        listeningPlayed &&
        listeningLesson.questions.every(
          (question) => listeningChecked[question.id] && listeningAnswers[question.id] === question.answer
        )
    );
    const grammarDone = Boolean(
      grammarDrills.length &&
        grammarDrills.every((question) => grammarChecked[question.id] && grammarAnswers[question.id] === question.answer)
    );
    const speakingDoneLocal = speakingDone || secondsLeft === 0;

    return {
      reading: readingDone,
      writing: writingDone,
      listening: listeningDone,
      grammar: grammarDone,
      speaking: speakingDoneLocal,
    } satisfies Record<RoutinePhaseId, boolean>;
  }, [
    grammarAnswers,
    grammarChecked,
    grammarDrills,
    listeningAnswers,
    listeningChecked,
    listeningLesson,
    listeningPlayed,
    readingAnswers,
    readingChecked,
    readingPassage,
    secondsLeft,
    speakingDone,
    writingMatches,
    writingPrompt,
    writingText,
  ]);

  const progress = (Object.values(completedPhases).filter(Boolean).length / ROUTINE_PHASES.length) * 100;
  const allDone = Object.values(completedPhases).every(Boolean);

  const startPhase = (index: number) => {
    const nextPhase = ROUTINE_PHASES[index];
    if (nextPhase?.id === "writing") {
      setWritingText("");
      clearStoredValue(WRITING_STORAGE_KEY);
    }
    setPhaseIndex(index);
  };

  const goNext = () => {
    if (phaseIndex >= ROUTINE_PHASES.length - 1) return;
    startPhase(phaseIndex + 1);
  };

  const resetRoutine = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    clearStoredValue(WRITING_STORAGE_KEY);
    setPhaseIndex(0);
    const previousRoutine: RoutineSelectionSnapshot = {
      readingId: readingPassage?.id,
      writingId: writingPrompt?.id ?? undefined,
      listeningId: listeningLesson?.id,
      speakingId: speakingPrompt?.id,
      grammarIds: grammarDrills.map((drill) => drill.id),
    };
    const nextRoutine = createRoutineSelection(previousRoutine);

    setReadingPassage(nextRoutine.readingPassage);
    setReadingAnswers(shuffleAnswerState(nextRoutine.readingPassage.questions));
    setReadingChecked(createCheckedState(nextRoutine.readingPassage.questions));
    setWritingPrompt(nextRoutine.writingPrompt);
    setWritingText("");
    setListeningLesson(nextRoutine.listeningLesson);
    setListeningAnswers(shuffleAnswerState(nextRoutine.listeningLesson.questions));
    setListeningChecked(createCheckedState(nextRoutine.listeningLesson.questions));
    setListeningPlayed(false);
    setGrammarDrills(nextRoutine.grammarDrills);
    setGrammarAnswers(shuffleAnswerState(nextRoutine.grammarDrills));
    setGrammarChecked(createCheckedState(nextRoutine.grammarDrills));
    setSpeakingPrompt(nextRoutine.speakingPrompt);
    setSpeakingNotes("");
    setSecondsLeft(nextRoutine.speakingPrompt.seconds);
    setSpeakingRunning(false);
    setSpeakingDone(false);
    saveRoutineSnapshot(getRoutineSnapshot(nextRoutine));
  };

  const changeWritingPrompt = () => {
    if (!writingPrompt) return;

    const nextWritingPrompt = getRoutineWritingPrompt(writingPrompt.id);
    clearStoredValue(WRITING_STORAGE_KEY);
    setWritingText("");
    setWritingPrompt(nextWritingPrompt);
    updateRoutineSnapshot(nextWritingPrompt, speakingPrompt);
  };

  const changeSpeakingPrompt = () => {
    if (!speakingPrompt) return;

    const nextSpeakingPrompt = getRoutineSpeakingPrompt(speakingPrompt.id);
    clearStoredValue(SPEAKING_STORAGE_KEY);
    setSpeakingNotes("");
    setSecondsLeft(nextSpeakingPrompt.seconds);
    setSpeakingRunning(false);
    setSpeakingDone(false);
    setSpeakingPrompt(nextSpeakingPrompt);
    updateRoutineSnapshot(writingPrompt, nextSpeakingPrompt);
  };

  const speakListeningText = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.94;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
    setListeningPlayed(true);
  };

  const startSpeaking = () => {
    setSpeakingDone(false);
    setSecondsLeft(speakingPrompt?.seconds ?? 0);
    setSpeakingRunning(true);
  };

  if (!ready || !readingPassage || !writingPrompt || !listeningLesson || !speakingPrompt) {
    return (
      <div className="min-h-screen text-white" style={pageBg}>
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10">
          <div className="rounded-3xl p-10" style={cardStyle}>
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-sky-300" size={22} />
              <p className="text-sm uppercase tracking-[0.28em] text-sky-200/80">Loading routine</p>
            </div>
            <h1 className="text-4xl font-bold mb-3">Starting routine</h1>
            <p className="text-zinc-400">Preparing reading, writing, listening, grammar, and speaking.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white" style={pageBg}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 space-y-8">
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: easeOutCubic } }}
          className="rounded-3xl p-8 sm:p-10"
          style={cardStyle}
        >
          <div className="flex justify-end">
            <div className="grid gap-3 sm:grid-cols-2 lg:w-[360px] w-full">
              <Link href="/" className="px-5 py-3 rounded-full text-sm font-semibold text-center transition-all hover:opacity-95" style={secondaryButton}>
                Back to home
              </Link>
              <button onClick={resetRoutine} className="px-5 py-3 rounded-full text-sm font-semibold transition-all hover:opacity-95" style={primaryButton}>
                Restart routine
              </button>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex flex-wrap gap-2 mb-3">
              {ROUTINE_PHASES.map((phase, index) => {
                const isActive = index === phaseIndex;
                const isDone = completedPhases[phase.id];
                return (
                  <button
                    key={phase.id}
                    onClick={() => startPhase(index)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm transition-all",
                      isActive ? "text-white" : "text-zinc-400 hover:text-white"
                    )}
                    style={
                      isActive
                        ? { background: "rgba(59,130,246,0.18)", border: "1px solid rgba(59,130,246,0.28)" }
                        : isDone
                          ? { background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.20)" }
                          : { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }
                    }
                  >
                    {phase.title}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl p-5 sm:p-6 mb-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-500 mb-2">Current phase</p>
              <h2 className="text-2xl sm:text-3xl font-bold">{currentPhase.title}</h2>
              <p className="text-zinc-300 mt-2 max-w-2xl">{currentPhase.subtitle}</p>
            </div>

            <div className="w-full rounded-full h-2" style={{ background: "rgba(255,255,255,0.08)" }}>
              <div
                className="h-2 rounded-full transition-all"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #2563eb, #3b82f6)",
                }}
              />
            </div>
          </div>
        </motion.section>

        {currentPhase.id === "reading" ? (
          <section className="space-y-6">
            <div className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
              <div className="flex items-center gap-3 mb-5">
                <BookOpen className="text-sky-300" size={28} />
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-sky-200/80">Reading</p>
                  <h2 className="text-3xl font-bold mt-1">{readingPassage.title}</h2>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(59,130,246,0.14)", color: "#bfdbfe" }}>
                  {readingPassage.level}
                </span>
                <span className="px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(255,255,255,0.05)", color: "#e2e8f0" }}>
                  {readingPassage.topic}
                </span>
              </div>

              <p className="text-zinc-300 leading-8 text-base sm:text-lg whitespace-pre-line">{readingPassage.text}</p>
            </div>

            <div className="grid gap-4">
              {readingPassage.questions.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  selected={readingAnswers[question.id] ?? ""}
                  checked={readingChecked[question.id] ?? false}
                  onSelect={(value) => setReadingAnswers((current) => ({ ...current, [question.id]: value }))}
                  onCheck={() => setReadingChecked((current) => ({ ...current, [question.id]: true }))}
                  onRetry={() => {
                    setReadingAnswers((current) => ({ ...current, [question.id]: "" }));
                    setReadingChecked((current) => ({ ...current, [question.id]: false }));
                  }}
                />
              ))}
            </div>

            <div className="rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={cardStyle}>
              <div>
                <p className="text-sm text-zinc-400">
                  Correct answers: <span className="text-sky-200 font-semibold">{readingScore}</span> of {readingPassage.questions.length}
                </p>
                <p className="text-sm text-zinc-500 mt-1">
                  {completedPhases.reading
                    ? "You're ready to move on to writing."
                    : "Answer and check each question to complete reading."}
                </p>
              </div>
              <button
                onClick={goNext}
                disabled={!completedPhases.reading}
                className="px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95 disabled:opacity-40"
                style={primaryButton}
              >
                Next phase
              </button>
            </div>
          </section>
        ) : null}

        {currentPhase.id === "writing" ? (
          <section className="space-y-6">
            <VocabularyChallenge
              title={writingPrompt.title}
              debateTopic={writingPrompt.debateTopic}
              focus={writingPrompt.focus}
              targetVocabulary={writingPrompt.targetVocabulary}
              vocabularyGuide={writingPrompt.vocabularyGuide}
              value={writingText}
              onChange={setWritingText}
              minimumWords={writingPrompt.minimumWords}
              onChangePrompt={changeWritingPrompt}
            />

            <div className="rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={cardStyle}>
              <div>
                <p className="text-sm text-zinc-400">
                  Words written: <span className="text-sky-200 font-semibold">{countWords(writingText)}</span> of{" "}
                  {writingPrompt.minimumWords}
                </p>
                <p className="text-sm text-zinc-500 mt-1">
                  Detected suggestions:{" "}
                  <span className="text-green-400 font-semibold">
                    {writingMatches.filter((item) => item.matched).length}
                  </span>{" "}
                  de {writingPrompt.targetVocabulary.length}
                </p>
              </div>
              <button
                onClick={goNext}
                disabled={!completedPhases.writing}
                className="px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95 disabled:opacity-40"
                style={primaryButton}
              >
                Next phase
              </button>
            </div>
          </section>
        ) : null}

        {currentPhase.id === "listening" ? (
          <section className="space-y-6">
            <div className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
                <div className="flex items-center gap-3 mb-5">
                <Headphones className="text-sky-300" size={28} />
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-sky-200/80">Listening</p>
                  <h2 className="text-3xl font-bold mt-1">Text, audio, and questions</h2>
                </div>
              </div>

              <p className="text-zinc-400 max-w-3xl">
                Listen to the random text in English, then answer the questions.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
              <div className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
                <div className="flex flex-wrap gap-3 items-center justify-between mb-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-zinc-500 mb-2">Texto aleatorio</p>
                    <h3 className="text-3xl font-bold">{listeningLesson.title}</h3>
                  </div>
                  <button
                    onClick={() => speakListeningText(listeningLesson.text)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95"
                    style={primaryButton}
                  >
                    Play audio
                    <Send size={16} />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-3 mb-6">
                  <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
                    <p className="text-xs uppercase tracking-[0.24em] text-zinc-500 mb-1">Level</p>
                    <p className="text-lg font-semibold text-sky-200">{listeningLesson.level}</p>
                  </div>
                  <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
                    <p className="text-xs uppercase tracking-[0.24em] text-zinc-500 mb-1">Topic</p>
                    <p className="text-lg font-semibold text-zinc-100">{listeningLesson.topic}</p>
                  </div>
                  <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
                    <p className="text-xs uppercase tracking-[0.24em] text-zinc-500 mb-1">Questions</p>
                    <p className="text-lg font-semibold text-zinc-100">{listeningLesson.questions.length}</p>
                  </div>
                </div>

                <p className="text-zinc-300 leading-8 whitespace-pre-line">{listeningLesson.text}</p>
              </div>

              <div className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
                <div className="flex items-center gap-3 mb-4">
                  <Clock3 className="text-amber-300" size={22} />
                  <h3 className="text-2xl font-bold">Questions</h3>
                </div>

                <div className="grid gap-3">
                  {listeningLesson.questions.map((question) => (
                    <QuestionCard
                      key={question.id}
                      question={question}
                      selected={listeningAnswers[question.id] ?? ""}
                      checked={listeningChecked[question.id] ?? false}
                      onSelect={(value) => setListeningAnswers((current) => ({ ...current, [question.id]: value }))}
                      onCheck={() => setListeningChecked((current) => ({ ...current, [question.id]: true }))}
                      onRetry={() => {
                        setListeningAnswers((current) => ({ ...current, [question.id]: "" }));
                        setListeningChecked((current) => ({ ...current, [question.id]: false }));
                      }}
                    />
                  ))}
                </div>

                <div className="mt-6 rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-sm text-zinc-400">
                    Correct answers: <span className="text-sky-200 font-semibold">{listeningScore}</span> of {listeningLesson.questions.length}
                  </p>
                  <p className="text-sm text-zinc-500 mt-1">
                    {completedPhases.listening ? "You're ready to move on to grammar." : "Listen to the text and check every question."}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={cardStyle}>
              <div>
                <p className="text-sm text-zinc-400">
                  Audio played: <span className={listeningPlayed ? "text-green-400 font-semibold" : "text-sky-300 font-semibold"}>{listeningPlayed ? "yes" : "not yet"}</span>
                </p>
                <p className="text-sm text-zinc-500 mt-1">
                  The audio uses the browser speech synthesis, and then you can answer.
                </p>
              </div>
              <button
                onClick={goNext}
                disabled={!completedPhases.listening}
                className="px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95 disabled:opacity-40"
                style={primaryButton}
              >
                Next phase
              </button>
            </div>
          </section>
        ) : null}

        {currentPhase.id === "grammar" ? (
          <section className="space-y-6">
            <div className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
              <div className="flex items-center gap-3 mb-5">
                <Languages className="text-sky-300" size={28} />
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-sky-200/80">Grammar</p>
                  <h2 className="text-3xl font-bold mt-1">Verb drills and grammar</h2>
                </div>
              </div>

              <p className="text-zinc-400 max-w-3xl">
                Practice grammar rules, verb forms, and verb meanings. The set reshuffles every time you start a new routine.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {grammarDrills.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  selected={grammarAnswers[question.id] ?? ""}
                  checked={grammarChecked[question.id] ?? false}
                  onSelect={(value) => setGrammarAnswers((current) => ({ ...current, [question.id]: value }))}
                  onCheck={() => setGrammarChecked((current) => ({ ...current, [question.id]: true }))}
                  onRetry={() => {
                    setGrammarAnswers((current) => ({ ...current, [question.id]: "" }));
                    setGrammarChecked((current) => ({ ...current, [question.id]: false }));
                  }}
                />
              ))}
            </div>

            <div className="rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={cardStyle}>
              <div>
                <p className="text-sm text-zinc-400">
                  Correct answers: <span className="text-sky-200 font-semibold">{grammarScore}</span> of {grammarDrills.length}
                </p>
                <p className="text-sm text-zinc-500 mt-1">
                  {completedPhases.grammar ? "Great work, you're ready for speaking." : "Complete every exercise to continue."}
                </p>
              </div>
              <button
                onClick={goNext}
                disabled={!completedPhases.grammar}
                className="px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95 disabled:opacity-40"
                style={primaryButton}
              >
                Next phase
              </button>
            </div>
          </section>
        ) : null}

        {currentPhase.id === "speaking" ? (
          <section className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] items-stretch">
              <div className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
                <div className="flex items-center gap-3 mb-5">
                  <Mic className="text-sky-300" size={28} />
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-sky-200/80">Speaking</p>
                    <h2 className="text-3xl font-bold mt-1">{speakingPrompt.topic}</h2>
                  </div>
                </div>

                <p className="text-zinc-300 text-lg leading-8">{speakingPrompt.question}</p>
                <p className="text-zinc-500 mt-4">{speakingPrompt.whyItMatters}</p>

                <div className="flex flex-wrap gap-3 mt-6">
                  <button
                    onClick={changeSpeakingPrompt}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95"
                    style={secondaryButton}
                  >
                    <Shuffle size={16} />
                    Cambiar pregunta
                  </button>
                  <button onClick={startSpeaking} className="px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95" style={primaryButton}>
                    Start timer
                  </button>
                  <button
                    onClick={() => {
                      setSpeakingRunning(false);
                      setSpeakingDone(true);
                    }}
                    className="px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-95"
                    style={secondaryButton}
                  >
                    Finished speaking
                  </button>
                </div>

                <textarea
                  value={speakingNotes}
                  onChange={(event) => setSpeakingNotes(event.target.value)}
                  placeholder="Quick notes for your answer..."
                  className="w-full min-h-[180px] rounded-3xl mt-6 p-5 bg-white/5 border border-white/10 text-zinc-100 placeholder:text-zinc-500 outline-none resize-y"
                />
              </div>

              <SpeakingCountdown secondsLeft={secondsLeft} totalSeconds={speakingPrompt.seconds} />
            </div>

            <div className="overflow-hidden rounded-3xl" style={cardStyle}>
              <table className="w-full text-left">
                <thead style={{ background: "rgba(255,255,255,0.04)" }}>
                  <tr className="text-zinc-300 text-sm">
                    <th className="px-5 py-4">Topic</th>
                    <th className="px-5 py-4">Prompt</th>
                    <th className="px-5 py-4">Time</th>
                    <th className="px-5 py-4">Goal</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-white/8" style={{ background: "rgba(59,130,246,0.08)" }}>
                    <td className="px-5 py-4 font-semibold text-white">{speakingPrompt.topic}</td>
                    <td className="px-5 py-4 text-zinc-300">{speakingPrompt.question}</td>
                    <td className="px-5 py-4 text-zinc-300">
                      <span className="inline-flex items-center gap-2">
                        <Clock3 size={16} />
                        {speakingPrompt.seconds}s
                      </span>
                    </td>
                    <td className="px-5 py-4 text-zinc-400">{speakingPrompt.whyItMatters}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={cardStyle}>
              <div>
                <p className="text-sm text-zinc-400">
                  Status: <span className={speakingDone ? "text-green-400 font-semibold" : "text-sky-300 font-semibold"}>{speakingDone ? "completed" : "in progress"}</span>
                </p>
                <p className="text-sm text-zinc-500 mt-1">
                  You can restart the routine whenever you want, and the content will be reshuffled.
                </p>
              </div>
              <button onClick={resetRoutine} className="px-6 py-3 rounded-full font-semibold text-sm" style={primaryButton}>
                Restart routine
              </button>
            </div>
          </section>
        ) : null}

        {allDone ? (
          <section className="rounded-3xl p-8 sm:p-10 text-center" style={cardStyle}>
            <div className="flex justify-center mb-4">
              <Sparkles className="text-amber-300" size={52} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Routine completed</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              You have already gone through reading, writing, listening, grammar, and speaking. You can restart it to practice with a new random set.
            </p>
          </section>
        ) : null}
      </div>
    </div>
  );
}
