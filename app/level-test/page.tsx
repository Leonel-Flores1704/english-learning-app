"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, CheckCircle, XCircle, Trophy } from "lucide-react";

type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

interface Question {
    id: number;
    question: string;
    options: string[];
    correct: number;
    level: Level;
    category: string;
}

const QUESTIONS: Question[] = [
    { id: 1, level: "A1", category: "Gramática", question: "Choose the correct option: She ___ a teacher.", options: ["am", "is", "are", "be"], correct: 1 },
    { id: 2, level: "A1", category: "Vocabulario", question: "What is the opposite of 'big'?", options: ["tall", "small", "heavy", "fast"], correct: 1 },
    { id: 3, level: "A1", category: "Gramática", question: "Select the correct sentence:", options: ["I have 10 years.", "I am 10 years old.", "I is 10 years.", "My age is 10 years old."], correct: 1 },
    { id: 4, level: "A2", category: "Gramática", question: "She ___ to the store yesterday.", options: ["go", "goes", "went", "going"], correct: 2 },
    { id: 5, level: "A2", category: "Vocabulario", question: "Which word means 'very happy'?", options: ["angry", "sad", "delighted", "tired"], correct: 2 },
    { id: 6, level: "A2", category: "Gramática", question: "How long ___ you been waiting?", options: ["do", "did", "have", "are"], correct: 2 },
    { id: 7, level: "B1", category: "Gramática", question: "If I ___ more time, I would travel more.", options: ["have", "had", "has", "having"], correct: 1 },
    { id: 8, level: "B1", category: "Vocabulario", question: "Choose the correct meaning of 'resilient':", options: ["weak", "able to recover quickly", "very slow", "confused"], correct: 1 },
    { id: 9, level: "B1", category: "Gramática", question: "The report ___ by the manager last week.", options: ["wrote", "was written", "has written", "is writing"], correct: 1 },
    { id: 10, level: "B2", category: "Gramática", question: "She denied ___ the money.", options: ["to take", "taking", "take", "took"], correct: 1 },
    { id: 11, level: "B2", category: "Vocabulario", question: "What does 'ambiguous' mean?", options: ["very clear", "having more than one meaning", "impossible", "simple"], correct: 1 },
    { id: 12, level: "B2", category: "Gramática", question: "Had they arrived earlier, they ___ the show.", options: ["would see", "would have seen", "will see", "saw"], correct: 1 },
    { id: 13, level: "C1", category: "Gramática", question: "Not only ___ late, but he also forgot his keys.", options: ["he was", "was he", "he is", "is he"], correct: 1 },
    { id: 14, level: "C1", category: "Vocabulario", question: "Choose the correct word: The new policy will ___ significant changes.", options: ["entail", "contain", "retain", "obtain"], correct: 0 },
    { id: 15, level: "C1", category: "Gramática", question: "She is said ___ the best in her field.", options: ["to be", "being", "be", "been"], correct: 0 },
    { id: 16, level: "C2", category: "Gramática", question: "The subjunctive mood is used in: 'It is essential that he ___ present.'", options: ["is", "be", "was", "being"], correct: 1 },
    { id: 17, level: "C2", category: "Vocabulario", question: "Which word best fits: 'Her speech was full of ___, making it hard to understand.'", options: ["clarity", "obfuscation", "simplicity", "brevity"], correct: 1 },
    { id: 18, level: "C2", category: "Gramática", question: "Choose the correct form: 'I wish I ___ more careful yesterday.'", options: ["was", "were", "had been", "have been"], correct: 2 },
    { id: 19, level: "B1", category: "Comprensión", question: "Which sentence uses 'although' correctly?", options: ["Although it rained, but we went out.", "Although it rained, we went out.", "We went out although but it rained.", "Although, we went out it rained."], correct: 1 },
    { id: 20, level: "B2", category: "Comprensión", question: "Choose the correct phrasal verb: She needs to ___ her presentation before the meeting.", options: ["go over", "go under", "go away", "go off"], correct: 0 },
];

const LEVEL_COLORS: Record<Level, string> = {
    A1: "#4ade80", A2: "#86efac",
    B1: "#60a5fa", B2: "#3b82f6",
    C1: "#c084fc", C2: "#a855f7",
};

const LEVEL_DESCRIPTIONS: Record<Level, { label: string; desc: string }> = {
    A1: { label: "Principiante", desc: "Conoces palabras básicas y frases simples." },
    A2: { label: "Básico", desc: "Puedes comunicarte en situaciones cotidianas simples." },
    B1: { label: "Intermedio", desc: "Puedes desenvolverte en la mayoría de situaciones." },
    B2: { label: "Intermedio Alto", desc: "Puedes interactuar con fluidez y espontaneidad." },
    C1: { label: "Avanzado", desc: "Usas el idioma de forma flexible y eficaz." },
    C2: { label: "Maestría", desc: "Dominas el idioma con precisión y fluidez total." },
};

const cardStyle = {
    background: "linear-gradient(145deg, rgba(30,58,120,0.4) 0%, rgba(15,23,42,0.6) 100%)",
    border: "1px solid rgba(59,130,246,0.2)",
};

const btnPrimary = {
    background: "linear-gradient(90deg, #2563eb, #3b82f6)",
};

export default function LevelTestPage() {
    const [started, setStarted] = useState(false);
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
    const [checked, setChecked] = useState(false);
    const [answers, setAnswers] = useState<boolean[]>([]);
    const [finished, setFinished] = useState(false);

    const currentQ = QUESTIONS[current];

    const handleCheck = () => {
        if (selected === null) return;
        const isCorrect = selected === currentQ.correct;
        setAnswers(prev => [...prev, isCorrect]);
        setChecked(true);
    };

    const handleNext = () => {
        if (current + 1 >= QUESTIONS.length) {
            setFinished(true);
        } else {
            setCurrent(c => c + 1);
            setSelected(null);
            setChecked(false);
        }
    };

    const handleRestart = () => {
        setStarted(false);
        setFinished(false);
        setCurrent(0);
        setSelected(null);
        setChecked(false);
        setAnswers([]);
    };

    const calculateLevel = (): Level => {
        const score = answers.filter(Boolean).length;
        const pct = score / QUESTIONS.length;
        if (pct >= 0.9) return "C2";
        if (pct >= 0.75) return "C1";
        if (pct >= 0.6) return "B2";
        if (pct >= 0.45) return "B1";
        if (pct >= 0.3) return "A2";
        return "A1";
    };

    const scoreByLevel = (): Record<Level, { correct: number; total: number }> => {
        const result = {} as Record<Level, { correct: number; total: number }>;
        QUESTIONS.forEach((q, i) => {
            if (!result[q.level]) result[q.level] = { correct: 0, total: 0 };
            result[q.level].total++;
            if (answers[i]) result[q.level].correct++;
        });
        return result;
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-10 py-10">

                {!started ? (
                    <>
                        {/* Hero */}
                        <div className="flex flex-col items-center text-center mb-10">
                            <GraduationCap className="text-blue-400 mb-4" size={52} />
                            <h1 className="text-3xl sm:text-4xl font-bold mb-3">Test de Nivel de Inglés</h1>
                            <p className="text-zinc-400 max-w-lg">Descubre tu nivel de inglés según el Marco Común Europeo de Referencia (CEFR). Este test evaluará tus conocimientos desde A1 hasta C2.</p>
                        </div>

                        {/* Info card */}
                        <div className="rounded-2xl p-8 mb-8" style={cardStyle}>
                            <h2 className="text-xl font-semibold text-center mb-6">Sobre el Test</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                                {[
                                    { icon: "📝", title: "20 Preguntas", desc: "Preguntas distribuidas equitativamente entre todos los niveles CEFR." },
                                    { icon: "🎯", title: "Evaluación Precisa", desc: "El test determina tu nivel basándose en tu desempeño en cada categoría." },
                                    { icon: "⏱️", title: "Sin Límite de Tiempo", desc: "Tómate tu tiempo para responder cada pregunta cuidadosamente." },
                                    { icon: "📊", title: "Resultados Detallados", desc: "Recibe un análisis completo de tu nivel por categoría." },
                                ].map(item => (
                                    <div key={item.title} className="flex items-start gap-3">
                                        <span className="text-2xl">{item.icon}</span>
                                        <div>
                                            <p className="font-semibold mb-1">{item.title}</p>
                                            <p className="text-sm text-zinc-400">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-center">
                                <button onClick={() => setStarted(true)}
                                    className="px-10 py-3 rounded-full font-medium text-base transition-all hover:opacity-90"
                                    style={btnPrimary}>
                                    Comenzar Test de Nivel
                                </button>
                            </div>
                        </div>

                        {/* Niveles */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {(["A1", "A2", "B1", "B2", "C1", "C2"] as Level[]).map(l => (
                                <div key={l} className="rounded-2xl p-6 text-center" style={cardStyle}>
                                    <p className="text-3xl font-bold mb-1" style={{ color: LEVEL_COLORS[l] }}>{l}</p>
                                    <p className="text-sm font-medium mb-1">{LEVEL_DESCRIPTIONS[l].label}</p>
                                    <p className="text-xs text-zinc-500">{LEVEL_DESCRIPTIONS[l].desc}</p>
                                </div>
                            ))}
                        </div>
                    </>

                ) : finished ? (
                    /* Resultados */
                    <>
                        <div className="flex flex-col items-center text-center mb-8">
                            <Trophy className="text-yellow-400 mb-4" size={52} />
                            <h2 className="text-4xl font-bold mb-2">¡Test Completado!</h2>
                            <p className="text-zinc-400">Aquí están tus resultados detallados</p>
                        </div>

                        {/* Nivel obtenido */}
                        <div className="rounded-2xl p-8 text-center mb-6" style={{ ...cardStyle, border: `1px solid ${LEVEL_COLORS[calculateLevel()]}50` }}>
                            <p className="text-sm text-zinc-400 mb-2">Tu nivel de inglés es</p>
                            <p className="text-7xl font-bold mb-2" style={{ color: LEVEL_COLORS[calculateLevel()] }}>{calculateLevel()}</p>
                            <p className="text-xl font-semibold mb-1">{LEVEL_DESCRIPTIONS[calculateLevel()].label}</p>
                            <p className="text-zinc-400">{LEVEL_DESCRIPTIONS[calculateLevel()].desc}</p>
                            <div className="mt-4 text-sm text-zinc-400">
                                Respondiste {answers.filter(Boolean).length} de {QUESTIONS.length} preguntas correctamente
                            </div>
                        </div>

                        {/* Desglose por nivel */}
                        <div className="rounded-2xl p-6 mb-6" style={cardStyle}>
                            <h3 className="font-semibold mb-4">Desglose por nivel</h3>
                            <div className="flex flex-col gap-3">
                                {(Object.entries(scoreByLevel()) as [Level, { correct: number; total: number }][]).map(([level, data]) => (
                                    <div key={level}>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm font-medium" style={{ color: LEVEL_COLORS[level] }}>{level} — {LEVEL_DESCRIPTIONS[level].label}</span>
                                            <span className="text-sm text-zinc-400">{data.correct}/{data.total}</span>
                                        </div>
                                        <div className="w-full rounded-full h-2" style={{ background: "rgba(255,255,255,0.1)" }}>
                                            <div className="h-2 rounded-full transition-all"
                                                style={{ width: `${(data.correct / data.total) * 100}%`, background: LEVEL_COLORS[level] }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-3 justify-center">
                            <button onClick={handleRestart}
                                className="px-8 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90"
                                style={btnPrimary}>
                                Repetir test
                            </button>
                            <Link href="/exercises" className="px-8 py-2.5 rounded-full font-medium text-sm transition-all"
                                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                                Ir a ejercicios
                            </Link>
                        </div>
                    </>

                ) : (
                    /* Pregunta activa */
                    <>
                        <div className="flex items-center justify-between mb-4">
                            <p className="text-sm text-zinc-400">Pregunta {current + 1} de {QUESTIONS.length}</p>
                            <div className="flex items-center gap-2">
                                <span className="text-xs px-3 py-1 rounded-full font-medium"
                                    style={{ background: `${LEVEL_COLORS[currentQ.level]}20`, color: LEVEL_COLORS[currentQ.level] }}>
                                    {currentQ.level}
                                </span>
                                <span className="text-xs px-3 py-1 rounded-full font-medium"
                                    style={{ background: "rgba(59,130,246,0.1)", color: "#60a5fa" }}>
                                    {currentQ.category}
                                </span>
                            </div>
                        </div>

                        {/* Barra progreso */}
                        <div className="w-full rounded-full h-2 mb-8" style={{ background: "rgba(255,255,255,0.1)" }}>
                            <div className="h-2 rounded-full transition-all"
                                style={{ width: `${(current / QUESTIONS.length) * 100}%`, background: "linear-gradient(90deg, #2563eb, #3b82f6)" }} />
                        </div>

                        <div className="rounded-2xl p-8" style={cardStyle}>
                            <p className="text-lg font-medium mb-6">{currentQ.question}</p>

                            <div className="flex flex-col gap-3 mb-6">
                                {currentQ.options.map((opt, i) => {
                                    let borderColor = "rgba(59,130,246,0.2)";
                                    let bg = "rgba(15,23,42,0.5)";
                                    if (checked) {
                                        if (i === currentQ.correct) { bg = "rgba(34,197,94,0.15)"; borderColor = "rgba(34,197,94,0.5)"; }
                                        else if (i === selected && selected !== currentQ.correct) { bg = "rgba(239,68,68,0.15)"; borderColor = "rgba(239,68,68,0.5)"; }
                                    } else if (selected === i) {
                                        bg = "rgba(59,130,246,0.2)"; borderColor = "rgba(59,130,246,0.6)";
                                    }
                                    return (
                                        <button key={i} onClick={() => !checked && setSelected(i)}
                                            className="flex items-center gap-3 p-4 rounded-xl text-left transition-all"
                                            style={{ background: bg, border: `1px solid ${borderColor}` }}>
                                            <span className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium shrink-0"
                                                style={{ background: selected === i && !checked ? "#3b82f6" : "rgba(255,255,255,0.1)" }}>
                                                {String.fromCharCode(65 + i)}
                                            </span>
                                            <span className="text-sm">{opt}</span>
                                            {checked && i === currentQ.correct && <CheckCircle className="ml-auto text-green-400 shrink-0" size={18} />}
                                            {checked && i === selected && selected !== currentQ.correct && <XCircle className="ml-auto text-red-400 shrink-0" size={18} />}
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="flex gap-3">
                                {!checked ? (
                                    <button onClick={handleCheck} disabled={selected === null}
                                        className="px-6 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90 disabled:opacity-40"
                                        style={btnPrimary}>
                                        Verificar respuesta
                                    </button>
                                ) : (
                                    <button onClick={handleNext}
                                        className="px-6 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90"
                                        style={btnPrimary}>
                                        {current + 1 >= QUESTIONS.length ? "Ver resultados →" : "Siguiente →"}
                                    </button>
                                )}
                                <button onClick={handleRestart}
                                    className="px-6 py-2.5 rounded-full font-medium text-sm"
                                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                                    Salir
                                </button>
                            </div>
                        </div>
                    </>
                )}
        </div>
    );
}
