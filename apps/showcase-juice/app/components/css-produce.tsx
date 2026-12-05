import type { CSSProperties } from "react";

type Kind = "citrus" | "ginger" | "green";

type ProduceProps = {
  kind: Kind;
  className?: string;
  style?: CSSProperties;
};

/**
 * Blend produce drawn in the same technical line weight as the press diagram:
 * 2px ink strokes, registration marks, and one flat fill colour each.
 */
export function Produce({ kind, className, style }: ProduceProps) {
  return (
    <div
      className={["produce", `produce--${kind}`, className].filter(Boolean).join(" ")}
      style={style}
      aria-hidden="true"
    >
      <svg
        className="produce__svg"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
      >
        <g stroke="var(--ink)" strokeWidth="1" fill="none">
          <path d="M12 18 H24 M18 12 V24 M176 18 H188 M182 12 V24" />
          <path d="M12 182 H24 M18 176 V188 M176 182 H188 M182 176 V188" />
        </g>

        {kind === "citrus" && (
          <g stroke="var(--ink)" strokeWidth="2" fill="none">
            <circle cx="100" cy="100" r="62" fill="var(--accent)" />
            {Array.from({ length: 8 }, (_, index) => (
              <path
                key={index}
                d="M100 100 L100 44"
                transform={`rotate(${index * 45} 100 100)`}
                strokeWidth="1.5"
              />
            ))}
            <circle cx="100" cy="100" r="8" fill="var(--cream)" />
            <circle cx="100" cy="100" r="62" />
            <path d="M38 100 H162 M100 38 V162" strokeWidth="1" strokeOpacity="0.35" />
          </g>
        )}

        {kind === "ginger" && (
          <g stroke="var(--ink)" strokeWidth="2" fill="none">
            <path
              d="M48 118
                 C40 92 58 72 78 78
                 C86 52 118 48 128 74
                 C152 66 172 86 164 108
                 C178 128 164 152 138 148
                 C118 164 86 158 74 138
                 C56 146 42 136 48 118 Z"
              fill="var(--paper)"
            />
            <path d="M78 96 C86 88 98 90 104 100" strokeWidth="1.5" />
            <path d="M118 92 C126 86 140 92 144 104" strokeWidth="1.5" />
            <path d="M96 128 C108 122 122 128 128 138" strokeWidth="1.5" />
            <circle cx="86" cy="86" r="4" fill="var(--accent)" stroke="none" />
            <path d="M42 156 H158 M42 152 V160 M158 152 V160" strokeWidth="1" />
            <text
              x="100"
              y="174"
              textAnchor="middle"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 9,
                letterSpacing: "0.1em",
                fill: "var(--ink)",
              }}
            >
              ROOT / CUT FRESH
            </text>
          </g>
        )}

        {kind === "green" && (
          <g stroke="var(--ink)" strokeWidth="2" fill="none">
            <path d="M100 28 V168" />
            <path
              d="M100 52
                 C72 40 48 58 52 78
                 C56 98 78 102 100 88 Z"
              fill="#c5d4a8"
            />
            <path
              d="M100 88
                 C128 74 156 92 150 112
                 C144 132 122 134 100 118 Z"
              fill="#c5d4a8"
            />
            <path
              d="M100 122
                 C76 134 58 154 70 166
                 C82 176 96 168 100 152 Z"
              fill="#c5d4a8"
            />
            <path d="M100 52 C86 62 78 78 82 90" strokeWidth="1.5" />
            <path d="M100 88 C114 98 128 110 136 120" strokeWidth="1.5" />
            <path d="M100 122 C90 136 82 148 84 158" strokeWidth="1.5" />
            <circle cx="100" cy="28" r="4" fill="var(--accent)" stroke="none" />
          </g>
        )}
      </svg>
    </div>
  );
}
