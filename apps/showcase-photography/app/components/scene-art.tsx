export type SceneKind = "tide" | "window" | "transit" | "night";

/**
 * Original vector photographs for the portfolio. Flat filled geometry,
 * hard edges, no gradients — stand-ins for the silver-gelatin prints.
 */
export function SceneArt({ kind }: { kind: SceneKind }) {
  if (kind === "tide") {
    return (
      <svg
        className="scene scene--tide"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Salt flats at first light: low sun, tidal channels, a solitary figure on the mud"
      >
        <rect width="400" height="300" fill="var(--canvas)" />
        <rect x="0" y="0" width="400" height="132" fill="currentColor" fillOpacity="0.06" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect
            key={`sky-${i}`}
            x="0"
            y={8 + i * 12}
            width="400"
            height="2"
            fill="currentColor"
            fillOpacity={0.08 + (i % 3) * 0.04}
          />
        ))}
        <circle cx="298" cy="68" r="28" fill="var(--accent)" />
        <circle cx="298" cy="68" r="40" fill="var(--accent)" fillOpacity="0.18" />
        <rect x="0" y="132" width="400" height="4" fill="currentColor" />
        <path
          d="M0 136 L48 128 L96 134 L152 126 L210 132 L268 124 L330 133 L400 127 L400 300 L0 300 Z"
          fill="currentColor"
          fillOpacity="0.1"
        />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const y = 158 + i * 22;
          return (
            <path
              key={`channel-${i}`}
              d={`M-20 ${y} C 70 ${y - 10}, 180 ${y + 12}, 420 ${y - 4} L420 ${y + 8} C 180 ${y + 20}, 70 ${y - 2}, -20 ${y + 10} Z`}
              fill="currentColor"
              fillOpacity={0.08 + i * 0.04}
            />
          );
        })}
        <rect x="168" y="188" width="64" height="3" fill="var(--accent)" fillOpacity="0.7" />
        <rect x="148" y="210" width="104" height="2" fill="var(--accent)" fillOpacity="0.35" />
        {Array.from({ length: 28 }, (_, i) => {
          const x = (i * 53) % 390;
          const y = 150 + ((i * 41) % 140);
          return (
            <rect
              key={`mud-${i}`}
              x={x}
              y={y}
              width="2"
              height="6"
              fill="currentColor"
              fillOpacity="0.35"
            />
          );
        })}
        <g fill="currentColor">
          <circle cx="108" cy="152" r="3.2" />
          <rect x="106.5" y="155" width="3" height="16" />
          <rect x="100" y="160" width="8" height="2" transform="rotate(-28 104 161)" />
          <rect x="108" y="160" width="8" height="2" transform="rotate(32 112 161)" />
          <rect x="104" y="170" width="3" height="12" transform="rotate(-12 105.5 176)" />
          <rect x="109" y="170" width="3" height="12" transform="rotate(14 110.5 176)" />
        </g>
        <rect x="16" y="282" width="368" height="1" fill="currentColor" fillOpacity="0.45" />
        <text
          x="16"
          y="274"
          fontSize="8"
          fontFamily="var(--font-mono)"
          letterSpacing="1.6"
          fill="currentColor"
          fillOpacity="0.7"
        >
          06:14 · ISO 100 · F11 · 1/125
        </text>
      </svg>
    );
  }

  if (kind === "window") {
    return (
      <svg
        className="scene scene--window"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="North window lighting an empty room: four panes, a chair, a vase, light on floorboards"
      >
        <rect width="400" height="300" fill="var(--canvas)" />
        <rect x="0" y="212" width="400" height="88" fill="currentColor" fillOpacity="0.05" />
        <rect x="62" y="22" width="176" height="174" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="2" />
        {[0, 1, 2].map((i) => (
          <rect
            key={`mullion-v-${i}`}
            x={106 + i * 44}
            y="22"
            width="2"
            height="174"
            fill="currentColor"
          />
        ))}
        <rect x="62" y="70" width="176" height="2" fill="currentColor" />
        <rect x="62" y="132" width="176" height="2" fill="currentColor" />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={`beam-${i}`}
            d={`M${78 + i * 40} 196 L${162 + i * 42} 300 L${198 + i * 42} 300 L${104 + i * 40} 196 Z`}
            fill="currentColor"
            fillOpacity="0.07"
          />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <rect
            key={`board-${i}`}
            x={-40 + i * 58}
            y="212"
            width="2"
            height="88"
            fill="currentColor"
            fillOpacity="0.18"
            transform={`skewX(-28)`}
          />
        ))}
        <g fill="currentColor">
          <rect x="286" y="154" width="36" height="54" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
          <rect x="280" y="152" width="48" height="3" />
          <rect x="288" y="176" width="32" height="2" fillOpacity="0.5" />
          <rect x="286" y="208" width="3" height="24" />
          <rect x="319" y="208" width="3" height="24" />
        </g>
        <g fill="var(--accent)">
          <path d="M348 196 L366 196 L361 216 L353 216 Z" />
          <rect x="354" y="168" width="3" height="28" fillOpacity="0.85" />
          <ellipse cx="348" cy="166" rx="8" ry="12" fillOpacity="0.55" />
          <ellipse cx="366" cy="164" rx="7" ry="14" fillOpacity="0.4" />
        </g>
        <rect x="16" y="282" width="368" height="1" fill="currentColor" fillOpacity="0.45" />
        <text
          x="16"
          y="274"
          fontSize="8"
          fontFamily="var(--font-mono)"
          letterSpacing="1.6"
          fill="currentColor"
          fillOpacity="0.7"
        >
          09:02 · ISO 200 · F8 · 1/60
        </text>
      </svg>
    );
  }

  if (kind === "transit") {
    return (
      <svg
        className="scene scene--transit"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Night bus on an empty Lisbon street with lamps and light trails"
      >
        <rect width="400" height="300" fill="#101010" />
        {Array.from({ length: 18 }, (_, i) => (
          <rect
            key={`rain-${i}`}
            x={(i * 61) % 400}
            y={(i * 29) % 190}
            width="1.5"
            height="14"
            fill="var(--canvas)"
            fillOpacity="0.16"
            transform={`rotate(-18 ${(i * 61) % 400} ${(i * 29) % 190})`}
          />
        ))}
        <g fill="var(--canvas)">
          <path d="M36 92 L268 92 L280 108 L280 188 L36 188 Z" fillOpacity="0.08" stroke="var(--canvas)" strokeWidth="1.5" />
          <rect x="36" y="116" width="244" height="2" />
          <rect x="94" y="92" width="2" height="26" />
          <rect x="154" y="92" width="2" height="26" />
          <rect x="214" y="92" width="2" height="26" />
          <rect x="48" y="128" width="64" height="34" fillOpacity="0.12" stroke="var(--canvas)" strokeWidth="1.2" />
          <rect x="122" y="128" width="64" height="34" fillOpacity="0.12" stroke="var(--canvas)" strokeWidth="1.2" />
          <rect x="196" y="128" width="64" height="34" fillOpacity="0.12" stroke="var(--canvas)" strokeWidth="1.2" />
          <circle cx="86" cy="190" r="15" fill="none" stroke="var(--canvas)" strokeWidth="1.5" />
          <circle cx="236" cy="190" r="15" fill="none" stroke="var(--canvas)" strokeWidth="1.5" />
          <circle cx="86" cy="190" r="5" fillOpacity="0.5" />
          <circle cx="236" cy="190" r="5" fillOpacity="0.5" />
        </g>
        <rect x="252" y="138" width="18" height="26" fill="var(--accent)" />
        {[0, 1, 2].map((i) => (
          <g key={`lamp-${i}`}>
            <rect x={310 + i * 32} y="58" width="2" height="146" fill="var(--canvas)" fillOpacity="0.55" />
            <rect x={304 + i * 32} y="54" width="14" height="10" fill="var(--canvas)" fillOpacity="0.4" />
            <circle cx={312 + i * 32} cy="68" r="4" fill="var(--accent)" />
            <path
              d={`M${304 + i * 32} 70 L${288 + i * 28} 150 L${336 + i * 28} 150 L${320 + i * 32} 70 Z`}
              fill="var(--accent)"
              fillOpacity="0.08"
            />
          </g>
        ))}
        <rect x="0" y="214" width="400" height="3" fill="var(--accent)" fillOpacity="0.55" />
        <rect x="0" y="230" width="400" height="2" fill="var(--canvas)" fillOpacity="0.25" />
        <rect x="0" y="248" width="400" height="4" fill="var(--accent)" fillOpacity="0.35" />
        <rect x="0" y="266" width="400" height="1.5" fill="var(--canvas)" fillOpacity="0.2" />
        {Array.from({ length: 16 }, (_, i) => (
          <rect
            key={`reflect-${i}`}
            x={(i * 47) % 390}
            y={276 + (i % 3) * 6}
            width="14"
            height="2"
            fill="var(--canvas)"
            fillOpacity="0.2"
          />
        ))}
        <rect x="16" y="282" width="368" height="1" fill="var(--canvas)" fillOpacity="0.4" />
        <text
          x="16"
          y="274"
          fontSize="8"
          fontFamily="var(--font-mono)"
          letterSpacing="1.6"
          fill="var(--canvas)"
          fillOpacity="0.7"
        >
          23:58 · ISO 800 · F2.8 · 1/15
        </text>
      </svg>
    );
  }

  return (
    <svg
      className="scene scene--night"
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Empty Berlin platform at night: train front, converging edges, overhead signage"
    >
      <rect width="400" height="300" fill="#101010" />
      <rect x="0" y="58" width="400" height="2" fill="var(--canvas)" fillOpacity="0.35" />
      <rect x="0" y="148" width="400" height="3" fill="var(--canvas)" fillOpacity="0.45" />
      <path d="M40 300 L170 150 L230 150 L360 300 Z" fill="var(--canvas)" fillOpacity="0.06" />
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={`tie-${i}`}
          x={56 + i * 18}
          y={268 - i * 16}
          width={288 - i * 36}
          height="2"
          fill="var(--canvas)"
          fillOpacity="0.18"
        />
      ))}
      <g fill="var(--canvas)">
        <rect x="142" y="74" width="116" height="92" fillOpacity="0.1" stroke="var(--canvas)" strokeWidth="1.5" />
        <path d="M136 74 L150 56 L250 56 L264 74 Z" fillOpacity="0.18" />
        <rect x="142" y="110" width="116" height="2" />
        <circle cx="170" cy="136" r="10" fill="var(--accent)" />
        <circle cx="230" cy="136" r="10" fill="var(--accent)" />
        <rect x="198" y="74" width="2" height="36" />
        <rect x="60" y="28" width="88" height="26" fillOpacity="0.12" stroke="var(--canvas)" strokeWidth="1.2" />
        <rect x="72" y="38" width="64" height="3" fill="var(--accent)" />
      </g>
      <g fill="var(--canvas)">
        <circle cx="312" cy="206" r="5" />
        <rect x="310.5" y="211" width="3" height="32" />
        <rect x="304" y="218" width="10" height="2" transform="rotate(-35 309 219)" />
        <rect x="310" y="218" width="10" height="2" transform="rotate(35 315 219)" />
        <rect x="307" y="242" width="3" height="18" transform="rotate(-10 308.5 251)" />
        <rect x="314" y="242" width="3" height="18" transform="rotate(12 315.5 251)" />
        <rect x="296" y="260" width="32" height="2" fillOpacity="0.4" />
      </g>
      {[0, 1, 2].map((i) => (
        <rect
          key={`rail-${i}`}
          x={194 + i * 8}
          y="150"
          width="2"
          height="150"
          fill="var(--canvas)"
          fillOpacity="0.22"
          transform={`skewX(${(i - 1) * 8})`}
        />
      ))}
      <rect x="16" y="282" width="368" height="1" fill="var(--canvas)" fillOpacity="0.4" />
      <text
        x="16"
        y="274"
        fontSize="8"
        fontFamily="var(--font-mono)"
        letterSpacing="1.6"
        fill="var(--canvas)"
        fillOpacity="0.7"
      >
        01:15 · ISO 1600 · F4 · 8 SEC
      </text>
    </svg>
  );
}
