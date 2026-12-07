"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const base = "/quizzes/speaking/";
const directions = "Because you will be recording your spoken responses in this section, please make sure your headphones are on and your microphone is positioned in front of your mouth. The Speaking section has two parts. In the first part, you will both hear the question and see it printed on your screen. In the second part, you will hear a statement that presents two differing opinions, or points of view, on a topic. After you hear the statement, you will be asked to express your thoughts on the topic.";
const tasks = [
  { name: "Warm-up", prep: 0, duration: 40, clip: "warm-up", text: "In this section you will warm up with a short conversation. You will have 40 seconds to answer a series of short questions. The timer will count down as you speak. This section will not be graded. After the beep, please say your name." },
  { name: "Part 1 · A teacher", prep: 30, duration: 45, clip: "teacher", text: "Describe the teacher who has made the biggest difference in your life." },
  { name: "Part 2 · Space exploration", prep: 45, duration: 60, clip: "space", text: "Ever since the first man-made satellite was launched in 1957, mankind has shown an increasing appetite for the exploration of space. We have traveled to the moon and back, performed experiments in the zero gravity of orbiting space stations, and sent probes to the furthest reaches of the solar system. Marvelous as these achievements are, they are also very costly. Proponents of space exploration argue that these costs are justified by the understanding we gain about the cosmos and by the practical applications we make on Earth of technologies originally designed for the space program. Others argue that the billions of dollars spent on sending men and machines into space would be better invested right here on planet Earth, where there is no shortage of problems that could be alleviated by refocusing both the money and scientific resources currently devoted to the barren frontiers of space. What are your thoughts on this question?" },
];
const cues = [
  { at: 7, clip: "home", text: "Thank you. And where do you live?" },
  { at: 17, clip: "weather", text: "Good. And what is the weather like today?" },
  { at: 26, clip: "fun", text: "Okay. And finally, as the timer counts down, tell us one thing you like to do to have fun." },
];
const button = "rounded-full bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-500 disabled:opacity-50";

function Practice({ task }: { task: typeof tasks[number] }) {
  const [phase, setPhase] = useState<"listen" | "permission" | "prepare" | "record" | "review">("listen");
  const [remaining, setRemaining] = useState(0);
  const [error, setError] = useState("");
  const [response, setResponse] = useState("");
  const [cue, setCue] = useState("");
  const player = useRef<HTMLAudioElement>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const promptAudio = useRef<HTMLAudioElement | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const mounted = useRef(false);
  const url = useRef("");

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      clearInterval(timer.current);
      promptAudio.current?.pause();
      const rec = recorder.current;
      if (rec?.state === "recording") rec.stop();
      rec?.stream.getTracks().forEach(track => track.stop());
      URL.revokeObjectURL(url.current);
    };
  }, []);

  function countdown(seconds: number, done: () => void, tick?: (elapsed: number) => void) {
    clearInterval(timer.current);
    const end = Date.now() + seconds * 1000;
    setRemaining(seconds);
    timer.current = setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) { clearInterval(timer.current); done(); }
      else tick?.(seconds - left);
    }, 200);
  }

  function stop() {
    clearInterval(timer.current);
    promptAudio.current?.pause();
    if (recorder.current?.state === "recording") recorder.current.stop();
  }

  async function begin() {
    player.current?.pause();
    setError("");
    setCue("");
    setPhase("permission");
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current) { stream.getTracks().forEach(track => track.stop()); return; }
      const rec = new MediaRecorder(stream);
      recorder.current = rec;
      const chunks: Blob[] = [];
      rec.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      rec.onstop = () => {
        rec.stream.getTracks().forEach(track => track.stop());
        if (!mounted.current) return;
        URL.revokeObjectURL(url.current);
        url.current = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }));
        setResponse(url.current);
        setPhase("review");
      };
      function record() {
        rec.start();
        setPhase("record");
        let nextCue = 0;
        countdown(task.duration, stop, elapsed => {
          const item = cues[nextCue];
          if (task.clip !== "warm-up" || !item || elapsed < item.at) return;
          nextCue++;
          setCue(item.text);
          promptAudio.current?.pause();
          promptAudio.current = new Audio(base + item.clip + ".mp3");
          void promptAudio.current.play().catch(() => setCue(item.text));
        });
      }
      if (task.prep) { setPhase("prepare"); countdown(task.prep, record); }
      else record();
    } catch {
      stream?.getTracks().forEach(track => track.stop());
      if (mounted.current) {
        setError("Para grabar, permite el acceso al micrófono y comprueba que esté conectado.");
        setPhase("listen");
      }
    }
  }

  const busy = phase === "permission" || phase === "prepare" || phase === "record";
  return <section className="space-y-4 rounded-2xl border border-blue-400/20 bg-blue-950/30 p-5">
    <h2 className="text-xl font-semibold">{task.name}</h2>
    <p>{task.prep ? `Preparación: ${task.prep} s · Respuesta: ${task.duration} s. Apoya tu respuesta con razones y ejemplos.` : "Calentamiento de 40 segundos. Responde a cada pregunta cuando la escuches."}</p>
    {!busy && <audio ref={player} controls className="w-full" src={base + task.clip + ".mp3"} />}
    {task.clip === "teacher" ? <p lang="en">{task.text}</p> : <details><summary>Ver transcripción</summary><p lang="en" className="mt-2">{task.text}</p>
      {task.clip === "warm-up" && cues.map(item => <p lang="en" key={item.clip}>{item.text}</p>)}</details>}
    {phase === "permission" && <p role="status">Esperando permiso del micrófono…</p>}
    {(phase === "prepare" || phase === "record") && <p role="timer">{phase === "prepare" ? "Prepara tu respuesta" : "Grabando"} · {remaining} s</p>}
    {phase === "record" && cue && <p lang="en">{cue}</p>}
    {error && <p role="alert">{error}</p>}
    {phase === "review" && <div><h3>Tu respuesta</h3><audio controls className="w-full" src={response} /></div>}
    {!busy && <button className={button} onClick={begin}>{phase === "review" ? "Repetir intento" : "Comenzar intento"}</button>}
    {phase === "record" && <button className={button} onClick={stop}>Terminar grabación</button>}
  </section>;
}

export default function SpeakingSectionPage() {
  const [index, setIndex] = useState(-1);
  return <div className="mx-auto max-w-3xl space-y-5 px-4 py-8 sm:px-8">
    <Link href="/quizzes" className="text-blue-300 hover:underline">Volver a Quizzes</Link>
    <h1 className="text-3xl font-bold">Speaking Section</h1>
    {index < 0 ? <section className="space-y-4">
      <h2 className="text-xl font-semibold">General Directions</h2>
      <audio controls className="w-full" src={base + "directions.mp3"} />
      <details><summary>Ver transcripción</summary><p className="mt-2" lang="en">{directions}</p></details>
    </section> : <Practice key={index} task={tasks[index]} />}
    <nav aria-label="Etapas de Speaking" className="flex flex-wrap gap-2">{["Instrucciones", ...tasks.map(t => t.name)].map((name, i) =>
      <button key={name} aria-pressed={index === i - 1} onClick={() => setIndex(i - 1)} className="rounded-full border border-blue-400/40 px-3 py-2 aria-pressed:bg-blue-900">{name}</button>
    )}</nav>
  </div>;
}
