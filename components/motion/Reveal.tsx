"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/useInViewOnce";
import { revealVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Reveal({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInViewOnce(ref);

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      variants={revealVariants}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
    >
      {children}
    </motion.div>
  );
}

