"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  MessageSquare,
  FileText,
  ClipboardList,
  GraduationCap,
  BookMarked,
  ScrollText,
  SpellCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { StatsCounters } from "@/components/home/StatsCounters";
import { GRAMMAR_TOPICS } from "@/lib/grammar/topics";
import { easeOutCubic } from "@/lib/easing";
import { InView } from "@/components/motion/InView";
import { cn } from "@/lib/utils";
import { clearGlowVars, setGlowVars } from "@/lib/glow";

export default function Home() {
  const pathname = usePathname();
  return (
    <div>
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: easeOutCubic } }}
        className="flex flex-col items-center justify-center text-center py-24 px-4"
      >
        <p className="text-blue-400 text-sm font-medium tracking-widest uppercase mb-4">
          Plataforma de Inglés
        </p>
        <h1 className="text-5xl font-bold mb-4 max-w-2xl leading-tight">
          Aprende Inglés de Forma <span className="text-blue-400">Completa</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-xl">
          Una plataforma integral para aprender inglés desde el nivel A1 hasta C2. Gramática,
          vocabulario, verbos, phrasal verbs, ejercicios y mucho más.
        </p>
        <div className="flex flex-wrap gap-4 mt-8">
          <Link
            href="/routine"
            className="text-white px-6 py-3 rounded-full font-medium transition-all hover:opacity-90 hover:scale-[1.04] active:scale-[0.96] inline-block"
            style={{ background: "linear-gradient(90deg, #2563eb, #3b82f6)" }}
          >
            Empezar rutina
          </Link>
          <Link
            href="/level-test"
            className="text-blue-400 px-6 py-3 rounded-full font-medium transition-all hover:bg-blue-400/10 hover:scale-[1.04] active:scale-[0.96] inline-block"
            style={{ border: "1px solid rgba(59,130,246,0.4)" }}
          >
            Hacer Test de Nivel
          </Link>
        </div>
      </motion.section>

      {/* Counters */}
      <section className="pb-14">
        <StatsCounters grammarTopics={GRAMMAR_TOPICS.length} />
      </section>

      {/* Cards */}
      <motion.section layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-6 sm:px-12 pb-16 max-w-6xl mx-auto w-full">
        {[
          {
            href: "/grammar",
            icon: <BookOpen className="text-blue-400" size={22} />,
            title: "Gramática Completa",
            desc: "Todos los temas gramaticales desde A1 hasta C2",
          },
          {
            href: "/vocabulary",
            icon: <BookMarked className="text-blue-300" size={22} />,
            title: "Vocabulario Personalizable",
            desc: "Añade y gestiona tu propio vocabulario",
          },
          {
            href: "/phrasal-verbs",
            icon: <MessageSquare className="text-blue-400" size={22} />,
            title: "Phrasal Verbs",
            desc: "Aprende los phrasal verbs más comunes",
          },
          {
            href: "/verbs",
            icon: <SpellCheck className="text-blue-400" size={22} />,
            title: "Verbos",
            desc: "Present, past, past participle y significado",
          },
          {
            href: "/exercises",
            icon: <FileText className="text-blue-300" size={22} />,
            title: "Ejercicios Prácticos",
            desc: "Completa frases y encuentra errores",
          },
          {
            href: "/quizzes",
            icon: <ClipboardList className="text-blue-400" size={22} />,
            title: "Quizzes",
            desc: "Pon a prueba tus conocimientos",
          },
          {
            href: "/level-test",
            icon: <GraduationCap className="text-blue-300" size={22} />,
            title: "Test de Nivel",
            desc: "Descubre tu nivel de inglés",
          },
          {
            href: "/requirements",
            icon: <ScrollText className="text-blue-400" size={22} />,
            title: "Requerimientos",
            desc: "Base de funcionalidades, contenido y gramática (A1–C2)",
          },
        ].map((card) => {
          const selected = pathname === card.href;
          return (
            <InView key={card.href} motionProps={{ layout: true }}>
            <Link
              href={card.href}
              className={cn("rounded-2xl p-6 block card-interactive", selected && "card-selected")}
              onMouseMove={setGlowVars}
              onMouseLeave={clearGlowVars}
              style={{
                background:
                  "linear-gradient(145deg, rgba(30,58,120,0.4) 0%, rgba(15,23,42,0.6) 100%)",
                border: "1px solid rgba(59,130,246,0.2)",
              }}
            >
              <div
                className="rounded-xl p-2.5 w-fit mb-4"
                style={{
                  background: "rgba(59,130,246,0.15)",
                  border: "1px solid rgba(59,130,246,0.2)",
                }}
              >
                {card.icon}
              </div>
              <h2 className="font-semibold text-lg mb-2">{card.title}</h2>
              <p className="text-zinc-400 text-sm leading-relaxed">{card.desc}</p>
            </Link>
            </InView>
        )})}
      </motion.section>

      {/* CTA */}
      <section
        className="flex flex-col items-center text-center py-16 px-4"
        style={{ borderTop: "1px solid rgba(59,130,246,0.15)" }}
      >
        <h2 className="text-3xl font-bold mb-3">¿Listo para comenzar?</h2>
        <p className="text-zinc-400 mb-8">Explora nuestro contenido y mejora tu inglés hoy mismo.</p>
        <div className="flex gap-4">
          <Link
            href="/level-test"
            className="text-white px-6 py-2.5 rounded-full font-medium transition-all hover:opacity-90 hover:scale-[1.04] active:scale-[0.96] inline-block"
            style={{ background: "linear-gradient(90deg, #2563eb, #3b82f6)" }}
          >
            Hacer Test de Nivel
          </Link>
          <Link
            href="/grammar"
            className="text-blue-400 px-6 py-2.5 rounded-full font-medium transition-all hover:bg-blue-400/10 hover:scale-[1.04] active:scale-[0.96] inline-block"
            style={{ border: "1px solid rgba(59,130,246,0.4)" }}
          >
            Explorar Gramática
          </Link>
        </div>
      </section>
    </div>
  );
}
