"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  overlayClassName?: string;
};

export function Modal({ open, onClose, children, className, overlayClassName }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.16 } }}
          exit={{ opacity: 0, transition: { duration: 0.14 } }}
          onClick={onClose}
        >
          <div
            className={cn("absolute inset-0 bg-[#020818]/95 backdrop-blur-md", overlayClassName)}
          />
          <div className="relative flex h-full items-center justify-center px-2 py-2 sm:px-4 sm:py-10">
            <motion.div
              role="dialog"
              aria-modal="true"
              className={cn("w-full min-w-0 max-w-md max-h-full overflow-y-auto overscroll-contain sm:max-h-none sm:overflow-visible", className)}
              initial={{ y: 14, scale: 0.985 }}
              animate={{ y: 0, scale: 1, transition: { duration: 0.18 } }}
              exit={{ y: 14, scale: 0.985, transition: { duration: 0.14 } }}
              onClick={(e) => e.stopPropagation()}
            >
              {children}
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

