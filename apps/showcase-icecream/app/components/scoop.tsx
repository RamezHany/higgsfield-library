"use client";

import type { CSSProperties } from "react";

export type ScoopFlavour =
  | "milk"
  | "raspberry"
  | "pistachio"
  | "buttermilk"
  | "chocolate";

const FLAVOUR_FILL: Record<ScoopFlavour, string> = {
  milk: "#fff8ec",
  raspberry: "#c12748",
  pistachio: "#8fa56a",
  buttermilk: "#efe3b8",
  chocolate: "#3a2618",
};

/** Filled SVG scoop with drip and soft highlight — not a plain CSS circle. */
export function Scoop({
  flavour = "milk",
  className,
  style,
}: {
  flavour?: ScoopFlavour;
  className?: string;
  style?: CSSProperties;
}) {
  const fill = FLAVOUR_FILL[flavour];
  const dark = flavour === "chocolate" || flavour === "raspberry";

  return (
    <span
      aria-hidden="true"
      className={["scoop", `scoop--${flavour}`, className].filter(Boolean).join(" ")}
      style={style}
    >
      <svg viewBox="0 0 120 130" focusable="false" role="presentation">
        <ellipse cx="60" cy="58" rx="52" ry="48" fill={fill} stroke="var(--ink)" strokeWidth="1.5" />
        <path
          d="M28 78 C34 94 38 108 36 118 C42 108 48 96 52 82"
          fill={fill}
          stroke="var(--ink)"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M64 86 C68 100 70 112 68 122 C74 112 78 102 80 90"
          fill={fill}
          stroke="var(--ink)"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <ellipse
          cx="42"
          cy="38"
          rx="12"
          ry="8"
          fill={dark ? "rgba(244,239,227,0.28)" : "rgba(255,255,255,0.55)"}
        />
        <path
          d="M18 62 Q60 78 102 58"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1"
          opacity="0.28"
        />
      </svg>
    </span>
  );
}
