"use client";

import { useRowEntrance } from "@/components/motion/useRowEntrance";
import { useEffect, useMemo, useState } from "react";
import { Check, Plus, SpellCheck, X, ChevronLeft, ChevronRight, Volume2, RotateCcw, Dumbbell } from "lucide-react";
import { AnimatePresence, motion, type MotionStyle } from "framer-motion";
import { easeOutCubic } from "@/lib/easing";
import { Skeleton } from "@/components/ui/skeleton";
import { Modal } from "@/components/ui/modal";
import { PracticeModal } from "@/components/practice/practice-modal";
import { ModernSelect } from "@/components/ui/modern-select";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { clearGlowVars, setGlowVars } from "@/lib/glow";
import { shuffleArray } from "@/lib/shuffle";

type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
type VerbType = "REGULAR" | "IRREGULAR" | "MODAL";

type Verb = {
  id: string;
  base: string;
  pastSimple: string | null;
  pastParticiple: string | null;
  meaning: string;
  image: string | null;
  phonetic: string | null;
  level: Level | null;
  type: VerbType;
  examples: string[];
  audioUrl: string | null;
  createdAt: string;
};

const TYPE_BADGE: Record<VerbType, { bg: string; text: string; label: string }> = {
  REGULAR: { bg: "rgba(34,197,94,0.12)", text: "#4ade80", label: "Regular" },
  IRREGULAR: { bg: "rgba(59,130,246,0.12)", text: "#60a5fa", label: "Irregular" },
  MODAL: { bg: "rgba(234,179,8,0.12)", text: "#eab308", label: "Modal" },
};

const VERB_TYPE_OPTIONS = [
  { value: "Todos" as const, label: "Todos" },
  ...(["REGULAR", "IRREGULAR", "MODAL"] as VerbType[]).map((type) => ({
    value: type,
    label: TYPE_BADGE[type].label,
  })),
];

const LEVEL_OPTIONS = [
  { value: "", label: "—" },
  ...(["A1", "A2", "B1", "B2", "C1", "C2"] as Level[]).map((level) => ({ value: level, label: level })),
];

const SEEDED_VERB_NUMBERS = [
  { no: 1, base: "threaten" },
  { no: 2, base: "announce" },
  { no: 3, base: "near" },
  { no: 4, base: "draw" },
  { no: 5, base: "grasp" },
  { no: 6, base: "clutch" },
  { no: 7, base: "clasp" },
  { no: 8, base: "grip" },
  { no: 9, base: "furnish" },
  { no: 10, base: "cater" },
  { no: 11, base: "earn" },
  { no: 12, base: "argue" },
  { no: 13, base: "agree" },
  { no: 14, base: "stretch" },
  { no: 15, base: "engage" },
  { no: 16, base: "breathe" },
  { no: 17, base: "wonder" },
  { no: 18, base: "highlight" },
  { no: 19, base: "approach" },
  { no: 20, base: "enforce" },
  { no: 21, base: "troubleshoot" },
  { no: 22, base: "jog" },
  { no: 23, base: "chop" },
  { no: 24, base: "dig" },
  { no: 25, base: "seek" },
  { no: 26, base: "desire" },
  { no: 27, base: "rise" },
  { no: 28, base: "accuse" },
  { no: 29, base: "blame" },
  { no: 30, base: "deny" },
  { no: 31, base: "wipe" },
  { no: 32, base: "lay" },
  { no: 33, base: "handle" },
  { no: 34, base: "notice" },
  { no: 35, base: "beg" },
  { no: 36, base: "suit" },
  { no: 37, base: "regret" },
  { no: 38, base: "regard" },
  { no: 39, base: "emerge" },
  { no: 40, base: "reverberate" },
  { no: 41, base: "tremble" },
  { no: 42, base: "resound" },
  { no: 43, base: "struggle" },
  { no: 45, base: "collide" },
  { no: 46, base: "clash" },
  { no: 47, base: "fulfill" },
  { no: 48, base: "treat" },
  { no: 49, base: "outperform" },
  { no: 50, base: "oversee" },
  { no: 51, base: "inquire" },
  { no: 52, base: "hire" },
  { no: 53, base: "realize" },
  { no: 54, base: "roam" },
  { no: 55, base: "smash" },
] as const;

const SEEDED_NO_BY_BASE: Record<string, number> = SEEDED_VERB_NUMBERS.reduce(
  (acc, row) => {
    acc[row.base] = row.no;
    return acc;
  },
  {} as Record<string, number>
);

export default function VerbsPage() {
  const observeRow = useRowEntrance();
  const [items, setItems] = useState<Verb[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success">("idle");
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);

  const [filterType, setFilterType] = useState<VerbType | "Todos">("Todos");
  const [view, setView] = useState<"Lista" | "Fichas">("Lista");
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewItems, setReviewItems] = useState<Verb[]>([]);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [voicesReady, setVoicesReady] = useState(() => {
    if (typeof window === "undefined") return false;
    if (!("speechSynthesis" in window)) return false;
    return window.speechSynthesis.getVoices().length > 0;
  });

  const [form, setForm] = useState<{
    base: string;
    pastSimple: string;
    pastParticiple: string;
    image: string;
    meaning: string;
    type: VerbType;
    level: Level | "";
  }>({
    base: "",
    pastSimple: "",
    pastParticiple: "",
    image: "",
    meaning: "",
    type: "REGULAR",
    level: "",
  });

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoadError(null);
        setLoading(true);

        const res = await fetch("/api/verbs", { method: "GET" });
        if (!res.ok) {
          const payload = await res.json().catch(() => null);
          throw new Error(payload?.error || "No se pudo cargar desde la base de datos.");
        }

        const payload = (await res.json()) as { items: Verb[] };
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
    const q = query.trim().toLowerCase();
    return items.filter((v) => {
      const byType = filterType === "Todos" || v.type === filterType;
      const byQuery =
        q.length === 0 ||
        v.base.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        (v.pastSimple ?? "").toLowerCase().includes(q) ||
        (v.pastParticiple ?? "").toLowerCase().includes(q);
      return byType && byQuery;
    });
  }, [items, filterType, query]);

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
        const v = reviewItems[nextIndex];
        if (v) speak(v.base);
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        const nextIndex = Math.min(maxIndex, safeIndex + 1);
        setReviewIndex(nextIndex);
        const v = reviewItems[nextIndex];
        if (v) speak(v.base);
        return;
      }

      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const v = reviewItems[safeIndex];
        if (v) speak(v.base);
        return;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reviewOpen, reviewIndex, reviewItems]);

  const handleAdd = async () => {
    if (!form.base.trim() || !form.meaning.trim()) return;

    try {
      setSaveError(null);
      setSaving(true);
      setSubmitState("loading");

      const res = await fetch("/api/verbs", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          base: form.base.trim(),
          pastSimple: form.pastSimple.trim() || undefined,
          pastParticiple: form.pastParticiple.trim() || undefined,
          image: form.image.trim() || undefined,
          meaning: form.meaning.trim(),
          type: form.type,
          level: form.level || undefined,
          examples: [],
        }),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        throw new Error(payload?.error || "No se pudo guardar en la base de datos.");
      }

      const payload = (await res.json()) as { item: Verb };
      setItems((prev) => {
        const next = [payload.item, ...prev];
        next.sort((a, b) => a.base.localeCompare(b.base, undefined, { sensitivity: "base" }));
        return next;
      });

      setForm({
        base: "",
        pastSimple: "",
        pastParticiple: "",
        image: "",
    meaning: "",
        type: "REGULAR",
        level: "",
      });
      setSubmitState("success");
      window.setTimeout(() => {
        setShowForm(false);
        setSubmitState("idle");
      }, 650);
      toast.success("Verbo guardado correctamente.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error guardando los datos.";
      setSaveError(message);
      setSubmitState("idle");
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const cardStyle = {
    background: "linear-gradient(145deg, rgba(30,58,120,0.4) 0%, rgba(15,23,42,0.6) 100%)",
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
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <SpellCheck className="text-green-400" size={28} />
              <h1 className="text-3xl font-bold">Verbos</h1>
            </div>
            <p className="text-zinc-400">
              Lista de verbos con sus formas: Present, Past, Past Participle y significado en español.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              onClick={openReview}
              disabled={reviewPool.length === 0}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90 disabled:opacity-40"
              style={{ background: "linear-gradient(90deg, rgba(37,99,235,0.95), rgba(59,130,246,0.95))" }}
              whileHover={reviewPool.length === 0 ? undefined : { scale: 1.04 }}
              whileTap={reviewPool.length === 0 ? undefined : { scale: 0.96 }}
            >
              <RotateCcw size={16} /> Repasar
            </motion.button>
            <motion.button
              onClick={openPractice}
              disabled={reviewPool.length < 4}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90 disabled:opacity-40"
              style={{ background: "linear-gradient(90deg, rgba(45,212,191,0.95), rgba(168,85,247,0.95))" }}
              whileHover={reviewPool.length < 4 ? undefined : { scale: 1.04 }}
              whileTap={reviewPool.length < 4 ? undefined : { scale: 0.96 }}
            >
              <Dumbbell size={16} /> Practicar
            </motion.button>
            <motion.button
              onClick={() => {
                setSubmitState("idle");
                setShowForm(true);
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90"
              style={{ background: "linear-gradient(90deg, #22c55e, #16a34a)" }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Plus size={16} /> Añadir Verbo
            </motion.button>
          </div>
        </div>

        {loadError ? (
          <div
            className="rounded-xl px-5 py-4 mb-6 text-sm"
            style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)" }}
          >
            <span className="font-semibold text-red-300">Error:</span>{" "}
            <span className="text-zinc-200">{loadError}</span>
          </div>
        ) : null}

        {/* Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6 rounded-2xl p-5" style={cardStyle}>
          <div>
            <p className="text-sm text-zinc-400 mb-2">Tipo</p>
            <div role="group" aria-label="Tipo de verbo" className="flex flex-wrap gap-2">
              {VERB_TYPE_OPTIONS.map(({ value, label }) => {
                const active = filterType === value;
                const color = value === "Todos" ? "#cbd5e1" : TYPE_BADGE[value].text;
                return (
                  <button key={value} type="button" aria-pressed={active}
                    onClick={() => setFilterType(value)}
                    className="rounded-full border px-4 py-1.5 text-sm transition-colors"
                    style={{ color, backgroundColor: color + (active ? "30" : "09"),
                      borderColor: color + (active ? "77" : "24"), fontWeight: active ? 600 : 400 }}>
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <p className="text-sm text-zinc-400 mb-2">Buscar</p>
            <input
              placeholder="Buscar por verbo o significado..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Counter */}
        <p className="text-sm text-zinc-400 mb-4">
          {loading ? "Cargando..." : `Mostrando ${filtered.length} verbo${filtered.length !== 1 ? "s" : ""}`}
        </p>

        <div className="mb-4 flex gap-2" role="group" aria-label="Vista de verbos">
          {(["Lista", "Fichas"] as const).map((mode) => (
            <button key={mode} type="button" aria-pressed={view === mode} onClick={() => setView(mode)}
              className={`rounded-lg border px-4 py-2 text-sm ${view === mode ? "border-blue-400 bg-blue-500/20 text-blue-100" : "border-white/15 text-zinc-300"}`}>
              {mode}
            </button>
          ))}
        </div>
        {view === "Lista" ? (
        <div className="rounded-2xl overflow-hidden" style={cardStyle}>
          <div className="study-table-scroll overflow-x-auto">
            <table className="w-full text-sm border-separate border-spacing-y-2">
              <thead>
                <tr
                  style={{
                    background: "linear-gradient(90deg, rgba(59,130,246,0.16), rgba(255,255,255,0.04))",
                    borderBottom: "1px solid rgba(96,165,250,0.28)",
                  }}
                >
                  <th className="text-left font-semibold px-5 py-4 text-zinc-300 whitespace-nowrap">No.</th>
                  <th className="text-left font-semibold px-5 py-4 text-zinc-300 whitespace-nowrap">Present</th>
                  <th className="text-left font-semibold px-5 py-4 text-zinc-300 whitespace-nowrap">Past</th>
                  <th className="text-left font-semibold px-5 py-4 text-zinc-300 whitespace-nowrap">Past Participle</th>
                  <th className="text-left font-semibold px-5 py-4 text-zinc-300">Meaning (Spanish)</th>
                  <th className="text-left font-semibold px-5 py-4 text-zinc-300 whitespace-nowrap">Tipo</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  Array.from({ length: 8 }).map((_, i) => (
                    <tr key={`sk-${i}`}>
                      <td className="px-5 py-4 first:rounded-l-xl last:rounded-r-xl"><Skeleton className="h-4 w-10 rounded-md" /></td>
                      <td className="px-5 py-4 first:rounded-l-xl last:rounded-r-xl"><Skeleton className="h-4 w-24 rounded-md" /></td>
                      <td className="px-5 py-4 first:rounded-l-xl last:rounded-r-xl"><Skeleton className="h-4 w-20 rounded-md" /></td>
                      <td className="px-5 py-4 first:rounded-l-xl last:rounded-r-xl"><Skeleton className="h-4 w-24 rounded-md" /></td>
                      <td className="px-5 py-4 first:rounded-l-xl last:rounded-r-xl"><Skeleton className="h-4 w-56 rounded-md" /></td>
                      <td className="px-5 py-4 first:rounded-l-xl last:rounded-r-xl"><Skeleton className="h-6 w-20 rounded-full" /></td>
                    </tr>
                  ))
                ) : (
                  <AnimatePresence initial={false}>
                    {filtered.map((v, idx) => (
                      <motion.tr
                        key={v.id}
                        ref={observeRow}
                        onClick={() => setSelectedRowId(v.id)}
                        className={cn(
                          "transition-colors row-selectable cursor-pointer",
                          selectedRowId === v.id && "row-selected"
                        )}
                        style={
                          {
                            "--row-bg":
                              idx % 2 === 0 ? "rgba(59,130,246,0.06)" : "rgba(255,255,255,0.015)",
                          } as unknown as MotionStyle
                        }
                      >
                        <td className="px-5 py-4 text-zinc-300 whitespace-nowrap first:rounded-l-xl last:rounded-r-xl">
                          {SEEDED_NO_BY_BASE[v.base.toLowerCase()] ?? idx + 1}
                        </td>
                        <td className="px-5 py-4 font-semibold text-white whitespace-nowrap first:rounded-l-xl last:rounded-r-xl">{v.base}</td>
                        <td className="px-5 py-4 text-zinc-300 whitespace-nowrap first:rounded-l-xl last:rounded-r-xl">{v.pastSimple ?? "—"}</td>
                        <td className="px-5 py-4 text-zinc-300 whitespace-nowrap first:rounded-l-xl last:rounded-r-xl">{v.pastParticiple ?? "—"}</td>
                        <td className="px-5 py-4 text-zinc-300 first:rounded-l-xl last:rounded-r-xl">{v.meaning}</td>
                        <td className="px-5 py-4 whitespace-nowrap first:rounded-l-xl last:rounded-r-xl">
                          <span
                            className="text-xs px-2.5 py-1 rounded-full font-medium"
                            style={{
                              background: TYPE_BADGE[v.type].bg,
                              color: TYPE_BADGE[v.type].text,
                              border: "1px solid rgba(255,255,255,0.06)",
                            }}
                          >
                            {TYPE_BADGE[v.type].label}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                )}
              </tbody>
            </table>
          </div>
        </div>

        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((verb) => (
              <article key={verb.id} ref={observeRow} className="overflow-hidden rounded-2xl" style={cardStyle}>
                {verb.image && (
                  <img src={verb.image} alt={verb.meaning} loading="lazy"
                    className="h-40 w-full bg-white object-contain" />
                )}
                <div className="space-y-1 p-4">
                  <span className="text-xs" style={{ color: TYPE_BADGE[verb.type].text }}>{TYPE_BADGE[verb.type].label} · {verb.level}</span>
                  <h2 className="text-xl font-semibold">{verb.base}</h2>
                  <p>{verb.meaning}</p>
                  <p className="text-sm text-zinc-400">{verb.phonetic}</p>
                  <p className="text-sm text-zinc-300">Pasado: {verb.pastSimple || "—"} · Participio: {verb.pastParticiple || "—"}</p>
                  {verb.examples[0] && <p className="pt-1 text-sm italic text-zinc-400">{verb.examples[0]}</p>}
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && !loadError ? (
          <div
            className="rounded-2xl p-8 text-center mt-6"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(59,130,246,0.12)" }}
          >
            <p className="text-zinc-300 font-medium mb-1">Aún no hay verbos guardados.</p>
            <p className="text-zinc-500 text-sm">Haz clic en “Añadir Verbo” para crear el primero.</p>
          </div>
        ) : null}

        {/* Form modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 overflow-y-auto" style={{ background: "rgba(2,8,24,0.85)" }}>
            <div className="min-h-full flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-2xl rounded-2xl p-5 sm:p-8 relative" style={{ background: "#0d1b3e", border: "1px solid rgba(34,197,94,0.3)" }}>
              <button
                onClick={() => {
                  setSubmitState("idle");
                  setShowForm(false);
                }}
                className="absolute top-4 right-4 text-zinc-400 hover:text-white"
              >
                <X size={20} />
              </button>
              <h2 className="text-2xl font-bold mb-6">Añadir Verbo</h2>

              <div className="mb-4">
                <label className="text-sm text-zinc-300 mb-1 block">Tipo</label>
                <ModernSelect
                  value={form.type}
                  onChange={(value) => setForm((f) => ({ ...f, type: value as VerbType }))}
                  options={VERB_TYPE_OPTIONS.filter((option) => option.value !== "Todos")}
                  placeholder="Seleccionar tipo"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm text-zinc-300 mb-1 block">Present *</label>
                  <input
                    placeholder="Ej: draw"
                    value={form.base}
                    onChange={(e) => setForm((f) => ({ ...f, base: e.target.value }))}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="text-sm text-zinc-300 mb-1 block">Nivel (opcional)</label>
                  <ModernSelect
                    value={form.level}
                    onChange={(value) => setForm((f) => ({ ...f, level: value as Level | "" }))}
                    options={LEVEL_OPTIONS}
                    placeholder="—"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm text-zinc-300 mb-1 block">Past</label>
                  <input
                    placeholder="Ej: drew"
                    value={form.pastSimple}
                    onChange={(e) => setForm((f) => ({ ...f, pastSimple: e.target.value }))}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="text-sm text-zinc-300 mb-1 block">Past Participle</label>
                  <input
                    placeholder="Ej: drawn"
                    value={form.pastParticiple}
                    onChange={(e) => setForm((f) => ({ ...f, pastParticiple: e.target.value }))}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="text-sm text-zinc-300 mb-1 block">Meaning (Spanish) *</label>
                <input
                  placeholder="Ej: Dibujar, atraer, sacar"
                  value={form.meaning}
                  onChange={(e) => setForm((f) => ({ ...f, meaning: e.target.value }))}
                  style={inputStyle}
                />
              </div>

              <label className="mb-6 block text-sm text-zinc-300">
                URL de la imagen (opcional)
                <input type="url" placeholder="https://…" style={inputStyle} value={form.image}
                  onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))} />
              </label>
              {saveError ? (
                <div className="rounded-xl px-4 py-3 mb-4 text-sm" style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)" }}>
                  <span className="font-semibold text-red-300">Error:</span>{" "}
                  <span className="text-zinc-200">{saveError}</span>
                </div>
              ) : null}

              <div className="flex gap-3">
                <motion.button
                  onClick={handleAdd}
                  disabled={saving}
                  className="px-6 py-2.5 rounded-full font-medium text-sm transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(90deg, #22c55e, #16a34a)", opacity: saving ? 0.7 : 1 }}
                  whileHover={saving ? undefined : { scale: 1.04 }}
                  whileTap={saving ? undefined : { scale: 0.96 }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {submitState === "loading" ? (
                      <motion.span
                        key="loading"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: easeOutCubic } }}
                        exit={{ opacity: 0, y: -6, transition: { duration: 0.12, ease: easeOutCubic } }}
                        className="inline-flex items-center gap-2"
                      >
                        <span className="inline-flex gap-1">
                          <motion.span
                            className="h-1.5 w-1.5 rounded-full bg-white/90"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, ease: easeOutCubic }}
                          />
                          <motion.span
                            className="h-1.5 w-1.5 rounded-full bg-white/90"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, ease: easeOutCubic, delay: 0.12 }}
                          />
                          <motion.span
                            className="h-1.5 w-1.5 rounded-full bg-white/90"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, ease: easeOutCubic, delay: 0.24 }}
                          />
                        </span>
                        Guardando...
                      </motion.span>
                    ) : submitState === "success" ? (
                      <motion.span
                        key="success"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: easeOutCubic } }}
                        exit={{ opacity: 0, y: -6, transition: { duration: 0.12, ease: easeOutCubic } }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check size={16} /> Guardado
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: easeOutCubic } }}
                        exit={{ opacity: 0, y: -6, transition: { duration: 0.12, ease: easeOutCubic } }}
                      >
                        Añadir
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
                <button
                  onClick={() => {
                    setSubmitState("idle");
                    setShowForm(false);
                  }}
                  className="px-6 py-2.5 rounded-full font-medium text-sm"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  Cancelar
                </button>
              </div>
            </div>
            </div>
          </div>
        )}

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
                  {filterType === "Todos" ? "Todos los verbos" : `Verbos ${TYPE_BADGE[filterType].label}`}
                </h2>
                <p className="text-sm text-zinc-400 mt-2">
                  Verbo {safeReviewIndex + 1} de {reviewItems.length}
                </p>
              </div>

              <div className="mb-4">
                <span
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide"
                  style={{
                    background: TYPE_BADGE[currentReview.type].bg,
                    color: TYPE_BADGE[currentReview.type].text,
                    border: `1px solid ${TYPE_BADGE[currentReview.type].text}33`,
                  }}
                >
                  {TYPE_BADGE[currentReview.type].label}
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
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none truncate">
                      {currentReview.base}
                    </h3>
                    <p className="text-sm text-zinc-300 mt-3">{currentReview.meaning}</p>
                    {formatPhonetic(currentReview.phonetic) ? (
                      <p className="text-sm text-zinc-300/90 mt-1 italic">{formatPhonetic(currentReview.phonetic)}</p>
                    ) : null}
                    {(currentReview.pastSimple || currentReview.pastParticiple) ? (
                      <p className="text-xs text-zinc-400 mt-3">
                        {currentReview.pastSimple ? `Past: ${currentReview.pastSimple}` : "Past: —"}
                        {"  •  "}
                        {currentReview.pastParticiple ? `P. Participle: ${currentReview.pastParticiple}` : "P. Participle: —"}
                      </p>
                    ) : null}
                  </div>

                  <button
                    onClick={() => speak(currentReview.base)}
                    className="shrink-0 h-11 w-11 rounded-full flex items-center justify-center transition-all hover:opacity-90 disabled:opacity-40"
                    style={soundButtonStyle}
                    disabled={!voicesReady}
                    aria-label="Pronunciar verbo"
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
                    onClick={() => currentReview.examples?.[0] && speak(currentReview.examples[0])}
                    className="h-10 w-10 rounded-full flex items-center justify-center transition-all hover:opacity-90 disabled:opacity-40"
                    style={soundButtonStyle}
                    disabled={!voicesReady || !currentReview.examples?.[0]}
                    aria-label="Pronunciar ejemplo"
                    title={!voicesReady ? "Cargando voces..." : (currentReview.examples?.[0] ? "Pronunciar ejemplo" : "Sin ejemplo")}
                  >
                    <Volume2 size={18} />
                  </button>
                </div>
                {currentReview.examples?.[0] ? (
                  <div className="rounded-2xl px-4 py-4" style={{ background: "rgba(15,23,42,0.55)", border: "1px solid rgba(59,130,246,0.12)" }}>
                    <p className="text-sm italic text-zinc-200">{currentReview.examples[0]}</p>
                  </div>
                ) : (
                  <div className="rounded-2xl px-4 py-4 text-zinc-500" style={{ background: "rgba(15,23,42,0.55)", border: "1px solid rgba(59,130,246,0.12)" }}>
                    Este verbo no tiene ejemplos todavía.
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
            title={filterType === "Todos" ? "Practicar verbos" : `Practicar verbos (${TYPE_BADGE[filterType].label})`}
            items={reviewPool.map((v) => ({ id: v.id, prompt: v.base, answer: v.meaning }))}
            promptLabel="Verbo"
            answerLabel="Significado"
          />
        ) : null}
    </div>
  );
}
