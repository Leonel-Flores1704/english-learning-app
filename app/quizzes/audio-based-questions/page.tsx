"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { avoidSameOrder, shuffleArray } from "../shuffle";
import passages from "./passages.json";

const questions = passages.flatMap((passage) => passage.questions);
const storageKey = "english-app:quizzes:audio-option-orders";
const action = "rounded-full bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-500";
type Orders = Record<number, string[]>;

function startSession(previous: Orders) {
  let last = previous;
  try {
    last = JSON.parse(localStorage.getItem(storageKey) ?? "null") ?? previous;
  } catch {
    // The current tab still remembers its last attempt.
  }
  const orders: Orders = {};
  for (const question of questions) {
    orders[question.id] = avoidSameOrder(shuffleArray(question.options), last[question.id], (option) => option);
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify(orders));
  } catch {
    // Practice also works when browser storage is unavailable.
  }
  return orders;
}

export default function AudioBasedQuestionsPage() {
  const [group, setGroup] = useState(0);
  const [index, setIndex] = useState<number | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [orders, setOrders] = useState<Orders>({});
  const passage = passages[group];
  const question = index === null ? null : passage?.questions[index];

  function begin() {
    if (group === 0) setOrders(startSession(orders));
    setIndex(0);
  }

  function next() {
    if (index === null) return;
    setSelected(null);
    if (index + 1 < passage.questions.length) {
      setIndex(index + 1);
    } else {
      setIndex(null);
      setGroup(group + 1);
    }
  }

  return (
    <main className="mx-auto max-w-3xl space-y-5 px-4 py-8 sm:px-8">
      <Link href="/quizzes" className="text-sm text-blue-300 hover:underline">Volver a Quizzes</Link>
      <h1 className="text-3xl font-bold">Audio Questions</h1>
      <section className="space-y-4 rounded-2xl border border-blue-400/20 bg-blue-950/30 p-5 sm:p-7">
        {!passage ? (
          <>
            <h2 className="text-xl font-semibold">Resultado</h2>
            <p>Respuestas correctas: {score} de {questions.length}</p>
            <button className={action} onClick={() => { setScore(0); setGroup(0); }}>Reintentar quiz</button>
          </>
        ) : question === null ? (
          <>
            <p className="text-sm text-blue-300">Audio {group + 1} de {passages.length} · {passage.time}</p>
            <h2 className="text-xl font-semibold">{passage.title}</h2>
            <p className="leading-relaxed text-slate-200">{passage.context}</p>
            <Image src={passage.image} alt={passage.title} width={600} height={400} className="mx-auto h-auto w-full max-w-md rounded-xl" />
            <audio key={passage.audio} controls preload="metadata" aria-label={passage.title} src={passage.audio} className="w-full" />
            <button className={action} onClick={begin}>Ver preguntas</button>
          </>
        ) : (
          <>
            <p className="text-sm text-blue-300">{passage.title} · Pregunta {question.id} de {questions.length}</p>
            <h2 className="text-xl font-semibold">{question.text}</h2>
            <div className="grid gap-2">
              {orders[question.id].map((option) => {
                let color = "border-white/10 bg-white/5 enabled:hover:bg-white/10";
                if (selected !== null && option === question.correct) color = "border-green-400/50 bg-green-500/20";
                else if (option === selected) color = "border-red-400/50 bg-red-500/20";
                return (
                  <button key={option} disabled={selected !== null} className={`rounded-xl border px-4 py-3 text-left ${color}`}
                    onClick={() => { setSelected(option); if (option === question.correct) setScore(score + 1); }}>
                    {option}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <>
                <div role="status">
                  <strong>{selected === question.correct ? "Correcto" : `Respuesta correcta: ${question.correct}`}</strong>
                  <p className="text-slate-300">{question.feedback}</p>
                </div>
                <button className={action} onClick={next}>
                  {question.id === questions.length ? "Ver resultado" : question === passage.questions.at(-1) ? "Siguiente audio" : "Siguiente pregunta"}
                </button>
              </>
            )}
          </>
        )}
      </section>
    </main>
  );
}
