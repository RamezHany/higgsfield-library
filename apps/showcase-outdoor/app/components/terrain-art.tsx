/**
 * Filled ridgeline drawing. Each plane can be shifted by the scroll render prop.
 * Flat fills and rules only — no gradients or glow.
 */

const INK = "var(--ink)";
const ACCENT = "var(--accent)";
const SURFACE = "var(--surface)";
const MID = "#9a9584";
const BACK = "#c4bead";

export function TerrainArt({
  back = 0,
  mid = 0,
  front = 0,
  sun = 0,
  className,
}: {
  back?: number;
  mid?: number;
  front?: number;
  sun?: number;
  className?: string;
}) {
  return (
    <div
      className={["terrain", className].filter(Boolean).join(" ")}
      aria-hidden="true"
    >
      <svg className="terrain__svg" viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice">
        <rect width="800" height="420" fill={SURFACE} />

        <circle
          cx="560"
          cy="88"
          r="42"
          fill={ACCENT}
          transform={`translate(0 ${sun})`}
        />

        <g transform={`translate(${(back / 100) * 800} 0)`}>
          <path
            d="M-80 250 L40 210 L140 240 L240 150 L340 220 L440 130 L540 200 L640 155 L740 210 L880 180 V420 H-80 Z"
            fill={BACK}
          />
          <path
            d="M240 150 L280 190 L340 220"
            fill="none"
            stroke={INK}
            strokeWidth="1"
            opacity="0.25"
          />
        </g>

        <g transform={`translate(${(mid / 100) * 800} 0)`}>
          <path
            d="M-80 300 L60 250 L180 280 L280 210 L400 270 L520 190 L640 250 L760 215 L880 260 V420 H-80 Z"
            fill={MID}
          />
          {Array.from({ length: 7 }, (_, i) => (
            <line
              key={i}
              x1={80 + i * 100}
              y1="320"
              x2={100 + i * 100}
              y2="360"
              stroke={INK}
              strokeWidth="1"
              opacity="0.2"
            />
          ))}
        </g>

        <g transform={`translate(${(front / 100) * 800} 0)`}>
          <path
            d="M-80 360 L80 300 L200 340 L340 270 L460 320 L580 275 L700 330 L880 310 V420 H-80 Z"
            fill={INK}
          />
          <path
            d="M340 270 L380 300 L420 290"
            fill="none"
            stroke={SURFACE}
            strokeWidth="1.5"
            opacity="0.35"
          />
        </g>

        <rect x="0" y="400" width="800" height="20" fill={INK} />
        <line x1="24" y1="392" x2="120" y2="392" stroke={ACCENT} strokeWidth="2" />
      </svg>
    </div>
  );
}
