"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, X as CloseIcon, RefreshCcw, Shuffle } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";
import { shuffleArray } from "@/lib/shuffle";

export type PracticeItem = {
  id: string;
  prompt: string; // English
  answer: string; // Spanish meaning
};

type Mode = "match" | "choice";

type PracticeModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  items: PracticeItem[];
  promptLabel?: string;
  answerLabel?: string;
  matchSize?: number; // number of pairs per round
};

function uniqueBy<T>(items: readonly T[], key: (t: T) => string): T[] {
  const seen = new Set<string>();
  const next: T[] = [];
  for (const it of items) {
    const k = key(it);
    if (seen.has(k)) continue;
    seen.add(k);
    next.push(it);
  }
  return next;
}

function normalize(text: string) {
  return text.trim().replace(/\s+/g, " ");
}

export function PracticeModal({
  open,
  onClose,
  title,
  items,
  promptLabel = "Palabra",
  answerLabel = "Significado",
  matchSize = 5,
}: PracticeModalProps) {
  const pool = useMemo(() => {
    const normalized = items
      .map((it) => ({ ...it, prompt: normalize(it.prompt), answer: normalize(it.answer) }))
      .filter((it) => it.prompt.length > 0 && it.answer.length > 0);
    // Avoid repeating prompts in a session; keep first occurrence.
    return uniqueBy(normalized, (it) => it.prompt.toLowerCase());
  }, [items]);

  const pickNextMode = (remain: number) => {
    const canMatch = remain >= Math.max(2, matchSize);
    if (!canMatch) return "choice" as const;
    return Math.random() < 0.5 ? ("match" as const) : ("choice" as const);
  };

  const [queue, setQueue] = useState<PracticeItem[]>(() => shuffleArray(pool));
  const [cursor, setCursor] = useState(0);
  const [mode, setMode] = useState<Mode>(() => pickNextMode(pool.length));

  // Match state
  const [matchLeftSelected, setMatchLeftSelected] = useState<string | null>(null);
  const [matchRightSelected, setMatchRightSelected] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(() => new Set());
  const [matchShake, setMatchShake] = useState(false);

  const [correctPair, setCorrectPair] = useState<string | null>(null);
  const pairTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(pairTimer.current), [open]);

  // Choice state
  const [choiceSelected, setChoiceSelected] = useState<string | null>(null);
  const [choiceCorrect, setChoiceCorrect] = useState<boolean | null>(null);

  const remaining = Math.max(0, queue.length - cursor);
  const done = open && queue.length > 0 && remaining === 0;

  const resetRoundState = () => {
    window.clearTimeout(pairTimer.current);
    setCorrectPair(null);
    setMatchLeftSelected(null);
    setMatchRightSelected(null);
    setMatchedIds(new Set());
    setMatchShake(false);
    setChoiceSelected(null);
    setChoiceCorrect(null);
  };

  const start = () => {
    const nextQueue = shuffleArray(pool);
    setQueue(nextQueue);
    setCursor(0);
    setMode(pickNextMode(nextQueue.length));
    resetRoundState();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  const roundItems = useMemo(() => {
    if (mode !== "match") return [];
    const slice = queue.slice(cursor, cursor + matchSize);
    // Ensure distinct answers for a round.
    return uniqueBy(slice, (it) => it.answer.toLowerCase());
  }, [cursor, matchSize, mode, queue]);

  const rightOptions = useMemo(() => {
    if (mode !== "match") return [];
    return shuffleArray(roundItems.map((it) => ({ id: it.id, text: it.answer })));
  }, [mode, roundItems]);

  const question = mode === "choice" ? queue[cursor] ?? null : null;

  const choiceOptions = useMemo(() => {
    if (mode !== "choice" || !question) return [];
    const candidates = shuffleArray(
      uniqueBy(
        queue.filter((it, idx) => idx !== cursor),
        (it) => it.answer.toLowerCase()
      )
    );

    const options: Array<{ id: string; text: string }> = [{ id: question.id, text: question.answer }];
    for (const cand of candidates) {
      if (options.length >= 4) break;
      if (options.some((o) => o.text.toLowerCase() === cand.answer.toLowerCase())) continue;
      options.push({ id: cand.id, text: cand.answer });
    }

    return shuffleArray(options);
  }, [cursor, mode, question, queue]);

  const advance = (consume: number) => {
    const nextCursor = Math.min(queue.length, cursor + consume);
    const nextRemain = Math.max(0, queue.length - nextCursor);
    setCursor(nextCursor);
    setMode(pickNextMode(nextRemain));
    resetRoundState();
  };

  const onPickLeft = (id: string) => {
    if (correctPair || matchedIds.has(id)) return;
    setMatchLeftSelected(id);
    setMatchRightSelected(null);
    setMatchShake(false);
  };

  const onPickRight = (id: string) => {
    if (!matchLeftSelected) return;
    if (correctPair || matchedIds.has(id)) return;
    setMatchRightSelected(id);

    if (id === matchLeftSelected) {
      setCorrectPair(id);
      setMatchShake(false);
      pairTimer.current = window.setTimeout(() => {
        if (matchedIds.size + 1 === roundItems.length) {
          advance(roundItems.length);
        } else {
          setMatchedIds((prev) => new Set([...prev, id]));
          setCorrectPair(null);
          setMatchLeftSelected(null);
          setMatchRightSelected(null);
        }
      }, 420);
      return;
    }

    setMatchShake(true);
    window.setTimeout(() => {
      setMatchLeftSelected(null);
      setMatchRightSelected(null);
      setMatchShake(false);
    }, 260);
  };

  const onPickChoice = (optText: string) => {
    if (!question) return;
    if (choiceCorrect === true) return;

    setChoiceSelected(optText);
    const ok = optText === question.answer;
    setChoiceCorrect(ok);
    if (ok) window.setTimeout(() => advance(1), 260);
  };

  const pairsLeft = roundItems.length - matchedIds.size;
  const headerSubtitle = queue.length === 0
    ? "No hay elementos para practicar."
    : done
      ? "¡Práctica completada!"
      : mode === "match"
        ? `Relacionar · ${pairsLeft} ${pairsLeft === 1 ? "par pendiente" : "pares pendientes"}`
        : "Opción múltiple";

  const progressText = queue.length === 0
    ? ""
    : done
      ? `${queue.length} / ${queue.length}`
      : `${Math.min(queue.length, cursor + (mode === "match" ? matchedIds.size : 0))} / ${queue.length}`;

  return (
    <Modal open={open} onClose={onClose} className="max-w-2xl" overlayClassName="bg-[#020818]/97">
      <div
        className="relative rounded-[32px] p-5 sm:p-7 border glow-ring max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto overflow-x-hidden"
        style={{
          background:
            "linear-gradient(145deg, rgba(15,23,42,0.78) 0%, rgba(13,27,62,0.94) 60%, rgba(2,8,24,0.94) 100%)",
          borderColor: "rgba(59,130,246,0.22)",
        }}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-400 hover:text-white" aria-label="Cerrar">
          <CloseIcon size={20} />
        </button>

        <div className="flex flex-wrap items-start justify-between gap-2 pr-8 sm:gap-4">
          <div className="min-w-0">
            <h2 className="text-xl sm:text-3xl font-bold break-words">{title}</h2>
            <p className="text-sm text-zinc-400 mt-2">{headerSubtitle}</p>
          </div>
          {progressText ? (
            <div
              className="shrink-0 text-xs px-3 py-1.5 rounded-full font-semibold"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", color: "#cbd5e1" }}
            >
              {progressText}
            </div>
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            onClick={start}
            className="px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-all hover:opacity-90"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(147,197,253,0.25)" }}
          >
            <Shuffle size={16} /> Reiniciar
          </button>
          <button
            onClick={() => {
              resetRoundState();
              setMode((m) => (m === "match" ? "choice" : "match"));
            }}
            disabled={queue.length === 0 || done}
            className="px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-all hover:opacity-90 disabled:opacity-40"
            style={{ background: "rgba(59,130,246,0.14)", border: "1px solid rgba(59,130,246,0.24)" }}
          >
            <RefreshCcw size={16} /> Cambiar modo
          </button>
        </div>

        {queue.length === 0 ? (
          <div className="mt-6 rounded-2xl p-5 text-zinc-300" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
            Agrega elementos primero para poder practicar.
          </div>
        ) : done ? (
          <div className="mt-6 rounded-2xl p-6 text-center" style={{ background: "rgba(34,197,94,0.10)", border: "1px solid rgba(34,197,94,0.18)" }}>
            <p className="text-lg font-bold text-emerald-200 mb-1">¡Excelente!</p>
            <p className="text-sm text-zinc-200/90">Terminaste esta ronda sin repetir elementos.</p>
          </div>
        ) : mode === "match" ? (
          <div className="mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-zinc-400 mb-2">{promptLabel}</p>
                <div className="space-y-3">
                  {roundItems.filter((it) => !matchedIds.has(it.id)).map((it) => {
                    const correct = correctPair === it.id;
                    const isSelected = matchLeftSelected === it.id;
                    return (
                      <button
                        key={it.id}
                        onClick={() => onPickLeft(it.id)}
                        className={cn(
                          "w-full min-w-0 whitespace-normal [overflow-wrap:anywhere] text-left rounded-2xl px-4 py-3 font-semibold transition-all",
                          correct ? "ring-2 ring-emerald-400 text-emerald-100 motion-safe:scale-[0.98]" : isSelected && "ring-2 ring-sky-300/70"
                        )}
                        style={{
                          background: correct ? "rgba(16,185,129,0.24)" : "rgba(15,23,42,0.55)",
                          border: "1px solid rgba(59,130,246,0.12)",
                        }}
                      >
                        {correct && <Check aria-label="Correcto" size={17} className="mr-2 inline-block text-emerald-300" />}
                        {it.prompt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs text-zinc-400 mb-2">{answerLabel}</p>
                <div className={cn("space-y-3", matchShake && "animate-[shake_260ms_ease-in-out]")}>
                  {rightOptions.filter((opt) => !matchedIds.has(opt.id)).map((opt) => {
                    const correct = correctPair === opt.id;
                    const isSelected = matchRightSelected === opt.id;
                    return (
                      <button
                        key={`${opt.id}-${correct && <Check aria-label="Correcto" size={17} className="mr-2 inline-block text-emerald-300" />}
                        {opt.text}`}
                        onClick={() => onPickRight(opt.id)}
                        className={cn(
                          "w-full min-w-0 whitespace-normal [overflow-wrap:anywhere] text-left rounded-2xl px-4 py-3 font-semibold transition-all",
                          correct ? "ring-2 ring-emerald-400 text-emerald-100 motion-safe:scale-[0.98]" : isSelected && "ring-2 ring-sky-300/70"
                        )}
                        style={{
                          background: correct ? "rgba(16,185,129,0.24)" : "rgba(15,23,42,0.55)",
                          border: "1px solid rgba(59,130,246,0.12)",
                        }}
                      >
                        {correct && <Check aria-label="Correcto" size={17} className="mr-2 inline-block text-emerald-300" />}
                        {opt.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-500 mt-4">
              Tip: selecciona una palabra y luego su significado.
            </p>
          </div>
        ) : (
          <div className="mt-6">
            <div
              className="rounded-[28px] p-6 border glow-ring"
              style={{ background: "rgba(15,23,42,0.55)", borderColor: "rgba(59,130,246,0.18)" }}
            >
              <p className="text-sm text-zinc-400 mb-2">Meaning of</p>
              <h3 className="text-3xl font-extrabold tracking-tight leading-tight">{question?.prompt}</h3>
            </div>

            {choiceOptions.length < 4 ? (
              <div className="mt-5 rounded-xl px-4 py-3 text-sm" style={{ background: "rgba(234,179,8,0.12)", border: "1px solid rgba(234,179,8,0.22)" }}>
                <span className="font-semibold text-amber-200">No hay suficientes significados distintos</span>{" "}
                <span className="text-zinc-200">para opción múltiple. Agrega más elementos o cambia de modo.</span>
              </div>
            ) : null}

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {choiceOptions.map((opt) => {
                const selected = choiceSelected === opt.text;
                const isCorrect = choiceCorrect === true && selected;
                const isWrong = choiceCorrect === false && selected;
                const disabled = choiceOptions.length < 4;
                return (
                  <button
                    key={`${opt.id}-${opt.text}`}
                    onClick={() => onPickChoice(opt.text)}
                    disabled={disabled}
                    className={cn(
                      "rounded-2xl px-4 py-3 font-semibold transition-all disabled:opacity-50",
                      selected && "ring-2 ring-sky-300/70"
                    )}
                    style={{
                      background: isCorrect
                        ? "rgba(34,197,94,0.18)"
                        : isWrong
                          ? "rgba(239,68,68,0.14)"
                          : "rgba(255,255,255,0.04)",
                      border: isCorrect
                        ? "1px solid rgba(34,197,94,0.28)"
                        : isWrong
                          ? "1px solid rgba(239,68,68,0.26)"
                          : "1px solid rgba(147,197,253,0.18)",
                    }}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>

            {choiceCorrect === false ? (
              <div className="mt-4 rounded-xl px-4 py-3 text-sm" style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)" }}>
                <span className="font-semibold text-red-300">Incorrecto.</span>{" "}
                <span className="text-zinc-200">Intenta de nuevo.</span>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </Modal>
  );
}
