"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { easeOutCubic } from "@/lib/easing";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.32, ease: easeOutCubic } }}
        exit={{ opacity: 0, y: -8, transition: { duration: 0.18, ease: easeOutCubic } }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

