/** One storyboard frame per format — documentary / narrative / branded. */

type FormatArtProps = { art: "doc" | "narrative" | "branded" };

export function FormatStoryboard({ art }: FormatArtProps) {
  if (art === "doc") {
    return (
      <svg
        className="frame-art-svg"
        viewBox="0 0 480 190"
        role="img"
        aria-label="Documentary storyboard: interview subject beside a window, boom just out of frame"
      >
        <rect width="480" height="190" fill="#0a0a0a" />
        <rect x="8" y="8" width="464" height="174" fill="none" stroke="rgba(243,239,229,0.36)" strokeWidth="1" />
        {/* Window + light fall */}
        <rect x="28" y="28" width="120" height="96" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <line x1="88" y1="28" x2="88" y2="124" stroke="#f3efe5" strokeWidth="1.5" />
        <line x1="28" y1="76" x2="148" y2="76" stroke="#f3efe5" strokeWidth="1.5" />
        <path d="M148 40 L220 124 L148 124 Z" fill="rgba(226,58,43,0.35)" />
        {/* Subject silhouette */}
        <circle cx="280" cy="70" r="22" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <path d="M248 124 C248 96 312 96 312 124" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <path d="M256 124 H304 V164 H256 Z" fill="none" stroke="#f3efe5" strokeWidth="2" />
        {/* Boom mic */}
        <line x1="340" y1="36" x2="420" y2="28" stroke="#e23a2b" strokeWidth="3" />
        <circle cx="420" cy="28" r="6" fill="#e23a2b" />
        <text className="frame-art-svg__label" x="28" y="176">
          DOC / OBSERVATION · SC 04
        </text>
      </svg>
    );
  }

  if (art === "narrative") {
    return (
      <svg
        className="frame-art-svg"
        viewBox="0 0 480 190"
        role="img"
        aria-label="Narrative storyboard: two figures in a 2.39:1 corridor frame with a practical lamp"
      >
        <rect width="480" height="190" fill="#0a0a0a" />
        {/* 2.39 gate */}
        <rect x="8" y="42" width="464" height="106" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <rect x="8" y="8" width="464" height="34" fill="#000" />
        <rect x="8" y="148" width="464" height="34" fill="#000" />
        {/* Corridor lines */}
        <path d="M80 148 L200 72 L400 72 L400 148" fill="none" stroke="rgba(243,239,229,0.45)" strokeWidth="1.5" />
        <line x1="200" y1="72" x2="200" y2="148" stroke="rgba(243,239,229,0.45)" strokeWidth="1.5" />
        {/* Practical lamp */}
        <circle cx="320" cy="88" r="10" fill="#e23a2b" />
        <line x1="320" y1="42" x2="320" y2="78" stroke="#f3efe5" strokeWidth="2" />
        {/* Two figures */}
        <circle cx="150" cy="108" r="10" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <path d="M136 148 V122 H164 V148" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <circle cx="250" cy="104" r="10" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <path d="M236 148 V118 H264 V148" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <text className="frame-art-svg__label" x="20" y="30">
          NARRATIVE / 35MM · 2.39:1
        </text>
      </svg>
    );
  }

  return (
    <svg
      className="frame-art-svg"
      viewBox="0 0 480 190"
      role="img"
      aria-label="Branded storyboard: product on a table with a 24-frame timing strip"
    >
      <rect width="480" height="190" fill="#0a0a0a" />
      <rect x="8" y="8" width="464" height="174" fill="none" stroke="rgba(243,239,229,0.36)" strokeWidth="1" />
      {/* Table + product */}
      <line x1="60" y1="120" x2="300" y2="120" stroke="#f3efe5" strokeWidth="2" />
      <rect x="150" y="72" width="60" height="48" fill="none" stroke="#f3efe5" strokeWidth="2" />
      <rect x="162" y="84" width="36" height="24" fill="#e23a2b" />
      <line x1="180" y1="48" x2="180" y2="72" stroke="#f3efe5" strokeWidth="1.5" />
      <circle cx="180" cy="44" r="5" fill="#f3efe5" />
      {/* Timing strip — 24 ticks */}
      <line x1="40" y1="150" x2="440" y2="150" stroke="rgba(243,239,229,0.36)" strokeWidth="1" />
      {Array.from({ length: 24 }, (_, i) => (
        <line
          key={i}
          x1={40 + i * (400 / 23)}
          y1={i % 6 === 0 ? 140 : 145}
          x2={40 + i * (400 / 23)}
          y2={150}
          stroke={i % 6 === 0 ? "#e23a2b" : "rgba(243,239,229,0.55)"}
          strokeWidth="1.5"
        />
      ))}
      <text className="frame-art-svg__label" x="40" y="172">
        BRANDED / 24 FPS · 6—60S
      </text>
      <text className="frame-art-svg__label" x="340" y="68">
        HOLD 18F
      </text>
    </svg>
  );
}
