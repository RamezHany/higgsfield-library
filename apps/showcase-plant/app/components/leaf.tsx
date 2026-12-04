import type { CSSProperties } from "react";

export type LeafTone = "ink" | "accent" | "pale";

type LeafProps = {
  tone?: LeafTone;
  className?: string;
  style?: CSSProperties;
};

const fills: Record<LeafTone, string> = {
  ink: "var(--ink)",
  accent: "var(--accent)",
  pale: "var(--canvas)",
};

/** A flat, CSS-only leaf: one clipped blade and a single hairline vein. */
export function Leaf({ tone = "accent", className, style }: LeafProps) {
  return (
    <span
      className={["leaf", `leaf--${tone}`, className].filter(Boolean).join(" ")}
      style={{ "--leaf-fill": fills[tone], ...style } as CSSProperties}
      aria-hidden="true"
    >
      <span className="leaf__blade" />
      <span className="leaf__vein" />
    </span>
  );
}
