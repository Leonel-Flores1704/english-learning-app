"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap, Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { easeOutCubic } from "@/lib/easing";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/grammar", label: "Gramática" },
  { href: "/vocabulary", label: "Vocabulario" },
  { href: "/verbs", label: "Verbos" },
  { href: "/phrasal-verbs", label: "Phrasal Verbs" },
  { href: "/reading", label: "Reading" },
  { href: "/routine", label: "Rutina" },
  { href: "/exercises", label: "Ejercicios" },
  { href: "/quizzes", label: "Quizzes" },
  { href: "/level-test", label: "Test de Nivel" },
] as const;

export function Navbar({ sectionColor = "59 130 246" }: { sectionColor?: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeHref = useMemo(() => {
    const exact = NAV_LINKS.find((l) => l.href === pathname)?.href;
    if (exact) return exact;
    const byPrefix = NAV_LINKS.find((l) => l.href !== "/" && pathname?.startsWith(l.href))?.href;
    return byPrefix ?? "/";
  }, [pathname]);

  return (
    <motion.nav
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0, y: -10 },
        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOutCubic } },
      }}
      className="sticky top-0 z-40"
      style={{
        borderBottom: "1px solid rgba(59,130,246,0.15)",
        backdropFilter: "blur(10px)",
        background: "rgba(2,8,24,0.55)",
      }}
    >
      <div className="flex items-center justify-between px-6 sm:px-8 py-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <GraduationCap className="text-blue-400" size={22} />
          <span className="text-white">English Learning</span>
        </Link>

        <div className="hidden xl:flex items-center gap-2 text-sm text-zinc-300">
          <motion.div
            className="flex items-center gap-2"
            variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.06 } } }}
          >
            {NAV_LINKS.map((l) => {
              const isActive = l.href === activeHref;
              return (
                <motion.div
                  key={l.href}
                  variants={{
                    hidden: { opacity: 0, y: -6 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: easeOutCubic } },
                  }}
                  className="relative"
                >
                  <Link
                    href={l.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative px-4 py-1.5 rounded-full transition-colors",
                      "hover:text-white nav-underline"
                    )}
                    onClick={() => setMobileOpen(false)}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: `rgb(${sectionColor} / 20%)`,
                          border: `1px solid rgb(${sectionColor} / 30%)`,
                        }}
                        transition={{ type: "spring", stiffness: 520, damping: 38 }}
                      />
                    ) : null}
                    <span className={cn("relative z-10", isActive ? "text-white" : "text-zinc-400")}>
                      {l.label}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <button
          className="xl:hidden inline-flex size-11 shrink-0 items-center justify-center text-zinc-200 hover:text-white transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.22, ease: easeOutCubic } }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.16, ease: easeOutCubic } }}
            className="xl:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain px-4 sm:px-8 pb-4"
          >
            <div
              className="rounded-2xl p-3"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(59,130,246,0.12)" }}
            >
              <motion.div
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.05 } } }}
                className="grid grid-cols-2 gap-2"
              >
                {NAV_LINKS.map((l) => {
                  const isActive = l.href === activeHref;
                  return (
                    <motion.div
                      key={l.href}
                      variants={{
                        hidden: { opacity: 0, x: -8 },
                        show: { opacity: 1, x: 0, transition: { duration: 0.24, ease: easeOutCubic } },
                      }}
                    >
                      <Link
                        href={l.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex min-h-11 items-center px-3 py-2 rounded-xl text-sm transition-colors",
                          isActive ? "text-white" : "text-zinc-300 hover:text-white"
                        )}
                        style={
                          isActive
                            ? { background: `rgb(${sectionColor} / 18%)`, border: `1px solid rgb(${sectionColor} / 26%)` }
                            : { background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }
                        }
                      >
                        {l.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.nav>
  );
}
