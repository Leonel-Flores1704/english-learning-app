"use client";

import type React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform, animate } from "framer-motion";
import { BookMarked, MessageSquare, SpellCheck, BookOpen } from "lucide-react";
import { useInViewOnce } from "@/lib/useInViewOnce";
import { easeOutCubic } from "@/lib/easing";

type Stat = {
  key: string;
  label: string;
  value: number;
  icon: React.ReactNode;
  tint: string;
};

function AnimatedNumber({ value }: { value: number }) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);

  useEffect(() => rounded.on("change", (v) => setDisplay(v)), [rounded]);

  useEffect(() => {
    const controls = animate(mv, value, {
      type: "spring",
      stiffness: 120,
      damping: 18,
      mass: 0.6,
    });
    return () => controls.stop();
  }, [mv, value]);

  return <span>{display.toLocaleString("es-MX")}</span>;
}

export function StatsCounters({ grammarTopics }: { grammarTopics: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInViewOnce(ref, { threshold: 0.25, rootMargin: "0px 0px -15% 0px" });

  const [counts, setCounts] = useState<{ verbs: number; vocab: number; phrasal: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;

    (async () => {
      try {
        setError(null);
        const [verbsRes, vocabRes, phrasalRes] = await Promise.all([
          fetch("/api/verbs"),
          fetch("/api/vocabulary"),
          fetch("/api/phrasal-verbs"),
        ]);

        const verbsJson = verbsRes.ok ? ((await verbsRes.json()) as { items: unknown[] }) : null;
        const vocabJson = vocabRes.ok ? ((await vocabRes.json()) as { items: unknown[] }) : null;
        const phrasalJson = phrasalRes.ok ? ((await phrasalRes.json()) as { items: unknown[] }) : null;

        const verbs = Array.isArray(verbsJson?.items) ? verbsJson!.items.length : 0;
        const vocab = Array.isArray(vocabJson?.items) ? vocabJson!.items.length : 0;
        const phrasal = Array.isArray(phrasalJson?.items) ? phrasalJson!.items.length : 0;

        if (!cancelled) setCounts({ verbs, vocab, phrasal });
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "No se pudieron cargar las estadísticas.");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [inView]);

  const stats: Stat[] = useMemo(() => {
    const verbs = counts?.verbs ?? 0;
    const vocab = counts?.vocab ?? 0;
    const phrasal = counts?.phrasal ?? 0;
    return [
      { key: "grammar", label: "Temas de gramática", value: grammarTopics, icon: <BookOpen size={18} />, tint: "rgba(59,130,246,0.22)" },
      { key: "vocab", label: "Palabras", value: vocab, icon: <BookMarked size={18} />, tint: "rgba(96,165,250,0.18)" },
      { key: "verbs", label: "Verbos", value: verbs, icon: <SpellCheck size={18} />, tint: "rgba(34,197,94,0.18)" },
      { key: "phrasal", label: "Phrasal verbs", value: phrasal, icon: <MessageSquare size={18} />, tint: "rgba(168,85,247,0.18)" },
    ];
  }, [counts, grammarTopics]);

  return (
    <div ref={ref}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div
          className="rounded-3xl p-6 sm:p-8"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(59,130,246,0.14)" }}
        >
          <div className="flex items-end justify-between gap-6 flex-wrap mb-6">
            <div>
              <p className="text-blue-400 text-xs font-medium tracking-widest uppercase mb-2">Estadísticas</p>
              <h2 className="text-2xl sm:text-3xl font-bold">Tu progreso, medible</h2>
              <p className="text-zinc-400 text-sm mt-2 max-w-2xl">
                Contadores animados (no lineales) que se activan al hacer scroll.
              </p>
            </div>
            <AnimatePresence>
              {error ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: easeOutCubic } }}
                  exit={{ opacity: 0, y: 8, transition: { duration: 0.18, ease: easeOutCubic } }}
                  className="text-sm rounded-xl px-4 py-3"
                  style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)" }}
                >
                  <span className="text-red-300 font-semibold">Error:</span> <span className="text-zinc-200">{error}</span>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <motion.div
            initial={false}
            animate={inView ? "show" : false}
            variants={{
              show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
            }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4"
          >
            {stats.map((s) => {
              const cardBody = (
                <>
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="rounded-xl p-2"
                      style={{ background: s.tint, border: "1px solid rgba(255,255,255,0.06)" }}
                    >
                      <div className="text-blue-200">{s.icon}</div>
                    </div>
                    <div className="text-zinc-400 text-xs">{s.label}</div>
                  </div>
                  <div className="text-3xl font-bold text-white leading-tight">
                  {inView ? <AnimatedNumber value={s.value} /> : 0}
                  </div>
                </>
              );

              const cardStyle = { background: "rgba(15,23,42,0.55)", border: "1px solid rgba(59,130,246,0.12)" } as const;

              if (!inView) {
                return (
                  <div key={s.key} className="rounded-2xl p-3 sm:p-5" style={cardStyle}>
                    {cardBody}
                  </div>
                );
              }

              return (
                <motion.div
                  key={s.key}
                  variants={{
                    hidden: { opacity: 0, y: 14, scale: 0.98 },
                    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: easeOutCubic } },
                  }}
                  initial="hidden"
                  animate="show"
                  className="rounded-2xl p-3 sm:p-5"
                  style={cardStyle}
                >
                  {cardBody}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
