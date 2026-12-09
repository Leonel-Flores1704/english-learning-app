"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import { avoidSameOrder, shuffleArray } from "../shuffle";
import * as spiders from "./spiders";
import * as franchising from "./franchising";

const readings = {
  Spiders: {
    ...spiders, segments: spiders.finalParagraph, closing: "", summary: null,
    insertionReason: "«It» se refiere a la tarántula Goliat, antes de pasar a la araña de Borneo.",
  },
  Franchising: {
    ...franchising, segments: franchising.insertionParagraph, closing: franchising.closingParagraph,
    insertionAnswer: 2, insertionReason: "«They» se refiere a los franquiciados. Los descuentos explican «strength in numbers» y preparan el contraste con quienes negocian solos.",
  },
};
type Title = keyof typeof readings;
const panel = "rounded-2xl border border-blue-400/20 bg-blue-950/30 p-5 sm:p-6";
const action = "rounded-full bg-blue-600 px-5 py-2 font-semibold hover:bg-blue-500 disabled:opacity-50";
export default function ReadingQuestionsPage() {
  const [title, setTitle] = useState<Title>("Spiders");
  return <div className="mx-auto max-w-5xl space-y-5 px-4 py-8 sm:px-8">
    <Link href="/quizzes" className="text-sm text-blue-300 hover:underline">Volver a Quizzes</Link>
    <h1 className="text-3xl font-bold">Reading Questions</h1>
    <label className="flex items-center gap-3">Lectura
      <select value={title} onChange={(event) => setTitle(event.target.value as Title)} className="rounded-xl bg-slate-900 p-2">
        {Object.keys(readings).map((name) => <option key={name}>{name}</option>)}
      </select>
    </label>
    <ReadingQuiz key={title} title={title} />
  </div>;
}

function ReadingQuiz({ title }: { title: Title }) {
  const { paragraphs, questions, segments, closing, insertion, insertionAnswer, insertionReason, summary } = readings[title];
  const storageKey = "english-app:quizzes:" + title.toLowerCase() + ":orders";
  const total = questions.length + 1 + Number(Boolean(summary));
  const [selected, setSelected] = useState<string[]>([]);
  const [step, setStep] = useState(-1);
  const [orders, setOrders] = useState<string[][]>([]);
  const [choice, setChoice] = useState<string | null>(null);
  const [position, setPosition] = useState<number | null>(null);
  const [graded, setGraded] = useState(false);
  const [score, setScore] = useState(0);
  const inserting = step === 3;
  const summarizing = Boolean(summary && step === total - 1);
  const questionIndex = step > 3 ? step - 1 : step;
  const question = questions[questionIndex];
  const right = summarizing && summary ? summary.answers.every((answer) => selected.includes(answer)) : inserting ? position === insertionAnswer : choice === question?.correct;

  function answerStyle(chosen: boolean, correct: boolean) {
    if (graded && correct) return "border-green-400 bg-green-500/20 text-green-200";
    if (graded && chosen) return "border-red-400 bg-red-500/20 text-red-200";
    if (chosen) return "border-blue-400 bg-blue-900/50";
    return "border-white/15 enabled:hover:bg-white/5";
  }

  function start() {
    let previous = orders;
    try {
      previous = JSON.parse(localStorage.getItem(storageKey) ?? "null") ?? orders;
    } catch { /* Use the previous attempt in memory. */ }
    const banks = summary ? [...questions, summary] : questions;
    const next = banks.map((q, i) => avoidSameOrder(shuffleArray(q.options), previous[i], (v) => v));
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Storage is optional. */ }
    setOrders(next);
    setScore(0);
    setStep(0);
  }

  function advance() {
    setSelected([]);
    setChoice(null);
    setPosition(null);
    setGraded(false);
    setStep(step + 1);
  }

  return (
    <div>
      {step === total ? <section className={panel}>
        <h2 className="mb-4 text-xl font-semibold">{title} · Resultado</h2>
        <p className="mb-4">Respuestas correctas: {score} de {total}</p>
        <button className={action} onClick={() => setStep(-1)}>Reintentar lectura</button>
      </section> : <div className="grid items-start gap-5 lg:grid-cols-[3fr_2fr]">
        <article className={panel} lang="en">
          <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
          {paragraphs.map((p) => <p className="mb-4 leading-relaxed" key={p}>{p}</p>)}
          <p className="leading-relaxed">{segments.map((part, i) => <Fragment key={part}>
            {part} {inserting && <><button disabled={graded} aria-label={`Posición ${i + 1}`} aria-pressed={position === i}
              className={`mx-1 inline-flex size-8 items-center justify-center rounded-full border ${answerStyle(position === i, i === insertionAnswer)}`}
              onClick={() => setPosition(i)}>{i + 1}</button> {(graded ? i === insertionAnswer : position === i) && <mark className={graded ? "bg-green-500/20 text-green-200" : "bg-blue-950 text-blue-200"}>{insertion} </mark>}</>}
          </Fragment>)}</p>
          {closing && <p className="mt-4 leading-relaxed">{closing}</p>}
        </article>
        <section className={panel}>
          {step < 0 ? <button className={action} onClick={start}>Comenzar preguntas</button> : <>
            <p className="mb-3 text-sm text-blue-300">Pregunta {step + 1} de {total}</p>
            <h2 className="mb-4 text-lg font-semibold" lang="en">{inserting ? insertion : summarizing && summary ? summary.prompt : question.prompt}</h2>
            {inserting ? <p>Elige el punto del párrafo marcado donde encaja la oración. Puedes cambiarlo antes de comprobar.</p> :
              summarizing && summary ? <fieldset className="space-y-3">
                <legend>Elige las tres ideas principales ({selected.length}/3).</legend>
                {orders[questions.length].map((option) => <label key={option} className={`flex items-start gap-3 rounded-xl border p-3 ${answerStyle(selected.includes(option), summary.answers.includes(option))}`}>
                  <input type="checkbox" checked={selected.includes(option)} disabled={graded || (selected.length === 3 && !selected.includes(option))}
                    onChange={(e) => setSelected(e.target.checked ? [...selected, option] : selected.filter((v) => v !== option))} />
                  {option}
                </label>)}
              </fieldset> : <div className="grid gap-2">{orders[questionIndex].map((option) =>
                <button key={option} disabled={graded} aria-pressed={choice === option} onClick={() => setChoice(option)}
                  className={`rounded-xl border p-3 text-left ${answerStyle(choice === option, option === question.correct)}`}>{option}</button>)}</div>}
            {graded && <div role="status" className="mt-4">
              <strong className={right ? "text-green-300" : "text-red-300"}>{right ? "Correcto" : "Incorrecto"}</strong>
              {!right && <p className="text-green-300">{`Respuesta correcta: ${inserting ? "posición " + (insertionAnswer + 1) : summarizing ? "las tres ideas indicadas abajo" : question.correct}`}</p>}
              {summarizing && summary && <ul className="list-disc pl-5 text-green-300">{summary.answers.map((answer) => <li key={answer}>{answer}</li>)}</ul>}
              <p>{inserting ? insertionReason : summarizing && summary ? summary.reason : question.reason}</p>
            </div>}
            <button className={action + " mt-5"} disabled={summarizing ? selected.length !== 3 : inserting ? position === null : choice === null} onClick={() => {
              if (graded) advance();
              else { setGraded(true); if (right) setScore(score + 1); }
            }}>{graded ? (step === total - 1 ? "Ver resultado" : "Siguiente pregunta") : "Comprobar"}</button>
          </>}
        </section>
      </div>}
    </div>
  );
}
