import { Reveal } from "@higgsfield/motion";
import type { CSSProperties } from "react";

type Tub = {
  number: string;
  name: string;
  detail: string;
  churn: string;
  fill: string;
  ink: string;
  accent?: boolean;
};

const tubs: Tub[] = [
  {
    number: "01",
    name: "MILK & SALT",
    detail: "Sea salt, no flavouring.",
    churn: "06:00",
    fill: "#fff8ec",
    ink: "#131210",
  },
  {
    number: "02",
    name: "RASPBERRY",
    detail: "18% ripened fruit.",
    churn: "06:00",
    fill: "#c12748",
    ink: "#f4efe3",
    accent: true,
  },
  {
    number: "03",
    name: "PISTACHIO",
    detail: "Roasted in house.",
    churn: "14:00",
    fill: "#8fa56a",
    ink: "#131210",
  },
  {
    number: "04",
    name: "BUTTERMILK",
    detail: "Cultured, sharp finish.",
    churn: "14:00",
    fill: "#efe3b8",
    ink: "#131210",
  },
  {
    number: "05",
    name: "BITTER CHOCOLATE",
    detail: "72% cacao, ground cold.",
    churn: "14:00",
    fill: "#3a2618",
    ink: "#f4efe3",
  },
];

const labelType: CSSProperties = {
  fontFamily: "var(--font-mono), ui-monospace, monospace",
  letterSpacing: "0.1em",
};

/** Five clean pint illustrations with legible on-label type — solid SVG, no black clip plates. */
export function TubLabels() {
  return (
    <div className="tubs__grid">
      {tubs.map((tub, index) => (
        <Reveal
          as="article"
          key={tub.number}
          className="tubs__cell"
          variant="up"
          delay={index * 70}
        >
          <PintArt tub={tub} />
        </Reveal>
      ))}
    </div>
  );
}

function wrapWords(text: string, maxChars: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function PintArt({ tub }: { tub: Tub }) {
  const nameLines = wrapWords(tub.name, 11);
  const detailLines = wrapWords(tub.detail, 18);
  const titleSize = nameLines.some((line) => line.length > 10) ? 14 : 17;
  const nameStart = 158 - ((nameLines.length - 1) * (titleSize + 2)) / 2;

  return (
    <svg
      className="pint"
      viewBox="0 0 200 320"
      role="img"
      aria-label={`${tub.name} pint label, churned ${tub.churn}`}
    >
      <rect x="28" y="18" width="144" height="22" rx="4" fill="var(--ink)" />
      <rect x="36" y="12" width="128" height="10" rx="3" fill="#2a2722" />
      <path
        d="M40 40 H160 L148 300 H52 Z"
        fill="var(--paper)"
        stroke="var(--ink)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect
        x="54"
        y="68"
        width="92"
        height="200"
        fill={tub.fill}
        stroke={tub.accent ? "var(--accent)" : "var(--ink)"}
        strokeWidth={tub.accent ? 2 : 1.5}
      />
      <text
        x="100"
        y="92"
        textAnchor="middle"
        fill={tub.ink}
        style={{ ...labelType, fontSize: 11 }}
      >
        COLD / 5
      </text>
      <text
        x="100"
        y="110"
        textAnchor="middle"
        fill={tub.ink}
        opacity={0.7}
        style={{ ...labelType, fontSize: 10 }}
      >
        {tub.number} / 05
      </text>
      <line
        x1="68"
        y1="124"
        x2="132"
        y2="124"
        stroke={tub.ink}
        strokeWidth="1"
        opacity="0.45"
      />
      {nameLines.map((line, i) => (
        <text
          key={line}
          x="100"
          y={nameStart + i * (titleSize + 2)}
          textAnchor="middle"
          fill={tub.ink}
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontSize: titleSize,
            fontWeight: 700,
            letterSpacing: "-0.03em",
          }}
        >
          {line}
        </text>
      ))}
      {detailLines.map((line, i) => (
        <text
          key={line}
          x="100"
          y={214 + i * 14}
          textAnchor="middle"
          fill={tub.ink}
          opacity={0.92}
          style={{
            fontFamily: "var(--font-text), Arial, sans-serif",
            fontSize: 11,
          }}
        >
          {line}
        </text>
      ))}
      <text
        x="100"
        y="250"
        textAnchor="middle"
        fill={tub.ink}
        style={{ ...labelType, fontSize: 10 }}
      >
        4% BUTTERFAT
      </text>
      <text
        x="100"
        y="266"
        textAnchor="middle"
        fill={tub.ink}
        style={{ ...labelType, fontSize: 10 }}
      >
        CHURN {tub.churn}
      </text>
      <line x1="52" y1="308" x2="148" y2="308" stroke="var(--ink)" strokeWidth="1.5" />
    </svg>
  );
}
