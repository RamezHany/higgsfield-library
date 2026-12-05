import type { CSSProperties } from "react";

export type LeafTone = "ink" | "accent" | "pale";

/** Six original leaf silhouettes: one blade outline, a midrib and drawn lateral veins. */
export type LeafShape = "oval" | "lance" | "split" | "heart" | "striped" | "round";

type LeafProps = {
  tone?: LeafTone;
  shape?: LeafShape;
  className?: string;
  style?: CSSProperties;
};

const fills: Record<LeafTone, string> = {
  ink: "var(--ink)",
  accent: "var(--accent)",
  pale: "var(--canvas)",
};

const blades: Record<LeafShape, string> = {
  oval:
    "M50 8 C70 28 88 62 83 107 C79 139 64 159 50 166 C36 159 21 139 17 107 C12 62 30 28 50 8 Z",
  lance:
    "M50 6 C60 38 69 82 65 120 C62 148 55 163 50 168 C45 163 38 148 35 120 C31 82 40 38 50 6 Z",
  split:
    "M50 8 C72 24 92 56 87 100 C83 134 67 158 50 166 C33 158 17 134 13 100 C8 56 28 24 50 8 Z",
  heart:
    "M50 24 C36 6 10 16 14 52 C18 92 38 130 50 164 C62 130 82 92 86 52 C90 16 64 6 50 24 Z",
  striped:
    "M50 6 C57 44 60 102 57 162 L43 162 C40 102 43 44 50 6 Z",
  round:
    "M50 10 C75 10 90 42 88 84 C86 126 70 158 50 164 C30 158 14 126 12 84 C10 42 25 10 50 10 Z",
};

const reach: Record<LeafShape, number> = {
  oval: 26,
  lance: 12,
  split: 28,
  heart: 24,
  striped: 7,
  round: 30,
};

function LeafVeins({ shape }: { shape: LeafShape }) {
  if (shape === "striped") {
    return (
      <g className="leaf__veins">
        {[28, 48, 68, 88, 108, 128, 148].map((y) => (
          <path key={y} d={`M41 ${y} L59 ${y}`} />
        ))}
      </g>
    );
  }

  const width = reach[shape];

  return (
    <g className="leaf__veins">
      {[0, 1, 2, 3, 4, 5].map((index) => {
        const y = 38 + index * 19;
        const span = width * (1 - Math.abs(index - 2.3) / 6);
        return (
          <g key={index}>
            <path d={`M50 ${y + 9} Q ${50 + span * 0.55} ${y - 1} ${50 + span} ${y - 9}`} />
            <path d={`M50 ${y + 9} Q ${50 - span * 0.55} ${y - 1} ${50 - span} ${y - 9}`} />
          </g>
        );
      })}
      {shape === "split" && (
        <>
          <path d="M84 62 Q70 64 62 76" />
          <path d="M16 84 Q30 86 38 98" />
          <path d="M81 112 Q69 112 62 124" />
        </>
      )}
    </g>
  );
}

/** A flat, hand-drawn SVG leaf: silhouette, midrib and lateral vein texture. */
export function Leaf({ tone = "accent", shape = "oval", className, style }: LeafProps) {
  return (
    <svg
      className={["leaf", `leaf--${tone}`, `leaf--${shape}`, className].filter(Boolean).join(" ")}
      style={{ "--leaf-fill": fills[tone], ...style } as CSSProperties}
      viewBox="0 0 100 172"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <path className="leaf__blade" d={blades[shape]} fill="var(--leaf-fill)" />
      <path className="leaf__rib" d="M50 16 L50 158" />
      <LeafVeins shape={shape} />
    </svg>
  );
}
