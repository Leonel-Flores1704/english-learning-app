"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useToastStore } from "@/lib/toast";
import { easeOutCubic } from "@/lib/easing";

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const remove = useToastStore((s) => s.remove);

  useEffect(() => {
    if (toasts.length === 0) return;
    const timers = toasts.map((t) =>
      window.setTimeout(() => remove(t.id), 4200)
    );
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [remove, toasts]);

  return (
    <div className="fixed bottom-4 right-4 z-[60] w-[min(420px,calc(100vw-2rem))] space-y-3">
      <AnimatePresence initial={false}>
        {toasts.map((t) => {
          const color =
            t.kind === "success"
              ? { bg: "rgba(34,197,94,0.14)", border: "rgba(34,197,94,0.28)", title: "#86efac" }
              : t.kind === "error"
                ? { bg: "rgba(239,68,68,0.14)", border: "rgba(239,68,68,0.28)", title: "#fca5a5" }
                : { bg: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.22)", title: "#93c5fd" };

          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 16, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0.25, ease: easeOutCubic } }}
              exit={{ opacity: 0, x: 16, y: 8, scale: 0.98, transition: { duration: 0.18, ease: easeOutCubic } }}
              className="rounded-2xl px-4 py-3 backdrop-blur"
              style={{ background: color.bg, border: `1px solid ${color.border}` }}
              role="status"
            >
              {t.title ? <div className="text-sm font-semibold" style={{ color: color.title }}>{t.title}</div> : null}
              <div className="text-sm text-zinc-100">{t.message}</div>
              <button
                onClick={() => remove(t.id)}
                className="absolute top-2 right-2 text-zinc-300 hover:text-white transition-colors px-2 py-1"
                aria-label="Cerrar"
              >
                ×
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

