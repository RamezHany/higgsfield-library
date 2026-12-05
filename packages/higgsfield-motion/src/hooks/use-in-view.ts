"use client";

import { useEffect, useState } from "react";

export interface InViewOptions {
  /** IntersectionObserver threshold. Defaults to 0 (any pixel). */
  threshold?: number | number[];
  /** IntersectionObserver root margin. Defaults to "0px". */
  rootMargin?: string;
  /** Stop observing after the first entry. Defaults to true. */
  once?: boolean;
  /**
   * Force visible after this many ms so clip-path / observer deadlocks
   * and late hydration cannot leave content hidden forever. Defaults to 1200.
   * Set 0 to disable.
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

function thresholdMet(
  ratio: number,
  threshold: number | number[],
): boolean {
  const min = Array.isArray(threshold)
    ? Math.min(...threshold.map((value) => Number(value) || 0))
    : Number(threshold) || 0;
  return ratio >= min;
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
    threshold = 0,
    rootMargin = "0px",
    once = true,
    safetyTimeoutMs = 1200,
  } = options;
  const [element, setElement] = useState<T | null>(null);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (!element) return;

    let cancelled = false;
    let observer: IntersectionObserver | undefined;
    let safetyTimer: ReturnType<typeof setTimeout> | undefined;
    let listening = false;

    const stopListening = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", onScrollCheck);
      window.removeEventListener("resize", onScrollCheck);
    };

    const reveal = () => {
      if (cancelled) return;
      setInView(true);
      setHasEntered(true);
      if (once) {
        observer?.disconnect();
        observer = undefined;
        if (safetyTimer !== undefined) {
          clearTimeout(safetyTimer);
          safetyTimer = undefined;
        }
        stopListening();
      }
    };

    const onScrollCheck = () => {
      if (thresholdMet(layoutRatioInViewport(element), threshold)) {
        reveal();
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      reveal();
      return () => {
        cancelled = true;
      };
    }

    // Immediate layout check: if already on screen, do not wait for IO.
    if (thresholdMet(layoutRatioInViewport(element), threshold)) {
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

    // Fast programmatic scrolls can skip IO records; re-check on scroll/resize.
    listening = true;
    window.addEventListener("scroll", onScrollCheck, { passive: true });
    window.addEventListener("resize", onScrollCheck);

    // Always arm safety so late hydration / skipped IO cannot strand content.
    if (safetyTimeoutMs > 0) {
      safetyTimer = setTimeout(() => {
        reveal();
      }, safetyTimeoutMs);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (safetyTimer !== undefined) clearTimeout(safetyTimer);
      stopListening();
    };
  }, [element, threshold, rootMargin, once, safetyTimeoutMs]);

  return { ref: setElement, inView, hasEntered };
}
