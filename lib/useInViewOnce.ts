"use client";

import { useEffect, useState, type RefObject } from "react";

type UseInViewOnceOptions = {
  rootMargin?: string;
  threshold?: number | number[];
};

export function useInViewOnce<T extends Element>(
  ref: RefObject<T | null>,
  { rootMargin = "0px 0px -10% 0px", threshold = 0.15 }: UseInViewOnceOptions = {}
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (inView) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, ref, rootMargin, threshold]);

  return inView;
}
