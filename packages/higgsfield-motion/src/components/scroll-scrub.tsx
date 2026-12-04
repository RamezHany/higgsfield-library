"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  useScrollProgress,
  type ScrollAnchor,
} from "../hooks/use-scroll-progress.js";

export interface ScrollScrubProps {
  /** Receives progress from 0 to 1 on every scroll frame. */
  children: (progress: number) => ReactNode;
  start?: ScrollAnchor;
  end?: ScrollAnchor;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Headless wrapper that maps viewport travel to a render prop and a CSS variable. */
export function ScrollScrub({
  children,
  start,
  end,
  disabled,
  className,
  style,
}: ScrollScrubProps) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>({
    start,
    end,
    disabled,
  });

  return (
    <div
      ref={ref}
      className={className}
      style={{ ...style, "--hf-progress": progress } as CSSProperties}
    >
      {children(progress)}
    </div>
  );
}
