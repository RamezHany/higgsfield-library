"use client";

import { useEffect, useState } from "react";

export interface InViewOptions {
  /** IntersectionObserver threshold. Defaults to 0.2. */
  threshold?: number;
  /** IntersectionObserver root margin. Defaults to "0px". */
  rootMargin?: string;
  /** Stop observing after the first entry. Defaults to true. */
  once?: boolean;
  /**
   * Force visible after this many ms so clip-path / observer deadlocks
   * cannot leave content hidden forever. Defaults to 1500. Set 0 to disable.
   */
  safetyTimeoutMs?: number;
}

function layoutRatioInViewport(element: Element): number {
  const rect = element.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const vw = window.innerWidth || document.documentElement.clientWidth;
  const visibleHeight = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
  const visibleWidth = Math.min(rect.right, vw) - Math.max(rect.left, 0);
  if (visibleHeight <= 0 || visibleWidth <= 0) return 0;
  const area = Math.max(rect.height * rect.width, 1);
  return (visibleHeight * visibleWidth) / area;
}

/** Fires when an element enters the viewport. Falls back to visible without IntersectionObserver. */
export function useInView<T extends Element = HTMLElement>(
  options: InViewOptions = {},
): {
  ref: (node: T | null) => void;
  inView: boolean;
  hasEntered: boolean;
} {
  const {
    threshold = 0.2,
    rootMargin = "0px",
    once = true,
    safetyTimeoutMs = 1500,
  } = options;
  const [element, setElement] = useState<T | null>(null);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (!element) return;

    let cancelled = false;
    let observer: IntersectionObserver | undefined;
    let safetyTimer: ReturnType<typeof setTimeout> | undefined;

    const reveal = () => {
      if (cancelled) return;
      setInView(true);
      setHasEntered(true);
      if (once) {
        observer?.disconnect();
        if (safetyTimer !== undefined) {
          clearTimeout(safetyTimer);
          safetyTimer = undefined;
        }
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      reveal();
      return () => {
        cancelled = true;
      };
    }

    // Immediate layout check: if already on screen, do not wait for IO.
    if (layoutRatioInViewport(element) >= threshold) {
      reveal();
      if (once) {
        return () => {
          cancelled = true;
        };
      }
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          reveal();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);

    if (safetyTimeoutMs > 0) {
      safetyTimer = setTimeout(() => {
        reveal();
      }, safetyTimeoutMs);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (safetyTimer !== undefined) clearTimeout(safetyTimer);
    };
  }, [element, threshold, rootMargin, once, safetyTimeoutMs]);

  return { ref: setElement, inView, hasEntered };
}
