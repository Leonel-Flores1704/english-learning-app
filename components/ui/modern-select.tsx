"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

export type ModernSelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type ModernSelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: ModernSelectOption[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  buttonClassName?: string;
  menuClassName?: string;
  optionClassName?: string;
};

const menuMotion = {
  initial: { opacity: 0, y: -8, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -6, scale: 0.98 },
};

export function ModernSelect({
  value,
  onChange,
  options,
  placeholder = "Seleccionar",
  disabled = false,
  className,
  buttonClassName,
  menuClassName,
  optionClassName,
}: ModernSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedOption = useMemo(() => options.find((option) => option.value === value) ?? null, [options, value]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (target && rootRef.current && !rootRef.current.contains(target)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleSelect = (nextValue: string) => {
    onChange(nextValue);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          "group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium text-white transition-all outline-none",
          "bg-[rgba(15,23,42,0.84)] border-[rgba(59,130,246,0.20)] shadow-[0_10px_30px_rgba(0,0,0,0.24)]",
          "hover:border-[rgba(96,165,250,0.45)] hover:bg-[rgba(15,23,42,0.92)]",
          "focus-visible:border-[rgba(96,165,250,0.60)] focus-visible:ring-2 focus-visible:ring-sky-400/20",
          "disabled:cursor-not-allowed disabled:opacity-60",
          buttonClassName
        )}
      >
        <span className={cn("truncate", !selectedOption && "text-zinc-400")}>{selectedOption?.label ?? placeholder}</span>
        <ChevronDown
          size={18}
          className={cn(
            "shrink-0 text-sky-200/80 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="listbox"
            variants={menuMotion}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute left-0 right-0 top-[calc(100%+10px)] z-50 overflow-hidden rounded-2xl border border-white/10",
              "bg-[#273342] shadow-[0_24px_60px_rgba(0,0,0,0.48)] backdrop-blur-xl",
              menuClassName
            )}
          >
            <div className="max-h-72 overflow-y-auto py-1">
              {options.map((option) => {
                const isSelected = option.value === value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={option.disabled}
                    onClick={() => handleSelect(option.value)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm text-zinc-100 transition-colors",
                      "hover:bg-[rgba(59,130,246,0.16)] hover:text-white",
                      "disabled:cursor-not-allowed disabled:opacity-50",
                      isSelected && "bg-[rgba(59,130,246,0.24)] text-white",
                      optionClassName
                    )}
                  >
                    <span className="truncate font-medium">{option.label}</span>
                    {isSelected ? <Check size={16} className="shrink-0 text-sky-300" /> : null}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
