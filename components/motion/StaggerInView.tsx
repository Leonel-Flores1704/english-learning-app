"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/useInViewOnce";
import { easeOutCubic } from "@/lib/easing";

export function StaggerInView({
  children,
  className,
  stagger = 0.06,
  delayChildren = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInViewOnce(ref, { threshold: 0.18, rootMargin: "0px 0px -12% 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren } },
      }}
    >
      {children}
    </motion.div>
  );
}

export const inViewItem = {
  hidden: { opacity: 0, y: 14, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: easeOutCubic } },
  exit: { opacity: 0, y: 10, scale: 0.985, transition: { duration: 0.18, ease: easeOutCubic } },
} as const;

