"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { clearGlowVars, setGlowVars } from "@/lib/glow";
import { AnimatePresence, motion } from "framer-motion";
import { easeOutCubic } from "@/lib/easing";
import { GRAMMAR_TOPICS, LEVEL_COLORS, type GrammarCategory, type Level } from "@/lib/grammar/topics";
import { cn } from "@/lib/utils";
import styles from "./topics.module.css";
import { useRowEntrance } from "@/components/motion/useRowEntrance";

const categoryColors: Record<GrammarCategory, string> = {
  "Conectores": "#5eead4",
  "Tiempos Verbales": "#93c5fd",
  "Estructuras Centrales": "#c4b5fd",
  "Avanzado (C1-C2)": "#f0abfc",
};

export default function GrammarPage() {
  const observeCard = useRowEntrance();
  const [filterLevel, setFilterLevel] = useState<Level | "Todos">("Todos");
  const [filterCategory, setFilterCategory] = useState<GrammarCategory | "Todas">("Todas");

  const levels: (Level | "Todos")[] = ["Todos", "A1", "A2", "B1", "B2", "C1", "C2"];
  const categories: (GrammarCategory | "Todas")[] = [
    "Todas",
    "Conectores",
    "Tiempos Verbales",
    "Estructuras Centrales",
    "Avanzado (C1-C2)",
  ];

  const filtered = useMemo(() => {
    return GRAMMAR_TOPICS.filter((topic) => {
      const byLevel = filterLevel === "Todos" || topic.level === filterLevel;
      const byCategory = filterCategory === "Todas" || topic.category === filterCategory;
      return byLevel && byCategory;
    });
  }, [filterLevel, filterCategory]);

  const cardStyle = {
    background:
      "linear-gradient(145deg, rgba(30,58,120,0.4) 0%, rgba(15,23,42,0.6) 100%)",
    border: "1px solid rgba(59,130,246,0.2)",
  };

  const filterBtn = (active: boolean, color: string) => ({
    background: color + (active ? "25" : "09"),
    color,
    border: `1px solid ${color}${active ? "55" : "24"}`,
    fontWeight: active ? 600 : 400,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-10 py-12">
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOutCubic } }}
        className="mb-8"
      >
          <p className="text-blue-400 text-sm font-medium tracking-widest uppercase mb-3">
            Gramática A1–C2
          </p>
          <h1 className="text-4xl font-bold mb-3">Gramática Inglesa</h1>
          <p className="text-zinc-400 max-w-2xl">
            Temas organizados por nivel (A1–C2) y categoría. Por ahora es una base inicial (sin IA).
          </p>
      </motion.header>

        {/* Filters */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOutCubic, delay: 0.05 } }}
          className="rounded-2xl p-6 mb-8"
          style={cardStyle}
        >
          <div className="mb-5">
            <p className="text-sm text-zinc-400 mb-2">Nivel</p>
            <div className="flex flex-wrap gap-2">
              {levels.map((lvl) => (
                <motion.button
                  key={lvl}
                  onClick={() => setFilterLevel(lvl)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-4 py-2 rounded-full text-sm transition-all hover:opacity-90"
                  aria-pressed={filterLevel === lvl}
                  style={filterBtn(filterLevel === lvl, lvl === "Todos" ? "#cbd5e1" : LEVEL_COLORS[lvl])}
                >
                  {lvl}
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-zinc-400 mb-2">Categoría</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-4 py-2 rounded-full text-sm transition-all hover:opacity-90"
                  aria-pressed={filterCategory === cat}
                  style={filterBtn(filterCategory === cat, cat === "Todas" ? "#cbd5e1" : categoryColors[cat])}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Topics */}
        <div className="text-zinc-400 text-sm mb-4">Mostrando {filtered.length} temas</div>

        <motion.section layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pb-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((topic) => (
              <motion.article key={topic.id} layout ref={observeCard} className={styles.topic}>
                <Link href={`/grammar/${topic.id}`} className={styles.card}
                  onMouseMove={setGlowVars} onMouseLeave={clearGlowVars}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="text-lg font-semibold">{topic.title}</h2>
                <span
                  className="text-xs px-3 py-1 rounded-full font-medium shrink-0"
                  style={{
                    background: `${LEVEL_COLORS[topic.level]}25`,
                    color: LEVEL_COLORS[topic.level],
                    border: `1px solid ${LEVEL_COLORS[topic.level]}55`,
                  }}
                >
                  {topic.level}
                </span>
              </div>

              <div className="text-xs mb-3" style={{ color: categoryColors[topic.category] }}>{topic.category}</div>

              <p className="text-sm text-zinc-300 leading-relaxed mb-4">{topic.summary}</p>

              {topic.examples?.length ? (
                <div className={styles.example}>
                  <p className="text-xs text-zinc-400 mb-1">Ejemplo:</p>
                  <p className="text-sm italic text-zinc-300">{topic.examples[0]}</p>
                </div>
              ) : null}
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.section>
    </div>
  );
}
