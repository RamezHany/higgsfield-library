import type { CSSProperties } from "react";

export type LeafTone = "ink" | "accent" | "pale";

/** Six original leaf silhouettes with petiole, midrib and curved lateral veins. */
export type LeafShape = "oval" | "lance" | "split" | "heart" | "striped" | "round";

type LeafProps = {
  tone?: LeafTone;
  shape?: LeafShape;
  className?: string;
  style?: CSSProperties;
  /** When true, draw a curved petiole stub under the blade. */
  withPetiole?: boolean;
};

const fills: Record<LeafTone, string> = {
  ink: "var(--ink)",
  accent: "var(--accent)",
  pale: "var(--canvas)",
};

/** Blade outlines — slightly asymmetric so they read as drawn, not stamped. */
const blades: Record<LeafShape, string> = {
  oval:
    "M50 22 C72 34 90 68 84 112 C80 144 64 162 50 168 C36 162 20 144 16 112 C10 68 28 34 50 22 Z",
  lance:
    "M50 18 C62 42 72 86 66 124 C62 150 54 164 50 170 C46 164 38 150 34 124 C28 86 38 42 50 18 Z",
  split:
    "M50 20 C74 32 96 64 90 108 C86 140 68 160 50 168 C32 160 14 140 10 108 C4 64 26 32 50 20 Z",
  heart:
    "M50 36 C38 18 12 26 16 58 C20 96 40 132 50 168 C60 132 80 96 84 58 C88 26 62 18 50 36 Z",
  striped:
    "M50 18 C58 52 62 110 58 164 L42 164 C38 110 42 52 50 18 Z",
  round:
    "M50 24 C76 24 92 54 90 94 C88 134 70 162 50 168 C30 162 12 134 10 94 C8 54 24 24 50 24 Z",
};

const reach: Record<LeafShape, number> = {
  oval: 24,
  lance: 11,
  split: 26,
  heart: 22,
  striped: 6,
  round: 28,
};

function LeafVeins({ shape }: { shape: LeafShape }) {
  if (shape === "striped") {
    return (
      <g className="leaf__veins">
        {[36, 56, 76, 96, 116, 136, 152].map((y) => (
          <path key={y} d={`M43 ${y} Q50 ${y - 2} 57 ${y}`} />
        ))}
      </g>
    );
  }

  const width = reach[shape];

  return (
    <g className="leaf__veins">
      {[0, 1, 2, 3, 4, 5].map((index) => {
        const y = 48 + index * 18;
        const span = width * (1 - Math.abs(index - 2.4) / 6.5);
        const lift = 6 + (index % 2) * 2;
        return (
          <g key={index}>
            <path d={`M50 ${y + 6} Q ${50 + span * 0.5} ${y - lift * 0.2} ${50 + span} ${y - lift}`} />
            <path d={`M50 ${y + 6} Q ${50 - span * 0.5} ${y - lift * 0.2} ${50 - span} ${y - lift}`} />
          </g>
        );
      })}
      {shape === "split" && (
        <>
          <path d="M82 70 Q68 74 60 88" />
          <path d="M18 92 Q32 96 40 110" />
          <path d="M78 118 Q66 120 58 132" />
          <path d="M70 54 Q62 58 56 68" />
        </>
      )}
    </g>
  );
}

/** A flat, hand-drawn SVG leaf: petiole, silhouette, midrib and curved veins. */
export function Leaf({
  tone = "accent",
  shape = "oval",
  className,
  style,
  withPetiole = true,
}: LeafProps) {
  return (
    <svg
      className={["leaf", `leaf--${tone}`, `leaf--${shape}`, className].filter(Boolean).join(" ")}
      style={{ "--leaf-fill": fills[tone], ...style } as CSSProperties}
      viewBox="0 0 100 188"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      {withPetiole ? (
        <path
          className="leaf__petiole"
          d="M50 186 C48 172 47 158 50 146"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ) : null}
      <path className="leaf__blade" d={blades[shape]} fill="var(--leaf-fill)" />
      <path className="leaf__rib" d="M50 28 C51 70 51 120 50 160" />
      <LeafVeins shape={shape} />
    </svg>
  );
}
