"use client";

import { useMemo } from "react";
import { CheckCircle2, Circle, Shuffle, Sparkles, SquarePen } from "lucide-react";

import { countWords, getVocabularyMatches } from "@/lib/routine/vocabulary";

type VocabularyChallengeProps = {
  debateTopic: string;
  targetVocabulary: string[];
  vocabularyGuide?: { term: string; meaning: string }[];
  value: string;
  onChange: (value: string) => void;
  minimumWords: number;
  title?: string;
  focus?: string;
  onChangePrompt?: () => void;
};

const cardStyle = {
  background: "linear-gradient(145deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.94) 100%)",
  border: "1px solid rgba(59,130,246,0.18)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.24)",
};

const secondaryButton = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.10)",
};

export function VocabularyChallenge({
  debateTopic,
  targetVocabulary,
  vocabularyGuide,
  value,
  onChange,
  minimumWords,
  title = "Vocabulary Challenge",
  focus,
  onChangePrompt,
}: VocabularyChallengeProps) {
  const vocabularyMatches = useMemo(() => getVocabularyMatches(value, targetVocabulary), [targetVocabulary, value]);
  const wordTotal = useMemo(() => countWords(value), [value]);
  const matchedCount = vocabularyMatches.filter((item) => item.matched).length;
  const requiredMatches = Math.min(2, targetVocabulary.length);
  const completionRatio = targetVocabulary.length ? (matchedCount / targetVocabulary.length) * 100 : 0;
  const vocabularyDetails = vocabularyGuide?.length
    ? vocabularyGuide
    : targetVocabulary.map((term) => ({ term, meaning: "Significado no disponible." }));

  return (
    <section className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] items-stretch">
      <div className="rounded-3xl p-8 sm:p-10" style={cardStyle}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <SquarePen className="text-sky-300" size={26} />
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-sky-200/80">Writing</p>
              <h2 className="text-3xl font-bold mt-1">{title}</h2>
            </div>
          </div>

          {onChangePrompt ? (
            <button
              type="button"
              onClick={onChangePrompt}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all hover:opacity-95"
              style={secondaryButton}
            >
              <Shuffle size={16} />
              Cambiar pregunta
            </button>
          ) : null}
        </div>

        <p className="text-zinc-300 text-lg leading-8">{debateTopic}</p>
        {focus ? <p className="text-zinc-500 mt-3">{focus}</p> : null}

        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Write your essay here..."
          className="w-full min-h-[280px] rounded-3xl mt-6 p-5 bg-white/5 border border-white/10 text-zinc-100 placeholder:text-zinc-500 outline-none resize-y"
        />

        <div className="flex flex-wrap items-center gap-3 mt-5">
          <span className="px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(59,130,246,0.14)", color: "#bfdbfe" }}>
            {wordTotal} words
          </span>
          <span className="px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(255,255,255,0.05)", color: "#e2e8f0" }}>
            Minimum: {minimumWords}
          </span>
          <span className="px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(34,197,94,0.12)", color: "#86efac" }}>
            Detected: {matchedCount}/{targetVocabulary.length}
          </span>
        </div>
      </div>

      <div className="rounded-3xl p-8 sm:p-10 flex flex-col gap-6" style={cardStyle}>
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-amber-300" size={22} />
            <h3 className="text-2xl font-bold">Live Checklist</h3>
          </div>

          <div className="w-full rounded-full h-3 mb-5" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div
              className="h-3 rounded-full transition-all"
              style={{
                width: `${completionRatio}%`,
                background: "linear-gradient(90deg, #22c55e, #16a34a)",
              }}
            />
          </div>

          <p className="text-sm text-zinc-500">
            Use at least <span className="text-zinc-300 font-medium">{requiredMatches}</span> suggestions to unlock the
            next phase.
          </p>
        </div>

        <ul className="space-y-3">
          {vocabularyMatches.map((item) => {
            const detail = vocabularyDetails.find((entry) => entry.term === item.term);

            return (
              <li
                key={item.term}
                className="flex items-start gap-3 rounded-2xl px-4 py-3"
                style={{
                  background: item.matched ? "rgba(34,197,94,0.10)" : "rgba(255,255,255,0.04)",
                  border: item.matched ? "1px solid rgba(34,197,94,0.30)" : "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {item.matched ? (
                  <CheckCircle2 className="shrink-0 text-green-400" size={18} />
                ) : (
                  <Circle className="shrink-0 text-zinc-500" size={18} />
                )}
                <div className="min-w-0">
                  <p className="text-white font-semibold leading-6">{item.term}</p>
                  <p className="text-sm leading-6 text-zinc-500">{detail?.meaning ?? "Significado no disponible."}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.04)" }}>
          <p className="text-sm uppercase tracking-[0.24em] text-zinc-500 mb-2">Status</p>
          <p className="text-zinc-200 leading-7">
            {wordTotal >= minimumWords
              ? matchedCount >= requiredMatches
                ? "Perfect, you have completed the challenge and can move on."
                : "You have reached the minimum word count. You still need a few suggestions to advance."
              : "Keep writing until you reach the minimum word count."}
          </p>
        </div>
      </div>
    </section>
  );
}
