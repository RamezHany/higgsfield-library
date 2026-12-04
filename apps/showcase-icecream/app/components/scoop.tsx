"use client";

import type { CSSProperties } from "react";

type Tone = "cream" | "paper" | "ink" | "accent";

/** A flat, CSS-only scoop. Three stacked solids do all of the drawing. */
export function Scoop({
  tone = "cream",
  className,
  style,
}: {
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className={["scoop", `scoop--${tone}`, className].filter(Boolean).join(" ")}
      style={style}
    >
      <span className="scoop__body" />
      <span className="scoop__shade" />
      <span className="scoop__glint" />
    </span>
  );
}
