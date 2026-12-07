"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const parts = [
  {
    name: "Short note or letter",
    directions: "Using the topic given on the next screen, write a short note or letter. You will have 5 minutes. Your note should be 50–75 words long (maximum length is 100 words).",
    topic: "You are thinking about attending an English language school in Canada. Write a note introducing yourself to the school's director, asking some specific questions about the school.",
    minutes: 5, max: 100, target: "50–75",
  },
  {
    name: "Opinion essay",
    directions: "You will have 20 minutes to write an essay expressing your opinion on the topic given on the next screen. Give reasons and specific examples to support your opinion. Your essay should be 175–225 words long (maximum length is 250 words).",
    topic: "In some societies, families expect their children to leave home and live on their own as soon as they finish high school. In other societies, children live with their families until they get married - and sometimes even after they are married. Explain which approach you prefer, and why.",
    minutes: 20, max: 250, target: "175–225",
  },
];

const panel = "space-y-4 rounded-2xl border border-blue-400/20 bg-blue-950/30 p-5 sm:p-7";
const action = "rounded-full bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-500 disabled:opacity-50";
const countWords = (text: string) => text.match(/\S+/g)?.length ?? 0;

export default function WritingSectionPage() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(["", ""]);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(0);
  const part = parts[index];
  const finish = useCallback(() => {
    setDeadline(null);
    setIndex(index + 1);
  }, [index]);

  useEffect(() => {
    if (deadline === null) return;
    function tick() {
      const remaining = Math.max(0, Math.ceil((deadline! - Date.now()) / 1000));
      setSeconds(remaining);
      if (!remaining) finish();
    }
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
  }, [deadline, finish]);

  function updateAnswer(value: string) {
    if (deadline === null || Date.now() >= deadline) return;
    // Keep the allowed prefix of a long paste, including its paragraph breaks.
    const overflow = Array.from(value.matchAll(/\S+/g))[part.max];
    const limited = overflow ? value.slice(0, overflow.index).trimEnd() : value;
    setAnswers(answers.map((old, i) => i === index ? limited : old));
  }

  return <div className="mx-auto max-w-3xl space-y-5 px-4 py-8 sm:px-8">
    <Link href="/quizzes" className="text-sm text-blue-300 hover:underline">Volver a Quizzes</Link>
    <h1 className="text-3xl font-bold">Writing Section</h1>
    {part ? <section className={panel}>
      <h2 className="text-xl font-semibold" lang="en">Part {index + 1} · {part.name}</h2>
      {deadline === null ? <>
        <h3 className="font-semibold">Directions</h3>
        <p lang="en">{part.directions}</p>
        <button className={action} onClick={() => {
          setSeconds(part.minutes * 60);
          setDeadline(Date.now() + part.minutes * 60_000);
        }}>Comenzar parte {index + 1}</button>
      </> : <>
        <p role="timer" aria-label="Tiempo restante" className="font-semibold tabular-nums text-blue-300">
          Tiempo restante: {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
        </p>
        <p id="writing-topic" lang="en">{part.topic}</p>
        <label htmlFor="writing-answer" className="block font-semibold">Tu respuesta en inglés</label>
        <textarea id="writing-answer" lang="en" aria-describedby="writing-topic word-count" rows={9}
          className="w-full resize-y rounded-xl border border-blue-400/30 bg-slate-950/70 p-4 leading-relaxed focus:border-blue-400"
          value={answers[index]} onChange={(e) => updateAnswer(e.target.value)} />
        <p id="word-count" className="text-sm text-slate-300">Objetivo: {part.target} palabras · Quedan {part.max - countWords(answers[index])} de {part.max}</p>
        <button className={action} disabled={!answers[index].trim()} onClick={finish}>
          {index === 0 ? "Entregar y continuar" : "Finalizar práctica"}
        </button>
      </>}
    </section> : <section className={panel}>
      <h2 className="text-xl font-semibold">Tus respuestas</h2>
      {parts.map((item, i) => <article key={item.name} className="space-y-2 border-t border-white/10 pt-4">
        <h3 className="font-semibold">{item.name} · {countWords(answers[i])} palabras</h3>
        <p className="whitespace-pre-wrap break-words" lang={answers[i] ? "en" : "es"}>{answers[i] || "Sin respuesta"}</p>
      </article>)}
      <button className={action} onClick={() => { setAnswers(["", ""]); setIndex(0); }}>Volver a practicar</button>
    </section>}
  </div>;
}
