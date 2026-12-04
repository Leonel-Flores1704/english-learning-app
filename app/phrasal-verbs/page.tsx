"use client";

import { useRowEntrance } from "@/components/motion/useRowEntrance";
import { useEffect, useMemo, useState } from "react";
import { Plus, X, ChevronLeft, ChevronRight, Volume2, RotateCcw, Dumbbell } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import cardStyles from "../vocabulary/cards.module.css";
import { clearGlowVars, setGlowVars } from "@/lib/glow";
import { Modal } from "@/components/ui/modal";
import { ModernSelect } from "@/components/ui/modern-select";
import { shuffleArray } from "@/lib/shuffle";
import { PracticeModal } from "@/components/practice/practice-modal";

type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
type PhrasalVerbCategory =
  | "INTRANSITIVE_INSEPARABLE"
  | "TRANSITIVE_INSEPARABLE"
  | "TRANSITIVE_SEPARABLE";

type PhrasalVerb = {
  id: string;
  verb: string;
  meaning: string;
  image: string | null;
  example: string | null;
  phonetic: string | null;
  category: PhrasalVerbCategory;
  level: Level | null;
  createdAt: string;
};

const LEVEL_COLORS: Record<Level, string> = {
  A1: "#4ade80",
  A2: "#86efac",
  B1: "#60a5fa",
  B2: "#3b82f6",
  C1: "#c084fc",
  C2: "#a855f7",
};

const CATEGORY_BADGE: Record<PhrasalVerbCategory, { bg: string; text: string }> = {
  INTRANSITIVE_INSEPARABLE: { bg: "rgba(34,197,94,0.12)", text: "#4ade80" },
  TRANSITIVE_INSEPARABLE: { bg: "rgba(59,130,246,0.12)", text: "#60a5fa" },
  TRANSITIVE_SEPARABLE: { bg: "rgba(168,85,247,0.12)", text: "#c084fc" },
};

const CATEGORY_LABEL: Record<PhrasalVerbCategory, string> = {
  INTRANSITIVE_INSEPARABLE: "Intransitivo e inseparable",
  TRANSITIVE_INSEPARABLE: "Transitivo inseparable",
  TRANSITIVE_SEPARABLE: "Transitivo separable",
};

const LEVEL_OPTIONS = [
  { value: "Todos" as const, label: "Todos" },
  ...(["A1", "A2", "B1", "B2", "C1", "C2"] as Level[]).map((level) => ({ value: level, label: level })),
];

const CATEGORY_OPTIONS = [
  { value: "Todas" as const, label: "Todas" },
  ...(
    [
      "INTRANSITIVE_INSEPARABLE",
      "TRANSITIVE_INSEPARABLE",
      "TRANSITIVE_SEPARABLE",
    ] as PhrasalVerbCategory[]
  ).map((category) => ({ value: category, label: CATEGORY_LABEL[category] })),
];

const FORM_LEVEL_OPTIONS = [
  ...(["A1", "A2", "B1", "B2", "C1", "C2"] as Level[]).map((level) => ({ value: level, label: level })),
];

function filterPillStyle(color: string, active: boolean) {
  return { color, backgroundColor: color + (active ? "30" : "09"),
    borderColor: color + (active ? "77" : "24"), fontWeight: active ? 600 : 400 };
}

export default function PhrasalVerbsPage() {
  const observeRow = useRowEntrance();
  const [items, setItems] = useState<PhrasalVerb[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [view, setView] = useState<"Lista" | "Fichas">("Lista");
  const [filterLevel, setFilterLevel] = useState<Level | "Todos">("Todos");
  const [filterCategory, setFilterCategory] = useState<PhrasalVerbCategory | "Todas">("Todas");
  const [showForm, setShowForm] = useState(false);

  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewItems, setReviewItems] = useState<PhrasalVerb[]>([]);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [voicesReady, setVoicesReady] = useState(() => {
    if (typeof window === "undefined") return false;
    if (!("speechSynthesis" in window)) return false;
    return window.speechSynthesis.getVoices().length > 0;
  });

  const [form, setForm] = useState<{
    verb: string;
    meaning: string;
    image: string;
    example: string;
    category: PhrasalVerbCategory;
    level: Level;
  }>({
    verb: "",
    meaning: "",
    image: "",
    example: "",
    category: "INTRANSITIVE_INSEPARABLE",
    level: "A1",
  });

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoadError(null);
        setLoading(true);

        const res = await fetch("/api/phrasal-verbs", { method: "GET" });
        if (!res.ok) {
          const payload = await res.json().catch(() => null);
          throw new Error(payload?.error || "No se pudo cargar desde la base de datos.");
        }

        const payload = (await res.json()) as { items: PhrasalVerb[] };
        if (!cancelled) setItems(payload.items);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Error cargando los datos.";
        if (!cancelled) setLoadError(message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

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
        voices.find((v) => v.lang?.toLowerCase().startsWith("en-us")) ||
        voices.find((v) => v.lang?.toLowerCase().startsWith("en")) ||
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

  const filtered = useMemo(() => {
    return items.filter((pv) => {
      const byLevel = filterLevel === "Todos" || pv.level === filterLevel;
      const byCat = filterCategory === "Todas" || pv.category === filterCategory;
      return byLevel && byCat;
    });
  }, [items, filterLevel, filterCategory]);

  const reviewPool = filtered;
  const safeReviewIndex = Math.min(reviewIndex, Math.max(0, reviewItems.length - 1));
  const currentReview = reviewItems[safeReviewIndex];

  const openReview = () => {
    if (reviewPool.length === 0) return;
    setReviewItems(shuffleArray(reviewPool));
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

      if (reviewItems.length === 0) return;

      const maxIndex = Math.max(0, reviewItems.length - 1);
      const safeIndex = Math.min(reviewIndex, maxIndex);

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        const nextIndex = Math.max(0, safeIndex - 1);
        setReviewIndex(nextIndex);
        const pv = reviewItems[nextIndex];
        if (pv) speak(pv.verb);
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        const nextIndex = Math.min(maxIndex, safeIndex + 1);
        setReviewIndex(nextIndex);
        const pv = reviewItems[nextIndex];
        if (pv) speak(pv.verb);
        return;
      }

      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const pv = reviewItems[safeIndex];
        if (pv) speak(pv.verb);
        return;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reviewOpen, reviewIndex, reviewItems]);

  const handleAdd = async () => {
    if (!form.verb.trim() || !form.meaning.trim()) return;

    try {
      setSaveError(null);
      setSaving(true);

      const res = await fetch("/api/phrasal-verbs", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          verb: form.verb.trim(),
          meaning: form.meaning.trim(),
          image: form.image.trim() || undefined,
          example: form.example.trim() || undefined,
          category: form.category,
          level: form.level,
        }),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        throw new Error(payload?.error || "No se pudo guardar en la base de datos.");
      }

      const payload = (await res.json()) as { item: PhrasalVerb };
      setItems((prev) => [payload.item, ...prev]);

      setForm({
        verb: "",
        meaning: "",
        image: "",
        example: "",
        category: "INTRANSITIVE_INSEPARABLE",
        level: "A1",
      });
      setShowForm(false);
      toast.success("Phrasal verb guardado correctamente.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error guardando los datos.";
      setSaveError(message);
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const cardStyle = {
    background:
      "linear-gradient(145deg, rgba(30,58,120,0.4) 0%, rgba(15,23,42,0.6) 100%)",
    border: "1px solid rgba(59,130,246,0.2)",
  };

  const inputStyle = {
    background: "rgba(15,23,42,0.8)",
    border: "1px solid rgba(59,130,246,0.2)",
    borderRadius: 8,
    color: "white",
    padding: "10px 14px",
    width: "100%",
    outline: "none",
  } as const;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-10 py-12">
        <header className="flex items-end justify-between gap-6 flex-wrap mb-8">
          <div>
            <p className="text-blue-400 text-sm font-medium tracking-widest uppercase mb-3">
              Phrasal Verbs
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Gestión y práctica</h1>
            <p className="text-zinc-400 max-w-2xl">
              Clasificados por categoría (intransitivo/transitivo, separable/inseparable) y por nivel
              (A1–C2).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              onClick={openReview}
              disabled={reviewPool.length === 0}
              className="px-6 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90 flex items-center gap-2 disabled:opacity-40"
              style={{ background: "linear-gradient(90deg, rgba(37,99,235,0.95), rgba(59,130,246,0.95))" }}
              whileHover={reviewPool.length === 0 ? undefined : { scale: 1.04 }}
              whileTap={reviewPool.length === 0 ? undefined : { scale: 0.96 }}
            >
              <RotateCcw size={18} />
              Repasar
            </motion.button>
            <motion.button
              onClick={openPractice}
              disabled={reviewPool.length < 4}
              className="px-6 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90 flex items-center gap-2 disabled:opacity-40"
              style={{ background: "linear-gradient(90deg, rgba(45,212,191,0.95), rgba(168,85,247,0.95))" }}
              whileHover={reviewPool.length < 4 ? undefined : { scale: 1.04 }}
              whileTap={reviewPool.length < 4 ? undefined : { scale: 0.96 }}
            >
              <Dumbbell size={18} />
              Practicar
            </motion.button>

            <motion.button
              onClick={() => setShowForm(true)}
              className="px-6 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90 flex items-center gap-2"
              style={{ background: "linear-gradient(90deg, #2563eb, #3b82f6)" }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Plus size={18} />
              Añadir Phrasal Verb
            </motion.button>
          </div>
        </header>

        {loadError ? (
          <div
            className="rounded-xl px-5 py-4 mb-6 text-sm"
            style={{
              background: "rgba(239,68,68,0.12)",
              border: "1px solid rgba(239,68,68,0.25)",
            }}
          >
            <span className="font-semibold text-red-300">Error:</span>{" "}
            <span className="text-zinc-200">{loadError}</span>
          </div>
        ) : null}

        {/* Filters */}
        <section className="rounded-2xl p-6 mb-8" style={cardStyle}>
          <h3 className="mb-4 font-semibold">Filtros</h3>
          <div className="grid gap-6 lg:grid-cols-2">
            <fieldset>
              <legend className="mb-2 text-sm text-zinc-400">Nivel</legend>
              <div className="flex flex-wrap gap-2">
                {LEVEL_OPTIONS.map(({ value, label }) => (
                  <button key={value} type="button" aria-pressed={filterLevel === value}
                    onClick={() => setFilterLevel(value)} className="rounded-full border px-4 py-1.5 text-sm transition-colors"
                    style={filterPillStyle(value === "Todos" ? "#cbd5e1" : LEVEL_COLORS[value], filterLevel === value)}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 text-sm text-zinc-400">Categoría</legend>
              <div className="flex flex-wrap gap-2">
                {CATEGORY_OPTIONS.map(({ value, label }) => (
                  <button key={value} type="button" aria-pressed={filterCategory === value}
                    onClick={() => setFilterCategory(value)} className="rounded-full border px-4 py-1.5 text-sm transition-colors"
                    style={filterPillStyle(value === "Todas" ? "#cbd5e1" : CATEGORY_BADGE[value].text, filterCategory === value)}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </section>

        <div className="text-zinc-400 text-sm mb-4">
          {loading ? "Cargando..." : `Mostrando ${filtered.length} phrasal verbs`}
        </div>

        <div role="group" aria-label="Vista de phrasal verbs" className="mb-4 flex gap-2">
          {(["Lista", "Fichas"] as const).map((mode) => (
            <button key={mode} type="button" aria-pressed={view === mode} onClick={() => setView(mode)}
              className={cn("rounded-lg border px-4 py-2 text-sm", view === mode ? "border-current bg-white/10 text-white" : "border-white/15 text-zinc-300")}>
              {mode}
            </button>
          ))}
        </div>
        {view === "Lista" ? (
          <div className="study-table-scroll mb-8 overflow-x-auto rounded-2xl" style={cardStyle}>
            <table aria-label="Phrasal verbs" className="w-full min-w-[40rem] border-separate border-spacing-x-0 border-spacing-y-2 text-left text-sm">
              <thead className="bg-[#ce55a3]/25 text-zinc-200">
                <tr>
                  {["Phrasal verb", "Significado", "Nivel", "Tipo"].map((heading) => (
                    <th key={heading} scope="col" className="px-5 py-4 font-semibold">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((pv) => (
                  <tr key={pv.id} ref={observeRow} className="odd:[&>td]:bg-[#bc9cda]/[0.07] even:[&>td]:bg-slate-950/35">
                    <td className="rounded-l-xl px-5 py-4 font-semibold">{pv.verb}</td>
                    <td className="px-5 py-4 text-zinc-300">{pv.meaning}</td>
                    <td className="px-5 py-4">
                      {pv.level ? (
                        <span className="inline-block rounded-full border px-3 py-1 text-xs font-semibold"
                          style={{ color: LEVEL_COLORS[pv.level], backgroundColor: LEVEL_COLORS[pv.level] + "20", borderColor: LEVEL_COLORS[pv.level] + "55" }}>
                          {pv.level}
                        </span>
                      ) : "?"}
                    </td>
                    <td className="rounded-r-xl px-5 py-4">
                      <span className="inline-block whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium"
                        style={{ color: CATEGORY_BADGE[pv.category].text, backgroundColor: CATEGORY_BADGE[pv.category].bg, borderColor: CATEGORY_BADGE[pv.category].text + "55" }}>
                        {CATEGORY_LABEL[pv.category]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
        <motion.section layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pb-10">
          <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((pv) => (
            <motion.article key={pv.id} layout ref={observeRow} className={cardStyles.tile}>
              <div
                onClick={() => setSelectedId(pv.id)}
                onMouseMove={setGlowVars}
                onMouseLeave={clearGlowVars}
                className={cn("rounded-2xl p-6 card-interactive cursor-pointer", selectedId === pv.id && "card-selected")}
                style={cardStyle}
              >
              {pv.image && <img src={pv.image} alt={pv.meaning} loading="lazy"
                className="mb-4 h-40 w-full rounded-xl bg-white object-contain" />}
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="text-lg font-semibold">{pv.verb}</h2>
                <span
                  className="text-xs px-3 py-1 rounded-full font-medium shrink-0"
                  style={{
                    background: `${pv.level ? LEVEL_COLORS[pv.level] : "#94a3b8"}25`,
                    color: pv.level ? LEVEL_COLORS[pv.level] : "#94a3b8",
                    border: `1px solid ${pv.level ? LEVEL_COLORS[pv.level] : "#94a3b8"}55`,
                  }}
                >
                  {pv.level ?? "—"}
                </span>
              </div>

              <div className="flex gap-2 flex-wrap mb-4">
                <span
                  className="text-xs px-3 py-1 rounded-full font-medium"
                  style={{
                    background: CATEGORY_BADGE[pv.category].bg,
                    color: CATEGORY_BADGE[pv.category].text,
                    border: `1px solid ${CATEGORY_BADGE[pv.category].text}55`,
                  }}
                >
                  {CATEGORY_LABEL[pv.category]}
                </span>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed mb-4">{pv.meaning}</p>

              {pv.phonetic && <p className="mb-3 text-sm italic text-zinc-400">{formatPhonetic(pv.phonetic)}</p>}
              {pv.example ? (
                <div
                  className="rounded-xl p-3"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(59,130,246,0.1)",
                  }}
                >
                  <p className="text-xs text-zinc-400 mb-1">Ejemplo:</p>
                  <p className="text-sm italic text-zinc-300">{pv.example}</p>
                </div>
              ) : null}
              </div>
            </motion.article>
          ))}
          </AnimatePresence>
        </motion.section>
        )}

        {!loading && filtered.length === 0 && !loadError ? (
          <div
            className="rounded-2xl p-8 text-center"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(59,130,246,0.12)",
            }}
          >
            <p className="text-zinc-300 font-medium mb-1">Aún no hay phrasal verbs guardados.</p>
            <p className="text-zinc-500 text-sm">Haz clic en “Añadir Phrasal Verb” para crear el primero.</p>
          </div>
        ) : null}

        {/* Form modal */}
        {showForm ? (
          <div
            className="fixed inset-0 z-50 overflow-y-auto"
            style={{ background: "rgba(2,8,24,0.85)" }}
          >
            <div className="min-h-full flex items-center justify-center px-4 py-10">
            <div
              className="w-full max-w-2xl rounded-2xl p-5 sm:p-8 relative"
              style={{ background: "#0d1b3e", border: "1px solid rgba(59,130,246,0.3)" }}
            >
              <button
                onClick={() => setShowForm(false)}
                className="absolute top-4 right-4 text-zinc-400 hover:text-white"
              >
                <X size={20} />
              </button>
              <h2 className="text-2xl font-bold mb-6">Añadir Phrasal Verb</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm text-zinc-300 mb-1 block">Phrasal verb *</label>
                  <input
                    placeholder="Ej: turn off"
                    value={form.verb}
                    onChange={(e) => setForm((f) => ({ ...f, verb: e.target.value }))}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="text-sm text-zinc-300 mb-1 block">Nivel</label>
                  <ModernSelect
                    value={form.level}
                    onChange={(value) => setForm((f) => ({ ...f, level: value as Level }))}
                    options={FORM_LEVEL_OPTIONS}
                    placeholder="Seleccionar nivel"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="text-sm text-zinc-300 mb-1 block">Significado *</label>
                <input
                  placeholder="Ej: apagar"
                  value={form.meaning}
                  onChange={(e) => setForm((f) => ({ ...f, meaning: e.target.value }))}
                  style={inputStyle}
                />
              </div>

              <div className="mb-4">
                <label className="text-sm text-zinc-300 mb-1 block">Ejemplo (opcional)</label>
                <textarea
                  placeholder="Ej: Turn off the lights."
                  value={form.example}
                  onChange={(e) => setForm((f) => ({ ...f, example: e.target.value }))}
                  rows={3}
                  style={{ ...inputStyle, resize: "none" }}
                />
              </div>

              <div className="mb-6">
                <label className="text-sm text-zinc-300 mb-1 block">Categoría</label>
                <ModernSelect
                  value={form.category}
                  onChange={(value) => setForm((f) => ({ ...f, category: value as PhrasalVerbCategory }))}
                  options={CATEGORY_OPTIONS.filter((option) => option.value !== "Todas")}
                  placeholder="Seleccionar categoría"
                />
              </div>

              <label className="mb-6 block text-sm text-zinc-300">
                URL de la imagen (opcional)
                <input type="url" placeholder="https://…" style={inputStyle} value={form.image}
                  onChange={(event) => setForm((prev) => ({ ...prev, image: event.target.value }))} />
              </label>
              {saveError ? (
                <div
                  className="rounded-xl px-4 py-3 mb-4 text-sm"
                  style={{
                    background: "rgba(239,68,68,0.12)",
                    border: "1px solid rgba(239,68,68,0.25)",
                  }}
                >
                  <span className="font-semibold text-red-300">Error:</span>{" "}
                  <span className="text-zinc-200">{saveError}</span>
                </div>
              ) : null}

              <div className="flex gap-3">
                <button
                  onClick={handleAdd}
                  disabled={saving}
                  className="px-6 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90"
                  style={{
                    background: "linear-gradient(90deg, #2563eb, #3b82f6)",
                    opacity: saving ? 0.6 : 1,
                  }}
                >
                  {saving ? "Guardando..." : "Añadir"}
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="px-6 py-2.5 rounded-full font-medium text-sm"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  Cancelar
                </button>
              </div>
            </div>
            </div>
          </div>
        ) : null}

        {/* Review modal */}
        {currentReview ? (
          <Modal open={reviewOpen} onClose={closeReview} className="max-w-lg" overlayClassName="bg-[#020818]/97">
            <div
              className="relative rounded-[32px] p-5 sm:p-7 border glow-ring max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto"
              style={{
                background:
                  "linear-gradient(145deg, rgba(15,23,42,0.75) 0%, rgba(13,27,62,0.92) 60%, rgba(2,8,24,0.92) 100%)",
                borderColor: "rgba(59,130,246,0.22)",
              }}
            >
              <button onClick={closeReview} className="absolute top-4 right-4 text-zinc-400 hover:text-white" aria-label="Cerrar">
                <X size={20} />
              </button>

              <div className="mb-4 pt-1">
                <h2 className="text-2xl sm:text-3xl font-bold">
                  {filterLevel === "Todos" ? "Todos los niveles" : `Nivel ${filterLevel}`}
                </h2>
                <p className="text-sm text-zinc-400 mt-2">
                  Phrasal verb {safeReviewIndex + 1} de {reviewItems.length}
                </p>
              </div>

              <div className="mb-4 flex items-center gap-2 flex-wrap">
                <span
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide"
                  style={{
                    background: CATEGORY_BADGE[currentReview.category].bg,
                    color: CATEGORY_BADGE[currentReview.category].text,
                    border: `1px solid ${CATEGORY_BADGE[currentReview.category].text}33`,
                  }}
                >
                  {CATEGORY_LABEL[currentReview.category]}
                </span>
                {currentReview.level ? (
                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide"
                    style={{
                      background: `${LEVEL_COLORS[currentReview.level]}22`,
                      color: LEVEL_COLORS[currentReview.level],
                      border: `1px solid ${LEVEL_COLORS[currentReview.level]}33`,
                    }}
                  >
                    {currentReview.level}
                  </span>
                ) : null}
              </div>

              <div
                className={cn("rounded-[28px] p-5 sm:p-6 border glow-ring card-interactive")}
                style={{
                  background:
                    "linear-gradient(145deg, rgba(15,23,42,0.65) 0%, rgba(13,27,62,0.9) 60%, rgba(2,8,24,0.9) 100%)",
                  borderColor: "rgba(59,130,246,0.25)",
                }}
                onMouseMove={setGlowVars}
                onMouseLeave={clearGlowVars}
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none">
                      {currentReview.verb}
                    </h3>
                    <p className="text-sm text-zinc-300 mt-3">{currentReview.meaning}</p>
                    {formatPhonetic(currentReview.phonetic) ? (
                      <p className="text-sm text-zinc-300/90 mt-1 italic">{formatPhonetic(currentReview.phonetic)}</p>
                    ) : null}
                  </div>

                  <button
                    onClick={() => speak(currentReview.verb)}
                    className="shrink-0 h-11 w-11 rounded-full flex items-center justify-center transition-all hover:opacity-90 disabled:opacity-40"
                    style={soundButtonStyle}
                    disabled={!voicesReady}
                    aria-label="Pronunciar phrasal verb"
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
                    Este phrasal verb no tiene ejemplo todavía.
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setReviewIndex(() => Math.max(0, safeReviewIndex - 1))}
                  disabled={safeReviewIndex === 0}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-40 flex items-center justify-center gap-2"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(147,197,253,0.25)" }}
                >
                  <ChevronLeft size={18} /> Atras
                </button>
                <button
                  onClick={() => setReviewIndex(() => Math.min(reviewItems.length - 1, safeReviewIndex + 1))}
                  disabled={safeReviewIndex >= reviewItems.length - 1}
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
            title={filterLevel === "Todos" ? "Practicar phrasal verbs" : `Practicar phrasal verbs (${filterLevel})`}
            items={reviewPool.map((pv) => ({ id: pv.id, prompt: pv.verb, answer: pv.meaning }))}
            promptLabel="Phrasal verb"
            answerLabel="Significado"
          />
        ) : null}
    </div>
  );
}
