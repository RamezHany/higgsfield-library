import type { CSSProperties } from "react";

type BottleArtProps = {
  number: string;
  name: string;
  subtitle: string;
  kind: "citrus" | "ginger" | "green";
  tone: "orange" | "paper" | "ink";
};

const mono: CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 11,
  letterSpacing: "0.08em",
  fill: "var(--ink)",
};

const micro: CSSProperties = { ...mono, fontSize: 10 };

const display: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: 15,
  letterSpacing: "-0.04em",
};

/** Original vector bottle label drawing — solid shapes and hard strokes only. */
export function BottleArt({ number, name, subtitle, kind, tone }: BottleArtProps) {
  const gridId = `juice-grid-${number}`;
  const clipId = `juice-bottle-${number}`;
  const ingredients = subtitle.split(" · ");

  return (
    <svg
      className={`bottle-art bottle-art--${tone}`}
      viewBox="0 0 300 400"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
    >
      <defs>
        <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 H0 V24" fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
        </pattern>
        <clipPath id={clipId}>
          <path d="M104 100 Q104 76 136 74 L164 74 Q196 76 196 100 V338 Q196 350 184 350 H116 Q104 350 104 338 Z" />
        </clipPath>
      </defs>

      <rect width="300" height="400" fill={`url(#${gridId})`} />
      <g stroke="var(--ink)" strokeWidth="1">
        <path d="M12 18 H24 M18 12 V24 M276 18 H288 M282 12 V24" />
        <path d="M12 376 H24 M18 370 V382 M276 376 H288 M282 370 V382" />
      </g>
      <text
        x="150"
        y="166"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-display)", fontSize: 150, fill: "var(--ink)", opacity: 0.05 }}
      >
        {number}
      </text>
      <text x="150" y="30" textAnchor="middle" style={micro}>
        BOTTLED WITHIN THE HOUR
      </text>

      {/* vertical dimension */}
      <path d="M42 74 V350 M38 74 H46 M38 350 H46" stroke="var(--ink)" strokeWidth="1" />
      <text
        x="30"
        y="212"
        textAnchor="middle"
        transform="rotate(-90 30 212)"
        style={micro}
      >
        300 ML / ONE SERVING
      </text>

      {/* cap and neck */}
      <rect x="128" y="42" width="44" height="16" fill="var(--ink)" />
      <g stroke="var(--cream)" strokeWidth="1">
        {Array.from({ length: 7 }, (_, index) => (
          <path key={index} d={`M${133 + index * 6} 42 V58`} />
        ))}
      </g>
      <rect x="136" y="58" width="28" height="18" fill="var(--fill)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M136 64 H164" stroke="var(--ink)" strokeWidth="1" />

      {/* body, liquid and glass highlights */}
      <path
        d="M104 100 Q104 76 136 74 L164 74 Q196 76 196 100 V338 Q196 350 184 350 H116 Q104 350 104 338 Z"
        fill="var(--fill)"
        stroke="var(--ink)"
        strokeWidth="2"
      />
      <g clipPath={`url(#${clipId})`}>
        <path d="M118 80 V350 M182 80 V350" stroke="var(--ink)" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M104 124 H196 M104 332 H196" stroke="var(--ink)" strokeOpacity="0.4" strokeWidth="1" />
      </g>

      {/* paper label with a drawing of the blend's produce */}
      <rect x="116" y="138" width="68" height="124" fill="var(--label)" stroke="var(--ink)" strokeWidth="2" />
      <g fill="var(--label-ink)" stroke="var(--label-ink)">
        {kind === "citrus" && (
          <g transform="translate(150 188)">
            <circle r="18" fill="none" strokeWidth="2" />
            {Array.from({ length: 8 }, (_, index) => (
              <path
                key={index}
                d="M0 0 L0 -16"
                strokeWidth="1.5"
                transform={`rotate(${index * 45})`}
              />
            ))}
            <circle r="3" />
          </g>
        )}
        {kind === "ginger" && (
          <g transform="translate(150 188)">
            <path d="M-20 6 Q-22 -8 -8 -12 Q-2 -22 8 -14 Q22 -12 20 2 Q22 14 6 14 Q-6 18 -20 6 Z" fill="none" strokeWidth="2" />
            <circle cx="-10" cy="-10" r="5" fill="none" strokeWidth="1.5" />
            <circle cx="9" cy="-12" r="6" fill="none" strokeWidth="1.5" />
            <circle cx="13" cy="7" r="4" fill="none" strokeWidth="1.5" />
          </g>
        )}
        {kind === "green" && (
          <g transform="translate(150 188)" fill="none" strokeWidth="2">
            <path d="M0 -20 V18" />
            <path d="M0 -6 Q-20 -16 -18 -2 Q-16 8 0 -6 Z" />
            <path d="M0 2 Q20 -8 18 6 Q16 14 0 2 Z" />
            <path d="M0 10 Q-14 18 -10 24 Q-4 26 0 10 Z" />
          </g>
        )}
      </g>
      <text x="150" y="158" textAnchor="middle" style={{ ...micro, fill: "var(--label-ink)" }}>
        PULP / {number}
      </text>
      <text x="150" y="232" textAnchor="middle" style={{ ...display, fill: "var(--label-ink)" }}>
        {name}
      </text>
      <text x="150" y="246" textAnchor="middle" style={{ ...micro, fill: "var(--label-ink)" }}>
        {ingredients[0]}
      </text>
      {ingredients.slice(1).map((line, index) => (
        <text
          key={line}
          x="150"
          y={257 + index * 10}
          textAnchor="middle"
          style={{ ...micro, fill: "var(--label-ink)" }}
        >
          {line}
        </text>
      ))}
      <g stroke="var(--label-ink)" strokeWidth="1">
        {Array.from({ length: 11 }, (_, index) => (
          <path key={index} d={`M${124 + index * 4} 274 V286`} />
        ))}
      </g>
      <text x="150" y="296" textAnchor="middle" style={{ ...micro, fill: "var(--label-ink)" }}>
        100% FRUIT
      </text>

      {/* cap-date stamp and bottom dimension */}
      <circle cx="222" cy="80" r="19" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
      <text x="222" y="84" textAnchor="middle" style={mono}>48H</text>
      <path d="M104 366 H196 M104 362 V370 M196 362 V370" stroke="var(--ink)" strokeWidth="1" />
      <text x="150" y="362" textAnchor="middle" style={micro}>300 ML</text>
      <text x="256" y="350" textAnchor="end" style={micro}>DATE ON CAP</text>
    </svg>
  );
}
