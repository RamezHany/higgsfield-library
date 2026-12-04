"use client";

import { useEffect, useState } from "react";

export interface InViewOptions {
  /** IntersectionObserver threshold. Defaults to 0.2. */
  threshold?: number;
  /** IntersectionObserver root margin. Defaults to "0px". */
  rootMargin?: string;
  /** Stop observing after the first entry. Defaults to true. */
  once?: boolean;
}

/** Fires when an element enters the viewport. Falls back to visible without IntersectionObserver. */
export function useInView<T extends Element = HTMLElement>(
  options: InViewOptions = {},
): {
  ref: (node: T | null) => void;
  inView: boolean;
  hasEntered: boolean;
} {
  const { threshold = 0.2, rootMargin = "0px", once = true } = options;
  const [element, setElement] = useState<T | null>(null);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          setHasEntered(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [element, threshold, rootMargin, once]);

  return { ref: setElement, inView, hasEntered };
}
