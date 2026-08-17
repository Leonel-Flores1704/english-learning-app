import type { Variants } from "framer-motion";
import { easeOutCubic } from "@/lib/easing";

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: easeOutCubic },
  },
};

export const staggerContainer = (stagger = 0.06, delayChildren = 0.06): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: easeOutCubic },
  },
  exit: { opacity: 0, y: 10, scale: 0.98, transition: { duration: 0.2, ease: easeOutCubic } },
};

