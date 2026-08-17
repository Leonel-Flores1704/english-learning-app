"use client";

import { useRef } from "react";
import { motion, type MotionProps } from "framer-motion";
import { useInViewOnce } from "@/lib/useInViewOnce";
import { inViewItem } from "@/components/motion/StaggerInView";

export function InView({
  children,
  className,
  motionProps,
}: {
  children: React.ReactNode;
  className?: string;
  motionProps?: MotionProps;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInViewOnce(ref, { threshold: 0.18, rootMargin: "0px 0px -12% 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={inViewItem}
      initial={false}
      animate={inView ? "show" : undefined}
      exit="exit"
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}
