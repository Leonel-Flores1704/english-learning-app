"use client";

import { useCallback, useRef } from "react";

export function useRowEntrance() {
  const observer = useRef<IntersectionObserver | null>(null);

  return useCallback((row: HTMLElement | null) => {
    if (!row || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    observer.current ??= new IntersectionObserver((entries, activeObserver) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("list-row-pending");
          activeObserver.unobserve(entry.target);
        }
      }
    }, { threshold: 0.15, rootMargin: "0px 0px -32px 0px" });
    const activeObserver = observer.current;
    row.classList.add("list-row-reveal", "list-row-pending");
    activeObserver.observe(row);
    return () => {
      activeObserver.unobserve(row);
      row.classList.remove("list-row-reveal", "list-row-pending");
    };
  }, []);
}
