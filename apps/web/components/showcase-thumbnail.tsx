import type { Motif, ShowcaseEntry } from "./showcase-data";

/**
 * Original, data-driven SVG thumbnails. Each mark is drawn from vector
 * primitives with a brand-specific motif, its own accent and a crop-style
 * composition. Nothing is loaded from an external image source.
 */
function MotifArt({
  motif,
  accent,
  fg,
  bg,
  initial,
}: {
  motif: Motif;
  accent: string;
  fg: string;
  bg: string;
  initial: string;
}) {
  switch (motif) {
    case "nib":
      return (
        <g>
          <path d="M200 350 L108 74 Q200 28 292 74 Z" fill={accent} />
          <path d="M200 350 L200 118" stroke={bg} strokeWidth="3" />
          <circle cx="200" cy="132" r="15" fill={bg} />
          <path d="M126 246 L274 246 M142 296 L258 296" stroke={bg} strokeWidth="2" opacity="0.6" />
          <path d="M108 74 Q200 28 292 74" fill="none" stroke={fg} strokeWidth="4" />
        </g>
      );
    case "aperture":
      return (
        <g>
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              d="M200 18 L305 80 L262 186 L200 150 Z"
              fill={i % 2 === 0 ? accent : fg}
              opacity={i % 2 === 0 ? 1 : 0.82}
              transform={`rotate(${i * 60} 200 150)`}
            />
          ))}
          <circle cx="200" cy="150" r="46" fill={bg} />
          <circle cx="200" cy="150" r="150" fill="none" stroke={fg} strokeWidth="2" opacity="0.4" />
        </g>
      );
    case "leaf":
      return (
        <g>
          <path d="M92 340 C64 160 208 12 344 30 C356 196 232 318 92 340 Z" fill={accent} />
          <path d="M92 340 Q220 176 344 30" fill="none" stroke={bg} strokeWidth="4" />
          <path
            d="M150 268 Q120 186 168 122 M196 224 Q212 148 274 96 M128 300 Q96 240 112 190"
            fill="none"
            stroke={bg}
            strokeWidth="2"
            opacity="0.75"
          />
          <path d="M40 300 L92 340 L150 300" fill="none" stroke={fg} strokeWidth="2" opacity="0.5" />
        </g>
      );
    case "wheel":
      return (
        <g>
          <circle cx="196" cy="150" r="122" fill="none" stroke={fg} strokeWidth="14" />
          <circle cx="196" cy="150" r="104" fill="none" stroke={bg} strokeWidth="2" opacity="0.6" />
          {Array.from({ length: 10 }, (_, i) => (
            <path
              key={i}
              d="M196 48 L196 252"
              stroke={i % 2 === 0 ? fg : accent}
              strokeWidth={i % 2 === 0 ? 5 : 3}
              transform={`rotate(${i * 18} 196 150)`}
            />
          ))}
          <circle cx="196" cy="150" r="28" fill={accent} />
          <circle cx="332" cy="232" r="42" fill="none" stroke={accent} strokeWidth="10" />
          <circle cx="332" cy="232" r="12" fill={fg} />
        </g>
      );
    case "wave":
      return (
        <g>
          <path d="M16 234 L384 234" stroke={fg} strokeWidth="3" />
          {Array.from({ length: 13 }, (_, i) => {
            const h = 34 + Math.abs(Math.sin(i * 0.82 + 0.4)) * 186;
            return (
              <rect
                key={i}
                x={26 + i * 28}
                y={234 - h}
                width="15"
                height={h}
                fill={i % 3 === 0 ? accent : fg}
                opacity={i % 3 === 0 ? 1 : 0.85}
              />
            );
          })}
          <path d="M16 234 L384 234" stroke={accent} strokeWidth="1" opacity="0.5" />
        </g>
      );
    case "plan":
      return (
        <g>
          <path d="M52 110 L200 28 L348 110" fill="none" stroke={fg} strokeWidth="3" />
          <rect x="68" y="110" width="264" height="170" fill="none" stroke={fg} strokeWidth="3" />
          {[156, 244].map((x) => (
            <path key={x} d={`M${x} 110 L${x} 280`} stroke={fg} strokeWidth="2" />
          ))}
          <rect x="168" y="168" width="64" height="52" fill={accent} />
          {[
            [100, 148],
            [200, 148],
            [300, 148],
            [100, 230],
            [300, 230],
            [200, 250],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" fill={accent} />
          ))}
          <path d="M52 18 L348 18 M52 12 L52 24 M348 12 L348 24" stroke={fg} strokeWidth="2" />
          <path d="M168 300 L232 300 M168 294 L168 306 M232 294 L232 306" stroke={accent} strokeWidth="2" />
        </g>
      );
    case "bottle":
      return (
        <g>
          <rect x="166" y="16" width="68" height="42" fill={fg} />
          <path d="M180 58 L180 104 Q154 126 154 168 L154 316 L246 316 L246 168 Q246 126 220 104 L220 58 Z" fill={accent} />
          <rect x="154" y="184" width="92" height="64" fill={bg} />
          <path d="M168 202 L232 202 M168 218 L222 218 M168 234 L232 234" stroke={fg} strokeWidth="3" />
          <path d="M154 288 L246 288" stroke={fg} strokeWidth="2" opacity="0.5" />
        </g>
      );
    case "letterform":
      return (
        <g>
          <text
            x="12"
            y="286"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
            fontSize="350"
            fontWeight="700"
            letterSpacing="-24"
            fill={accent}
          >
            {initial}
          </text>
          <path d="M0 296 L400 296" stroke={fg} strokeWidth="3" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M${i * 36} 296 L${i * 36} 306`} stroke={fg} strokeWidth="2" />
          ))}
        </g>
      );
    case "viewfinder":
      return (
        <g>
          {[
            "M48 92 L48 48 L92 48",
            "M308 48 L352 48 L352 92",
            "M352 208 L352 252 L308 252",
            "M92 252 L48 252 L48 208",
          ].map((d) => (
            <path key={d} d={d} fill="none" stroke={fg} strokeWidth="7" />
          ))}
          <circle cx="200" cy="150" r="84" fill="none" stroke={accent} strokeWidth="7" />
          <circle cx="200" cy="150" r="26" fill={accent} />
          <path d="M200 40 L200 116 M200 184 L200 260 M90 150 L166 150 M234 150 L310 150" stroke={fg} strokeWidth="2" opacity="0.65" />
        </g>
      );
    case "fold":
      return (
        <g>
          <path d="M24 318 L172 -20 L296 -20 L148 318 Z" fill={accent} />
          <path d="M148 318 L296 -20 L368 -20 L220 318 Z" fill={fg} opacity="0.86" />
          <path d="M86 318 L234 -20 M210 318 L358 -20" fill="none" stroke={bg} strokeWidth="2" strokeDasharray="10 8" opacity="0.7" />
          <path d="M24 318 L220 318" stroke={fg} strokeWidth="4" />
        </g>
      );
    case "dial":
      return (
        <g>
          <circle cx="200" cy="152" r="120" fill="none" stroke={fg} strokeWidth="12" />
          <circle cx="200" cy="152" r="90" fill="none" stroke={accent} strokeWidth="3" />
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d="M200 30 L200 54"
              stroke={i % 3 === 0 ? accent : fg}
              strokeWidth={i % 3 === 0 ? 6 : 3}
              transform={`rotate(${i * 30} 200 152)`}
            />
          ))}
          <path d="M200 152 L266 78" stroke={accent} strokeWidth="7" />
          <circle cx="200" cy="152" r="16" fill={fg} />
          <circle cx="200" cy="152" r="150" fill="none" stroke={fg} strokeWidth="1" opacity="0.35" />
        </g>
      );
    case "drop":
      return (
        <g>
          <circle cx="200" cy="212" r="150" fill="none" stroke={fg} strokeWidth="2" opacity="0.35" />
          <circle cx="200" cy="212" r="114" fill="none" stroke={fg} strokeWidth="2" opacity="0.45" />
          <path d="M200 14 C200 14 312 158 312 214 A112 112 0 0 1 88 214 C88 158 200 14 200 14 Z" fill={accent} />
          <path d="M150 216 A50 50 0 0 0 200 266" fill="none" stroke={bg} strokeWidth="5" opacity="0.8" />
        </g>
      );
    case "route":
      return (
        <g>
          {Array.from({ length: 9 }, (_, y) =>
            Array.from({ length: 13 }, (_, x) => (
              <circle key={`${x}-${y}`} cx={24 + x * 30} cy={26 + y * 32} r="1.5" fill={fg} opacity="0.35" />
            )),
          )}
          <path
            d="M12 254 L98 182 L178 214 L268 84 L388 126"
            fill="none"
            stroke={accent}
            strokeWidth="9"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          {[
            [98, 182],
            [178, 214],
            [268, 84],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill={bg} stroke={fg} strokeWidth="4" />
          ))}
          <path d="M388 126 L400 126" stroke={fg} strokeWidth="6" />
        </g>
      );
    case "bar":
      return (
        <g>
          {Array.from({ length: 4 }, (_, row) =>
            Array.from({ length: 6 }, (_, col) => (
              <rect
                key={`${row}-${col}`}
                x={26 + col * 60}
                y={26 + row * 64}
                width="52"
                height="56"
                fill={row === 2 && col === 3 ? accent : fg}
                opacity={row === 2 && col === 3 ? 1 : 0.16 + ((row + col) % 3) * 0.1}
              />
            )),
          )}
          <path d="M0 158 L400 158" stroke={accent} strokeWidth="3" />
        </g>
      );
    case "shield":
      return (
        <g>
          <path d="M200 14 L348 76 L326 222 L200 306 L74 222 L52 76 Z" fill={accent} />
          <path d="M200 48 L312 94 L294 208 L200 270 L106 208 L88 94 Z" fill={bg} opacity="0.16" />
          <path d="M138 158 L182 202 L270 112" fill="none" stroke={bg} strokeWidth="12" />
          <path d="M200 14 L200 306 M52 76 L348 76" stroke={fg} strokeWidth="2" opacity="0.35" />
        </g>
      );
    case "facet":
      return (
        <g>
          <path d="M200 6 L346 106 L200 206 L54 106 Z" fill={accent} />
          <path d="M54 106 L200 206 L126 306 L0 222 Z" fill={fg} opacity="0.88" />
          <path d="M346 106 L200 206 L274 306 L400 222 Z" fill={fg} opacity="0.7" />
          <path d="M200 206 L200 306 M54 106 L346 106 M200 6 L200 206" fill="none" stroke={bg} strokeWidth="3" opacity="0.65" />
        </g>
      );
  }
}

export function ShowcaseThumb({
  entry,
  idSuffix = "",
}: {
  entry: ShowcaseEntry;
  idSuffix?: string;
}) {
  const dark = entry.theme === "dark";
  const bg = dark ? "#121214" : "#f2efe9";
  const fg = dark ? "#e8e3d9" : "#101012";
  const clipId = `thumb-clip-${entry.number}${idSuffix}`;
  const initial = entry.brand.replace(/[^A-Za-z]/g, "").charAt(0) || entry.brand.charAt(0);

  return (
    <svg
      className="showcase__thumb"
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${entry.brand} — ${entry.descriptor} drawn motif`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="400" height="300" />
        </clipPath>
      </defs>
      <rect width="400" height="300" fill={bg} />
      <g clipPath={`url(#${clipId})`}>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M0 ${20 + i * 26} L400 ${20 + i * 26}`} stroke={fg} strokeWidth="1" opacity="0.09" />
        ))}
        <g transform="translate(-14 -8)">
          <MotifArt motif={entry.motif} accent={entry.accent} fg={fg} bg={bg} initial={initial} />
        </g>
        <rect x="0" y="0" width="400" height="300" fill="none" stroke={fg} strokeWidth="8" opacity="0.06" />
      </g>

      {/* crop registration + index */}
      <path d="M14 14 L38 14 M14 14 L14 38 M386 14 L362 14 M386 14 L386 38 M14 286 L38 286 M14 286 L14 262 M386 286 L362 286 M386 286 L386 262" stroke={fg} strokeWidth="2" opacity="0.55" />
      <text x="26" y="42" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="12" letterSpacing="2" fill={fg} opacity="0.75">
        {entry.number} / {entry.category.toUpperCase()}
      </text>
      <path d="M14 250 L386 250" stroke={fg} strokeWidth="1" opacity="0.45" />
      <text x="26" y="278" style={{ fontFamily: "var(--font-display), sans-serif" }} fontSize="22" fontWeight="700" letterSpacing="-0.5" fill={fg}>
        {entry.brand}
      </text>
      <rect x="346" y="258" width="40" height="14" fill={entry.accent} />
    </svg>
  );
}
