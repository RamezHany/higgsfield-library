import type { CSSProperties } from "react";

/**
 * Original vector art for the pinned three-layer shield. Scroll progress is
 * passed in as CSS variables (--spin, --sweep, --lock-scale) and as `step`, so
 * the drawing advances without any duplicated copy or ghost text.
 */
export function ShieldDiagram({
  step,
  style,
}: {
  step: number;
  style?: CSSProperties;
}) {
  const ticks = Array.from({ length: 24 }, (_, index) => index);
  const labels = ["PERIMETER", "IDENTITY", "RESPONSE"];

  return (
    <svg
      className="shield-diagram"
      viewBox="0 0 520 520"
      data-step={step}
      style={style}
      focusable="false"
      role="presentation"
      aria-hidden="true"
    >
      <line className="sd-axis" x1="12" y1="260" x2="508" y2="260" />
      <line className="sd-axis" x1="260" y1="12" x2="260" y2="508" />

      <circle className="sd-ring" cx="260" cy="260" r="236" />
      <circle
        className={`sd-ring sd-ring--dashed${step >= 1 ? " sd-ring--live" : ""}`}
        cx="260"
        cy="260"
        r="188"
      />
      <circle
        className={`sd-ring${step >= 2 ? " sd-ring--live" : ""}`}
        cx="260"
        cy="260"
        r="140"
      />

      {ticks.map((index) => (
        <line
          key={index}
          className={`sd-tick${index < step * 8 ? " sd-tick--hot" : ""}`}
          x1="260"
          y1="24"
          x2="260"
          y2={index % 6 === 0 ? 56 : 42}
          transform={`rotate(${index * 15} 260 260)`}
        />
      ))}

      <g className="sd-sweep-group">
        <line className="sd-sweep" x1="260" y1="260" x2="260" y2="24" />
        <circle className="sd-sweep-node" cx="260" cy="24" r="4" />
      </g>

      <g className="sd-core">
        <path
          className="sd-shield"
          d="M260 148 L350 188 L350 282 C350 334 311 370 260 396 C209 370 170 334 170 282 L170 188 Z"
        />
        <path
          className="sd-shield sd-shield--inner"
          d="M260 164 L336 198 L336 280 C336 324 304 354 260 378 C216 354 184 324 184 280 L184 198 Z"
        />
        <text className="sd-mono" x="260" y="276" textAnchor="middle">
          02
        </text>
        <circle className="sd-keyhole" cx="260" cy="298" r="6" />
        <path className="sd-keyhole" d="M257 302 L263 302 L265 322 L255 322 Z" />
      </g>

      <circle className="sd-node" cx="260" cy="24" r="4" />
      <circle className="sd-node" cx="496" cy="260" r="4" />
      <circle className="sd-node" cx="260" cy="496" r="4" />
      <circle className="sd-node" cx="24" cy="260" r="4" />

      {labels.map((label, index) => (
        <text
          key={label}
          className={`sd-label${index === step ? " sd-label--hot" : ""}`}
          x="24"
          y={50 + index * 22}
        >
          {String(index + 1).padStart(2, "0")} / {label}
        </text>
      ))}
      <text className="sd-label sd-label--right" x="496" y="500" textAnchor="end">
        LAYER {String(step + 1).padStart(2, "0")} OF 03
      </text>
    </svg>
  );
}
