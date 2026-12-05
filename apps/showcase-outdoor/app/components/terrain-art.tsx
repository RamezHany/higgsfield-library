/**
 * Stage-aware ridgeline drawing. Trailhead / ridge / camp each redraw the
 * ground plane and place kit in the scene — not the same three layers forever.
 * Flat fills and rules only — no gradients or glow.
 */

const INK = "var(--ink)";
const ACCENT = "var(--accent)";
const SURFACE = "var(--surface)";
const MID = "#9a9584";
const BACK = "#c4bead";
const PLATE = "var(--plate)";

export type TerrainStage = "TRAILHEAD" | "RIDGE" | "CAMP";

export function TerrainArt({
  stage = "TRAILHEAD",
  back = 0,
  mid = 0,
  front = 0,
  sun = 0,
  className,
}: {
  stage?: TerrainStage;
  back?: number;
  mid?: number;
  front?: number;
  sun?: number;
  className?: string;
}) {
  const sunY = stage === "CAMP" ? 118 : stage === "RIDGE" ? 72 : 88;
  const sunR = stage === "CAMP" ? 28 : 42;

  return (
    <div
      className={["terrain", className].filter(Boolean).join(" ")}
      aria-hidden="true"
    >
      <svg className="terrain__svg" viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice">
        <rect width="800" height="420" fill={SURFACE} />

        <circle
          cx={stage === "TRAILHEAD" ? 620 : stage === "RIDGE" ? 520 : 140}
          cy={sunY}
          r={sunR}
          fill={ACCENT}
          transform={`translate(0 ${sun})`}
        />

        {/* Far plane — varies by stage */}
        <g transform={`translate(${(back / 100) * 800} 0)`}>
          {stage === "TRAILHEAD" ? (
            <path
              d="M-80 270 L80 230 L180 255 L300 190 L420 245 L560 175 L700 230 L880 200 V420 H-80 Z"
              fill={BACK}
            />
          ) : stage === "RIDGE" ? (
            <path
              d="M-80 220 L60 160 L160 210 L280 90 L400 180 L520 70 L640 160 L760 100 L880 150 V420 H-80 Z"
              fill={BACK}
            />
          ) : (
            <path
              d="M-80 250 L120 220 L260 245 L400 210 L560 240 L720 215 L880 235 V420 H-80 Z"
              fill={BACK}
            />
          )}
        </g>

        {/* Mid plane */}
        <g transform={`translate(${(mid / 100) * 800} 0)`}>
          {stage === "TRAILHEAD" ? (
            <>
              <path
                d="M-80 320 L100 280 L220 310 L360 250 L500 300 L660 270 L880 300 V420 H-80 Z"
                fill={MID}
              />
              {/* Trail switchbacks */}
              <path
                d="M120 340 C180 320, 220 350, 280 330 S360 350, 420 325 S500 355, 560 330"
                fill="none"
                stroke={INK}
                strokeWidth="2"
                opacity="0.45"
              />
              <circle cx="160" cy="336" r="4" fill={ACCENT} />
            </>
          ) : stage === "RIDGE" ? (
            <>
              <path
                d="M-80 300 L80 240 L200 280 L340 170 L480 250 L620 150 L760 230 L880 190 V420 H-80 Z"
                fill={MID}
              />
              <path
                d="M340 170 L380 210 L420 195 L460 230"
                fill="none"
                stroke={INK}
                strokeWidth="1.5"
                opacity="0.35"
              />
              {/* Climber mark on ridge */}
              <g transform="translate(470 198)">
                <line x1="0" y1="0" x2="0" y2="22" stroke={INK} strokeWidth="2" />
                <circle cx="0" cy="-4" r="4" fill={INK} />
              </g>
            </>
          ) : (
            <>
              <path
                d="M-80 310 L140 285 L300 305 L460 275 L620 300 L880 280 V420 H-80 Z"
                fill={MID}
              />
              {/* Tree silhouettes at camp */}
              {[180, 260, 620, 700].map((x) => (
                <g key={x}>
                  <line x1={x} y1="300" x2={x} y2="340" stroke={INK} strokeWidth="2" />
                  <path
                    d={`M${x} 250 L${x - 18} 300 L${x + 18} 300 Z`}
                    fill={INK}
                    opacity="0.55"
                  />
                </g>
              ))}
            </>
          )}
        </g>

        {/* Foreground + gear in scene */}
        <g transform={`translate(${(front / 100) * 800} 0)`}>
          {stage === "TRAILHEAD" ? (
            <>
              <path
                d="M-80 370 L100 330 L240 360 L400 300 L560 350 L720 320 L880 350 V420 H-80 Z"
                fill={INK}
              />
              {/* Pack leaning at trailhead */}
              <g transform="translate(96 292)">
                <rect x="0" y="8" width="36" height="52" fill={PLATE} stroke={ACCENT} strokeWidth="1.5" />
                <path d="M4 8 H32 L36 20 H0 Z" fill={ACCENT} />
                <rect x="12" y="28" width="12" height="8" fill={INK} />
              </g>
            </>
          ) : stage === "RIDGE" ? (
            <>
              <path
                d="M-80 360 L120 300 L280 340 L420 250 L580 320 L740 280 L880 310 V420 H-80 Z"
                fill={INK}
              />
              <path
                d="M420 250 L460 285 L500 270"
                fill="none"
                stroke={SURFACE}
                strokeWidth="1.5"
                opacity="0.4"
              />
              {/* Trekking poles planted */}
              <line x1="620" y1="250" x2="640" y2="360" stroke={ACCENT} strokeWidth="2.5" />
              <line x1="648" y1="248" x2="668" y2="360" stroke={ACCENT} strokeWidth="2.5" />
            </>
          ) : (
            <>
              <path
                d="M-80 365 L160 340 L340 360 L520 335 L700 355 L880 340 V420 H-80 Z"
                fill={INK}
              />
              {/* Tent at camp */}
              <g transform="translate(300 278)">
                <path d="M0 70 L90 8 L180 70 Z" fill={PLATE} stroke={ACCENT} strokeWidth="2" />
                <line x1="90" y1="8" x2="90" y2="70" stroke={INK} strokeWidth="1.5" />
                <path d="M40 70 L90 30 L140 70" fill="none" stroke={INK} strokeWidth="1" opacity="0.5" />
              </g>
              {/* Cook stove */}
              <g transform="translate(520 330)">
                <rect x="0" y="10" width="28" height="18" fill={PLATE} stroke={ACCENT} strokeWidth="1.5" />
                <circle cx="14" cy="6" r="5" fill={ACCENT} />
              </g>
            </>
          )}
        </g>

        <rect x="0" y="400" width="800" height="20" fill={INK} />
        <line x1="24" y1="392" x2="120" y2="392" stroke={ACCENT} strokeWidth="2" />
        <text
          x="24"
          y="414"
          fill={SURFACE}
          style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em" }}
        >
          {stage} / FIELD 12
        </text>
      </svg>
    </div>
  );
}
