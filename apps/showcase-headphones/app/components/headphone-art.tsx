/** Product illustration — filled cup, hinge, cushion, headband. No stock outline. */

export function HeadphoneHeroArt() {
  return (
    <svg
      className="hp-svg"
      viewBox="0 0 360 360"
      role="img"
      aria-label="AURAL 9 closed-back headphone"
    >
      <defs>
        <clipPath id="cup-left">
          <rect x="28" y="168" width="86" height="118" rx="18" />
        </clipPath>
        <clipPath id="cup-right">
          <rect x="246" y="168" width="86" height="118" rx="18" />
        </clipPath>
      </defs>

      {/* Headband outer + inner rail */}
      <path
        className="hp-svg__band"
        d="M 72 168 C 72 58, 288 58, 288 168"
        fill="none"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        className="hp-svg__band-inner"
        d="M 86 168 C 86 78, 274 78, 274 168"
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <rect className="hp-svg__crown" x="148" y="46" width="64" height="14" rx="3" />
      <rect className="hp-svg__crown-mark" x="166" y="50" width="28" height="6" rx="1" />

      {/* Left yoke / hinge */}
      <path className="hp-svg__yoke" d="M 72 168 L 72 198 L 58 214" fill="none" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="hp-svg__pivot" cx="58" cy="214" r="9" />
      <circle className="hp-svg__pivot-core" cx="58" cy="214" r="3.5" />

      {/* Right yoke / hinge */}
      <path className="hp-svg__yoke" d="M 288 168 L 288 198 L 302 214" fill="none" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="hp-svg__pivot" cx="302" cy="214" r="9" />
      <circle className="hp-svg__pivot-core" cx="302" cy="214" r="3.5" />

      {/* Left cup shell */}
      <rect className="hp-svg__cup" x="28" y="168" width="86" height="118" rx="18" />
      <rect className="hp-svg__cup-face" x="38" y="180" width="66" height="94" rx="14" />
      <g clipPath="url(#cup-left)">
        <ellipse className="hp-svg__driver" cx="71" cy="228" rx="22" ry="22" />
        <ellipse className="hp-svg__driver-ring" cx="71" cy="228" rx="14" ry="14" />
        <circle className="hp-svg__dome" cx="71" cy="228" r="5" />
      </g>
      {/* Left cushion */}
      <path
        className="hp-svg__pad"
        d="M 52 188 C 42 188, 36 198, 36 214 C 36 248, 44 268, 71 268 C 98 268, 106 248, 106 214 C 106 198, 100 188, 90 188 C 82 200, 60 200, 52 188 Z"
      />
      <path
        className="hp-svg__pad-edge"
        d="M 48 204 C 48 244, 56 256, 71 256 C 86 256, 94 244, 94 204"
        fill="none"
        strokeWidth="3"
      />

      {/* Right cup shell */}
      <rect className="hp-svg__cup" x="246" y="168" width="86" height="118" rx="18" />
      <rect className="hp-svg__cup-face" x="256" y="180" width="66" height="94" rx="14" />
      <g clipPath="url(#cup-right)">
        <ellipse className="hp-svg__driver" cx="289" cy="228" rx="22" ry="22" />
        <ellipse className="hp-svg__driver-ring" cx="289" cy="228" rx="14" ry="14" />
        <circle className="hp-svg__dome" cx="289" cy="228" r="5" />
      </g>
      <path
        className="hp-svg__pad"
        d="M 270 188 C 260 188, 254 198, 254 214 C 254 248, 262 268, 289 268 C 316 268, 324 248, 324 214 C 324 198, 318 188, 308 188 C 300 200, 278 200, 270 188 Z"
      />
      <path
        className="hp-svg__pad-edge"
        d="M 266 204 C 266 244, 274 256, 289 256 C 304 256, 312 244, 312 204"
        fill="none"
        strokeWidth="3"
      />

      {/* Cable stub */}
      <path className="hp-svg__cable" d="M 71 286 C 71 310, 90 318, 110 318" fill="none" strokeWidth="4" strokeLinecap="round" />
      <circle className="hp-svg__jack" cx="114" cy="318" r="5" />

      <text className="hp-svg__stamp" x="180" y="340" textAnchor="middle">
        FIG. 09 — CLOSED BACK / 250 G
      </text>
    </svg>
  );
}

export function ChamberLayerArt({ layer }: { layer: 0 | 1 | 2 }) {
  if (layer === 0) {
    return (
      <svg className="layer-svg" viewBox="0 0 280 160" aria-hidden="true">
        <rect className="layer-svg__frame" x="8" y="18" width="264" height="124" rx="8" />
        <path className="layer-svg__shell" d="M 40 40 H 240 V 120 H 40 Z" />
        <path className="layer-svg__shell-thick" d="M 40 40 H 240 V 52 H 52 V 108 H 240 V 120 H 40 Z" />
        <line className="layer-svg__rule" x1="40" y1="80" x2="240" y2="80" />
        <text className="layer-svg__label" x="56" y="74">1.2 mm ALUMINIUM</text>
        <text className="layer-svg__label" x="56" y="98">ONE SEAM · NO BRACE</text>
      </svg>
    );
  }

  if (layer === 1) {
    return (
      <svg className="layer-svg" viewBox="0 0 280 160" aria-hidden="true">
        <rect className="layer-svg__frame" x="8" y="18" width="264" height="124" rx="8" />
        <ellipse className="layer-svg__chamber" cx="140" cy="80" rx="78" ry="48" />
        <ellipse className="layer-svg__chamber-inner" cx="140" cy="80" rx="52" ry="30" />
        <circle className="layer-svg__driver-dot" cx="140" cy="80" r="14" />
        <circle className="layer-svg__driver-core" cx="140" cy="80" r="5" />
        <text className="layer-svg__label" x="28" y="40">SEALED REAR</text>
        <text className="layer-svg__label" x="176" y="140">DECAY 14 ms @ 1 kHz</text>
      </svg>
    );
  }

  return (
    <svg className="layer-svg" viewBox="0 0 280 160" aria-hidden="true">
      <rect className="layer-svg__frame" x="8" y="18" width="264" height="124" rx="8" />
      <path
        className="layer-svg__pad-body"
        d="M 70 46 C 48 46, 36 64, 36 86 C 36 118, 56 136, 140 136 C 224 136, 244 118, 244 86 C 244 64, 232 46, 210 46 C 190 70, 90 70, 70 46 Z"
      />
      <path
        className="layer-svg__pad-hole"
        d="M 96 74 C 96 112, 112 120, 140 120 C 168 120, 184 112, 184 74 C 168 86, 112 86, 96 74 Z"
      />
      <text className="layer-svg__label" x="28" y="40">18 mm FOAM</text>
      <text className="layer-svg__label" x="168" y="40">FLAT LEATHER FACE</text>
    </svg>
  );
}
