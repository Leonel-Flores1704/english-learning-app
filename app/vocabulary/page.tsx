"use client";

import { useEffect, useMemo, useState } from "react";
import { BookMarked, Plus, X, RotateCcw, ChevronLeft, ChevronRight, Volume2, Search, Dumbbell } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "@/lib/toast";
import styles from "./cards.module.css";
import { useRowEntrance } from "@/components/motion/useRowEntrance";
import { Modal } from "@/components/ui/modal";
import { PracticeModal } from "@/components/practice/practice-modal";
import { ModernSelect } from "@/components/ui/modern-select";
import { cn } from "@/lib/utils";
import { clearGlowVars, setGlowVars } from "@/lib/glow";
import { shuffleArray } from "@/lib/shuffle";

type WordType = "NOUN" | "ADJECTIVE" | "ADVERB" | "CONJUNCTION";
type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
type ExtendedFilterType = WordType | "Todos los tipos" | "CONNECTOR";

interface Word {
    id: string;
    word: string;
    type: WordType;
    meaning: string;
    example: string | null;
    level: Level | null;
    image: string | null;
    phonetic: string | null;
    createdAt: string;
}

interface Connector {
    id: string;
    word: string;
    meaning: string;
    example: string | null;
    level: Level | null;
    createdAt: string;
}

const WORD_TYPE_LABEL: Record<WordType, string> = {
    NOUN: "Sustantivo",
    ADJECTIVE: "Adjetivo",
    ADVERB: "Adverbio",
    CONJUNCTION: "Conjunción",
};

const WORD_TYPES: WordType[] = ["NOUN", "ADJECTIVE", "ADVERB", "CONJUNCTION"];
const LEVEL_OPTIONS = ["A1", "A2", "B1", "B2", "C1", "C2"].map((level) => ({ value: level, label: level }));
const TYPE_COLORS: Record<WordType, string> = {
    NOUN: "rgba(234,179,8,0.2)",
    ADJECTIVE: "rgba(34,197,94,0.2)",
    ADVERB: "rgba(168,85,247,0.2)",
    CONJUNCTION: "rgba(59,130,246,0.2)",
};

const TYPE_TEXT_COLORS: Record<WordType, string> = {
    NOUN: "#eab308",
    ADJECTIVE: "#4ade80",
    ADVERB: "#c084fc",
    CONJUNCTION: "#60a5fa",
};

const LEVEL_COLORS: Record<Level, string> = {
    A1: "#4ade80", A2: "#86efac",
    B1: "#60a5fa", B2: "#3b82f6",
    C1: "#c084fc", C2: "#a855f7",
};

const neutralColor = "#cbd5e1";
const connectorColor = "#a5b4fc";

function pillStyle(color: string, active: boolean) {
    return {
        color,
        background: color + (active ? "30" : "09"),
        border: `1px solid ${color}${active ? "77" : "24"}`,
        fontWeight: active ? 600 : 400,
    };
}

export default function VocabularyPage() {
    const observeCard = useRowEntrance();
    const [words, setWords] = useState<Word[]>([]);
    const [connectors, setConnectors] = useState<Connector[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);

    const [filterLevel, setFilterLevel] = useState<Level | "Todos">("Todos");
    const [filterType, setFilterType] = useState<ExtendedFilterType>("Todos los tipos");
    const [searchQuery, setSearchQuery] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [repasarLevel, setRepasarLevel] = useState<Level | "">("");

    const [reviewOpen, setReviewOpen] = useState(false);
    const [reviewQueue, setReviewQueue] = useState<Word[]>([]);
    const [reviewIndex, setReviewIndex] = useState(0);
    const [reviewError, setReviewError] = useState<string | null>(null);
    const [practiceOpen, setPracticeOpen] = useState(false);
    const [voicesReady, setVoicesReady] = useState(() => {
        if (typeof window === "undefined") return false;
        if (!("speechSynthesis" in window)) return false;
        return window.speechSynthesis.getVoices().length > 0;
    });

    const [form, setForm] = useState({
        word: "", type: "NOUN" as WordType,
        meaning: "", example: "", level: "A1" as Level, image: "",
    });
    const [imagePreview, setImagePreview] = useState<string>("");
    const [selectedId, setSelectedId] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        (async () => {
            try {
                setLoadError(null);
                setLoading(true);

                const [resVocab, resConn] = await Promise.all([
                    fetch("/api/vocabulary"),
                    fetch("/api/connectors"),
                ]);

                if (!resVocab.ok) {
                    const payload = await resVocab.json().catch(() => null);
                    throw new Error(payload?.error || "No se pudo cargar el vocabulario.");
                }

                const vocabPayload = (await resVocab.json()) as { items: Word[] };
                if (!cancelled) setWords(vocabPayload.items);

                if (resConn.ok) {
                    const connPayload = (await resConn.json()) as { items: Connector[] };
                    if (!cancelled) setConnectors(connPayload.items);
                }
            } catch (err) {
                const message = err instanceof Error ? err.message : "Error cargando los datos.";
                if (!cancelled) setLoadError(message);
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();

        return () => { cancelled = true; };
    }, []);

    const filtered = filterType === "CONNECTOR"
        ? connectors.filter(c => {
            const byLevel = filterLevel === "Todos" || c.level === filterLevel;
            const bySearch = c.word.toLowerCase().includes(searchQuery.toLowerCase()) || c.meaning.toLowerCase().includes(searchQuery.toLowerCase());
            return byLevel && bySearch;
        })
        : words.filter(w => {
            const byLevel = filterLevel === "Todos" || w.level === filterLevel;
            const byType = filterType === "Todos los tipos" || w.type === filterType;
            const bySearch = w.word.toLowerCase().includes(searchQuery.toLowerCase()) || w.meaning.toLowerCase().includes(searchQuery.toLowerCase());
            return byLevel && byType && bySearch;
        });

    const reviewPool = useMemo(() => {
        if (!repasarLevel) return words;
        return words.filter(w => w.level === repasarLevel);
    }, [repasarLevel, words]);

    const currentReview = reviewQueue[reviewIndex];

    useEffect(() => {
        if (typeof window === "undefined") return;
        if (!("speechSynthesis" in window)) return;

        const maybeLoad = () => setVoicesReady(true);
        window.speechSynthesis.addEventListener("voiceschanged", maybeLoad);
        window.speechSynthesis.getVoices();

        return () => window.speechSynthesis.removeEventListener("voiceschanged", maybeLoad);
    }, []);

    const speak = (text: string) => {
        try {
            setReviewError(null);

            if (typeof window === "undefined" || !("speechSynthesis" in window)) {
                throw new Error("Tu navegador no soporta pronunciación (Text-to-Speech).");
            }

            const synth = window.speechSynthesis;
            synth.cancel();

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = "en-US";
            utterance.rate = 0.95;
            utterance.pitch = 1;

            const voices = synth.getVoices();
            const preferred =
                voices.find(v => v.lang?.toLowerCase().startsWith("en-us")) ||
                voices.find(v => v.lang?.toLowerCase().startsWith("en")) ||
                null;
            if (preferred) utterance.voice = preferred;

            synth.speak(utterance);
        } catch (err) {
            const message = err instanceof Error ? err.message : "No se pudo reproducir la pronunciación.";
            setReviewError(message);
        }
    };

    const formatPhonetic = (value: string | null | undefined) => {
        if (!value) return null;
        const trimmed = value.trim();
        if (trimmed.length >= 2 && trimmed.startsWith("/") && trimmed.endsWith("/")) {
            return trimmed.slice(1, -1);
        }
        return trimmed;
    };

    const soundButtonStyle = {
        background: "linear-gradient(90deg, rgba(37,99,235,0.95), rgba(45,212,191,0.95))",
        border: "2px solid rgba(191,219,254,0.75)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
    } as const;

    const openReview = () => {
        if (reviewPool.length === 0) return;
        setReviewQueue(shuffleArray(reviewPool));
        setReviewIndex(0);
        setReviewError(null);
        setReviewOpen(true);
    };

    const closeReview = () => {
        setReviewOpen(false);
        setReviewError(null);
    };

    const openPractice = () => {
        if (reviewPool.length === 0) return;
        closeReview();
        setPracticeOpen(true);
    };

    useEffect(() => {
        if (!reviewOpen) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (!reviewOpen) return;

            if (e.key === "Escape") {
                e.preventDefault();
                closeReview();
                return;
            }

            if (reviewQueue.length === 0) return;

            const maxIndex = Math.max(0, reviewQueue.length - 1);
            const safeIndex = Math.min(reviewIndex, maxIndex);

            if (e.key === "ArrowLeft") {
                e.preventDefault();
                const nextIndex = Math.max(0, safeIndex - 1);
                setReviewIndex(nextIndex);
                const w = reviewQueue[nextIndex];
                if (w) speak(w.word);
                return;
            }

            if (e.key === "ArrowRight") {
                e.preventDefault();
                const nextIndex = Math.min(maxIndex, safeIndex + 1);
                setReviewIndex(nextIndex);
                const w = reviewQueue[nextIndex];
                if (w) speak(w.word);
                return;
            }

            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                const w = reviewQueue[safeIndex];
                if (w) speak(w.word);
                return;
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [reviewOpen, reviewIndex, reviewQueue]);

    const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result as string);
            setForm(f => ({ ...f, image: reader.result as string }));
        };
        reader.readAsDataURL(file);
    };

    const handleAdd = async () => {
        if (!form.word || !form.meaning) return;

        try {
            setSaveError(null);
            setSaving(true);

            const res = await fetch("/api/vocabulary", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({
                    word: form.word.trim(),
                    type: form.type,
                    meaning: form.meaning.trim(),
                    example: form.example.trim() || undefined,
                    level: form.level,
                    image: form.image || undefined,
                }),
            });

            if (!res.ok) {
                const payload = await res.json().catch(() => null);
                throw new Error(payload?.error || "No se pudo guardar en la base de datos.");
            }

            const payload = (await res.json()) as { item: Word };
            setWords(prev => [payload.item, ...prev]);

            setForm({ word: "", type: "NOUN", meaning: "", example: "", level: "A1", image: "" });
            setImagePreview("");
            setShowForm(false);
            toast.success("Palabra guardada correctamente.");
        } catch (err) {
            const message = err instanceof Error ? err.message : "Error guardando los datos.";
            setSaveError(message);
            toast.error(message);
        } finally {
            setSaving(false);
        }
    };

    const card = "rounded-2xl p-6 transition-all";
    const cardStyle = { background: "linear-gradient(145deg, rgba(30,58,120,0.4) 0%, rgba(15,23,42,0.6) 100%)", border: "1px solid rgba(59,130,246,0.2)" };
    const inputStyle = { background: "rgba(15,23,42,0.8)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 8, color: "white", padding: "10px 14px", width: "100%", outline: "none" };

    const itemCount = filtered.length;
    const itemLabel = filterType === "CONNECTOR"
        ? `${itemCount} conector${itemCount !== 1 ? "es" : ""}`
        : `${itemCount} palabra${itemCount !== 1 ? "s" : ""}`;

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-10 py-10">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <BookMarked className="text-green-400" size={28} />
                            <h1 className="text-3xl font-bold">Mi Vocabulario</h1>
                        </div>
                        <p className="text-zinc-400">Gestiona tu vocabulario personalizado. Añade nuevas palabras, su significado y una imagen de referencia (opcional).</p>
                    </div>
                    <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90 hover:scale-[1.04] active:scale-[0.96] self-start sm:self-auto" style={{ background: "linear-gradient(90deg, #22c55e, #16a34a)" }}>
                        <Plus size={16} /> Añadir Palabra
                    </button>
                </div>

                {loadError ? (
                    <div className="rounded-xl px-5 py-4 mb-6 text-sm" style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)" }}>
                        <span className="font-semibold text-red-300">Error:</span>{" "}
                        <span className="text-zinc-200">{loadError}</span>
                    </div>
                ) : null}

                {/* Repasar por nivel */}
                <div className="flex flex-wrap items-center gap-3 mb-6 p-5 rounded-2xl" style={cardStyle}>
                    <RotateCcw className="text-blue-400 shrink-0" size={20} />
                    <span className="text-sm text-zinc-300 font-medium">Repasar vocabulario por nivel:</span>
                    <div className="flex flex-wrap gap-2">
                        {(["A1", "A2", "B1", "B2", "C1", "C2"] as Level[]).map(l => (
                            <button key={l} onClick={() => setRepasarLevel(prev => (prev === l ? "" : l))} className="px-3 py-1 rounded-full text-sm font-medium transition-all hover:scale-[1.04] active:scale-[0.96]"
                                aria-pressed={repasarLevel === l} style={pillStyle(LEVEL_COLORS[l], repasarLevel === l)}>
                                {l}
                            </button>
                        ))}
                    </div>
                    <div className="w-full sm:w-auto sm:ml-auto flex flex-col sm:flex-row gap-2">
                        <button
                            onClick={openReview}
                            disabled={reviewPool.length === 0}
                            className="px-4 py-2 rounded-full text-sm font-medium text-white transition-all hover:opacity-90 hover:scale-[1.04] active:scale-[0.96] disabled:opacity-40 w-full sm:w-auto"
                            style={{ background: "linear-gradient(90deg, #2563eb, #3b82f6)" }}
                        >
                            {repasarLevel ? `Repasar ${repasarLevel} →` : "Repasar vocabulario →"}
                        </button>
                        <button
                            onClick={openPractice}
                            disabled={reviewPool.length < 4}
                            className="px-4 py-2 rounded-full text-sm font-medium text-white transition-all hover:opacity-90 hover:scale-[1.04] active:scale-[0.96] disabled:opacity-40 w-full sm:w-auto inline-flex items-center justify-center gap-2"
                            style={{ background: "linear-gradient(90deg, rgba(45,212,191,0.95), rgba(168,85,247,0.95))" }}
                        >
                            <Dumbbell size={16} /> Practicar
                        </button>
                    </div>
                </div>

                {/* Búsqueda */}
                <div className="mb-6 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                    <input
                        type="text"
                        placeholder="Buscar palabra o significado..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ ...inputStyle, paddingLeft: "42px", paddingRight: "16px", paddingTop: "12px", paddingBottom: "12px", fontSize: "16px", background: "rgba(15,23,42,0.6)", borderColor: "rgba(59,130,246,0.2)" }}
                    />
                </div>

                {/* Filtros */}
                <div className={`${card} mb-6`} style={cardStyle}>
                    <h3 className="font-semibold mb-4">Filtros</h3>
                    <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-12">
                        <div>
                            <p className="text-sm text-zinc-400 mb-2">Nivel</p>
                            <div className="flex flex-wrap gap-2">
                                {(["Todos", "A1", "A2", "B1", "B2", "C1", "C2"] as const).map(l => (
                                    <button key={l} onClick={() => setFilterLevel(l as Level | "Todos")} className="px-4 py-1.5 rounded-full text-sm font-medium transition-all hover:scale-[1.04] active:scale-[0.96]"
                                        aria-pressed={filterLevel === l} style={pillStyle(l === "Todos" ? neutralColor : LEVEL_COLORS[l], filterLevel === l)}>
                                        {l}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-zinc-400 mb-2">Tipo</p>
                            <div className="flex flex-wrap gap-2">
                                {(["Todos los tipos", ...WORD_TYPES, "CONNECTOR"] as const).map(type => (
                                    <button key={type} type="button" aria-pressed={filterType === type}
                                        onClick={() => setFilterType(type)}
                                        className="rounded-full px-4 py-1.5 text-sm transition-all hover:scale-[1.04] active:scale-[0.96]"
                                        style={pillStyle(type === "CONNECTOR" ? connectorColor : type === "Todos los tipos" ? neutralColor : TYPE_TEXT_COLORS[type], filterType === type)}>
                                        {type === "CONNECTOR" ? "Conector" : type === "Todos los tipos" ? type : WORD_TYPE_LABEL[type]}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contador */}
                <p className="text-sm text-zinc-400 mb-4">
                    {loading ? "Cargando..." : `Mostrando ${itemLabel}`}
                </p>

                {/* Cards */}
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    <AnimatePresence mode="popLayout" initial={false}>
                    {filterType === "CONNECTOR"
                        ? (filtered as Connector[]).map((c) => (
                            <motion.article key={c.id} layout ref={observeCard} className={styles.tile}>
                              <div
                                onClick={() => setSelectedId(c.id)}
                                onMouseMove={setGlowVars}
                                onMouseLeave={clearGlowVars}
                                className={cn(card, "card-interactive cursor-pointer", selectedId === c.id && "card-selected")}
                                style={cardStyle}
                              >
                                <h2 className="text-xl font-bold mb-2">{c.word}</h2>
                                <div className="flex gap-2 mb-3">
                                    <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                                        style={{ background: "rgba(99,102,241,0.2)", color: connectorColor }}>
                                        Conector
                                    </span>
                                    {c.level && (
                                        <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                                            style={{ background: `${LEVEL_COLORS[c.level]}30`, color: LEVEL_COLORS[c.level] }}>
                                            {c.level}
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs text-zinc-400 mb-1">Significado:</p>
                                <p className="text-sm font-medium mb-3">{c.meaning}</p>
                                {c.example && (
                                    <div className="rounded-xl p-3" style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(59,130,246,0.1)" }}>
                                        <p className="text-xs text-zinc-400 mb-1">Ejemplo:</p>
                                        <p className="text-sm italic text-zinc-300">{c.example}</p>
                                    </div>
                                )}
                              </div>
                            </motion.article>
                        ))
                        : (filtered as Word[]).map((w) => (
                            <motion.article key={w.id} layout ref={observeCard} className={styles.tile}>
                              <div
                                onClick={() => setSelectedId(w.id)}
                                onMouseMove={setGlowVars}
                                onMouseLeave={clearGlowVars}
                                className={cn(card, "card-interactive cursor-pointer", selectedId === w.id && "card-selected")}
                                style={cardStyle}
                              >
                                {w.image && <img src={w.image} alt={w.word} className="w-full h-36 object-cover rounded-xl mb-4" />}
                                <h2 className="text-xl font-bold mb-2">{w.word}</h2>
                                <div className="flex gap-2 mb-3">
                                    <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: TYPE_COLORS[w.type], color: TYPE_TEXT_COLORS[w.type] }}>{WORD_TYPE_LABEL[w.type]}</span>
                                    <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: `${w.level ? LEVEL_COLORS[w.level] : "#94a3b8"}30`, color: w.level ? LEVEL_COLORS[w.level] : "#94a3b8" }}>{w.level ?? "—"}</span>
                                </div>
                                <p className="text-xs text-zinc-400 mb-1">Significado:</p>
                                <p className="text-sm font-medium mb-3">{w.meaning}</p>
                                {w.example && (
                                    <div className="rounded-xl p-3" style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(59,130,246,0.1)" }}>
                                        <p className="text-xs text-zinc-400 mb-1">Ejemplo:</p>
                                        <p className="text-sm italic text-zinc-300">{w.example}</p>
                                    </div>
                                )}
                              </div>
                            </motion.article>
                        ))
                    }
                    </AnimatePresence>
                </motion.div>

                {!loading && filtered.length === 0 && !loadError ? (
                    <div className="rounded-2xl p-8 text-center mt-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(59,130,246,0.12)" }}>
                        <p className="text-zinc-300 font-medium mb-1">
                            {filterType === "CONNECTOR" ? "No hay conectores para este filtro." : "Aún no hay vocabulario guardado."}
                        </p>
                        <p className="text-zinc-500 text-sm">
                            {filterType === "CONNECTOR" ? "Prueba cambiando el nivel." : "Haz clic en \"Añadir Palabra\" para crear la primera."}
                        </p>
                    </div>
                ) : null}

                {/* Form modal */}
                {showForm && (
                    <div className="fixed inset-0 z-50 overflow-y-auto" style={{ background: "rgba(2,8,24,0.85)" }}>
                      <div className="min-h-full flex items-center justify-center px-4 py-10">
                        <div className="w-full max-w-2xl rounded-2xl p-5 sm:p-8 relative" style={{ background: "#0d1b3e", border: "1px solid rgba(34,197,94,0.3)" }}>
                            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-zinc-400 hover:text-white"><X size={20} /></button>
                            <h2 className="text-2xl font-bold mb-6">Añadir Nueva Palabra</h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="text-sm text-zinc-300 mb-1 block">Palabra *</label>
                                    <input placeholder="Ej: beautiful" value={form.word} onChange={e => setForm(f => ({ ...f, word: e.target.value }))} style={inputStyle} />
                                </div>
                                <div>
                                    <label className="text-sm text-zinc-300 mb-1 block">Tipo *</label>
                                    <ModernSelect
                                        value={form.type}
                                        onChange={(value) => setForm((f) => ({ ...f, type: value as WordType }))}
                                        options={WORD_TYPES.map((type) => ({ value: type, label: WORD_TYPE_LABEL[type] }))}
                                        placeholder="Seleccionar tipo"
                                    />
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="text-sm text-zinc-300 mb-1 block">Significado *</label>
                                <input placeholder="Ej: hermoso, bello" value={form.meaning} onChange={e => setForm(f => ({ ...f, meaning: e.target.value }))} style={inputStyle} />
                            </div>

                            <div className="mb-4">
                                <label className="text-sm text-zinc-300 mb-1 block">Ejemplo <span className="text-zinc-500">(opcional)</span></label>
                                <textarea placeholder="Ej: She has a beautiful smile." value={form.example} onChange={e => setForm(f => ({ ...f, example: e.target.value }))} rows={3} style={{ ...inputStyle, resize: "none" }} />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                                <div>
                                    <label className="text-sm text-zinc-300 mb-1 block">Nivel</label>
                                    <ModernSelect
                                        value={form.level}
                                        onChange={(value) => setForm((f) => ({ ...f, level: value as Level }))}
                                        options={LEVEL_OPTIONS}
                                        placeholder="Seleccionar nivel"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-zinc-300 mb-1 block">Imagen <span className="text-zinc-500">(opcional)</span></label>
                                    <input type="file" accept="image/*" onChange={handleImage} style={{ ...inputStyle, padding: "7px 14px", cursor: "pointer" }} />
                                    {imagePreview && <img src={imagePreview} className="mt-2 h-16 rounded-lg object-cover" alt="preview" />}
                                </div>
                            </div>

                            {saveError ? (
                                <div className="rounded-xl px-4 py-3 mb-4 text-sm" style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)" }}>
                                    <span className="font-semibold text-red-300">Error:</span>{" "}
                                    <span className="text-zinc-200">{saveError}</span>
                                </div>
                            ) : null}

                            <div className="flex gap-3">
                                <button onClick={handleAdd} disabled={saving} className="px-6 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90" style={{ background: "linear-gradient(90deg, #22c55e, #16a34a)", opacity: saving ? 0.6 : 1 }}>
                                    {saving ? "Guardando..." : "Añadir Palabra"}
                                </button>
                                <button onClick={() => setShowForm(false)} className="px-6 py-2.5 rounded-full font-medium text-sm" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                                    Cancelar
                                </button>
                            </div>
                        </div>
                      </div>
                    </div>
                )}

                {/* Review modal */}
                {currentReview ? (
                <Modal
                    open={reviewOpen}
                    onClose={closeReview}
                    className="max-w-lg"
                    overlayClassName="bg-[#020818]/97"
                >
                    <div
                        className="relative rounded-[32px] p-5 sm:p-7 border glow-ring max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto"
                        style={{
                            background:
                                "linear-gradient(145deg, rgba(15,23,42,0.75) 0%, rgba(13,27,62,0.92) 60%, rgba(2,8,24,0.92) 100%)",
                            borderColor: "rgba(59,130,246,0.22)",
                        }}
                    >
                        <button
                            onClick={closeReview}
                            className="absolute top-4 right-4 text-zinc-400 hover:text-white"
                            aria-label="Cerrar"
                        >
                            <X size={20} />
                        </button>

                        <div className="mb-4 pt-1">
                            <h2 className="text-2xl sm:text-3xl font-bold">
                                {repasarLevel ? `Nivel ${repasarLevel}` : "Todos los niveles"}
                            </h2>
                            <p className="text-sm text-zinc-400 mt-2">
                                Palabra {reviewIndex + 1} de {reviewQueue.length}
                            </p>
                        </div>

                        <div className="mb-4">
                            <span
                                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide"
                                style={{
                                    background: TYPE_COLORS[currentReview.type],
                                    color: TYPE_TEXT_COLORS[currentReview.type],
                                    border: `1px solid ${TYPE_TEXT_COLORS[currentReview.type]}33`,
                                }}
                            >
                                {WORD_TYPE_LABEL[currentReview.type]}
                            </span>
                        </div>

                        <div
                            className="rounded-[28px] p-5 sm:p-6 border glow-ring card-interactive"
                            style={{
                                background:
                                    "linear-gradient(145deg, rgba(15,23,42,0.65) 0%, rgba(13,27,62,0.9) 60%, rgba(2,8,24,0.9) 100%)",
                                borderColor: "rgba(59,130,246,0.25)",
                            }}
                            onMouseMove={setGlowVars}
                            onMouseLeave={clearGlowVars}
                        >
                                {currentReview.image ? (
                                    <img
                                        src={currentReview.image}
                                        alt={currentReview.word}
                                        className="w-full aspect-square object-cover rounded-2xl mb-6"
                                    />
                                ) : (
                                    <div
                                        className="w-full aspect-square rounded-2xl mb-6 flex items-center justify-center text-zinc-400"
                                        style={{ background: "rgba(15,23,42,0.55)", border: "1px solid rgba(59,130,246,0.12)" }}
                                    >
                                        Sin imagen
                                    </div>
                                )}

                                <div className="flex flex-wrap items-end justify-between gap-4">
                                    <div className="min-w-0">
                                        <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none truncate">{currentReview.word}</h3>
                                        <p className="text-sm text-zinc-300 mt-3">{currentReview.meaning}</p>
                                        {formatPhonetic(currentReview.phonetic) ? (
                                            <p className="text-sm text-zinc-300/90 mt-1 italic">
                                                {formatPhonetic(currentReview.phonetic)}
                                            </p>
                                        ) : null}
                                    </div>

                                    <button
                                        onClick={() => speak(currentReview.word)}
                                        className="shrink-0 h-11 w-11 rounded-full flex items-center justify-center transition-all hover:opacity-90 disabled:opacity-40"
                                        style={soundButtonStyle}
                                        disabled={!voicesReady}
                                        aria-label="Pronunciar palabra"
                                        title={!voicesReady ? "Cargando voces..." : "Pronunciar"}
                                    >
                                        <Volume2 size={18} />
                                    </button>
                                </div>

                                {reviewError ? (
                                    <div className="rounded-xl px-4 py-3 mt-5 text-sm" style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)" }}>
                                        <span className="font-semibold text-red-300">Error:</span>{" "}
                                        <span className="text-zinc-200">{reviewError}</span>
                                    </div>
                                ) : null}
                            </div>

                            <div className="mt-5 rounded-[22px] p-5 border glow-ring" style={{ background: "rgba(13,27,62,0.75)", borderColor: "rgba(59,130,246,0.18)" }}>
                                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                                    <p className="text-lg font-bold">Ejemplo</p>
                                    <button
                                        onClick={() => currentReview.example && speak(currentReview.example)}
                                        className="h-10 w-10 rounded-full flex items-center justify-center transition-all hover:opacity-90 disabled:opacity-40"
                                        style={soundButtonStyle}
                                        disabled={!voicesReady || !currentReview.example}
                                        aria-label="Pronunciar ejemplo"
                                        title={!voicesReady ? "Cargando voces..." : (currentReview.example ? "Pronunciar ejemplo" : "Sin ejemplo")}
                                    >
                                        <Volume2 size={18} />
                                    </button>
                                </div>
                                {currentReview.example ? (
                                    <div className="rounded-2xl px-4 py-4" style={{ background: "rgba(15,23,42,0.55)", border: "1px solid rgba(59,130,246,0.12)" }}>
                                        <p className="text-sm italic text-zinc-200">{currentReview.example}</p>
                                    </div>
                                ) : (
                                    <div className="rounded-2xl px-4 py-4 text-zinc-500" style={{ background: "rgba(15,23,42,0.55)", border: "1px solid rgba(59,130,246,0.12)" }}>
                                        Esta palabra no tiene ejemplo todavía.
                                    </div>
                                )}
                            </div>

                            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                                <button
                                    onClick={() => setReviewIndex(i => Math.max(0, i - 1))}
                                    disabled={reviewIndex === 0}
                                    className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-40 flex items-center justify-center gap-2"
                                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(147,197,253,0.25)" }}
                                >
                                    <ChevronLeft size={18} /> Atras
                                </button>
                                <button
                                    onClick={() => setReviewIndex(i => Math.min(reviewQueue.length - 1, i + 1))}
                                    disabled={reviewIndex >= reviewQueue.length - 1}
                                    className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-40 flex items-center justify-center gap-2"
                                    style={{ background: "linear-gradient(90deg, rgba(37,99,235,0.95), rgba(59,130,246,0.95))", border: "1px solid rgba(147,197,253,0.25)" }}
                                >
                                    Siguiente <ChevronRight size={18} />
                                </button>
                            </div>
                    </div>
                </Modal>
                ) : null}

                {practiceOpen ? (
                    <PracticeModal
                        open={practiceOpen}
                        onClose={() => setPracticeOpen(false)}
                        title={repasarLevel ? `Practicar vocabulario (${repasarLevel})` : "Practicar vocabulario"}
                        items={reviewPool.map((w) => ({ id: w.id, prompt: w.word, answer: w.meaning }))}
                        promptLabel="Palabra"
                        answerLabel="Significado"
                    />
                ) : null}

        </div>
    );
}
