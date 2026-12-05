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
        <rect x="8" y="8" width="464" height="174" fill="none" stroke="rgba(243,239,229,0.45)" strokeWidth="1" />
        {/* Room wall + window with panes */}
        <rect x="24" y="24" width="148" height="118" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <line x1="98" y1="24" x2="98" y2="142" stroke="#f3efe5" strokeWidth="1.5" />
        <line x1="24" y1="70" x2="172" y2="70" stroke="#f3efe5" strokeWidth="1.5" />
        <line x1="24" y1="106" x2="172" y2="106" stroke="rgba(243,239,229,0.55)" strokeWidth="1" />
        {/* Soft window light wedge */}
        <path d="M172 36 L248 142 L172 142 Z" fill="rgba(226,58,43,0.28)" />
        <path d="M172 36 L248 142" stroke="rgba(243,239,229,0.35)" strokeWidth="1" />
        {/* Interview subject */}
        <circle cx="292" cy="68" r="20" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <path d="M262 142 C262 104 322 104 322 142" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <path d="M268 142 H316 V168 H268 Z" fill="none" stroke="#f3efe5" strokeWidth="2" />
        {/* Chair back hint */}
        <path d="M254 142 H330" stroke="rgba(243,239,229,0.5)" strokeWidth="1.5" />
        {/* Boom pole + mic */}
        <line x1="348" y1="40" x2="436" y2="28" stroke="#e23a2b" strokeWidth="3" />
        <rect x="430" y="22" width="18" height="10" rx="2" fill="none" stroke="#e23a2b" strokeWidth="2" />
        <circle cx="448" cy="27" r="3" fill="#e23a2b" />
        {/* Continuity slate corner */}
        <rect x="360" y="118" width="88" height="42" fill="none" stroke="rgba(243,239,229,0.55)" strokeWidth="1" />
        <text className="frame-art-svg__label" x="368" y="136">
          SC 04
        </text>
        <text className="frame-art-svg__label" x="368" y="152">
          TK 01
        </text>
        <text className="frame-art-svg__label" x="28" y="176">
          DOC / OBSERVATION · WINDOW LIGHT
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
        {/* 2.39 letterbox */}
        <rect x="8" y="8" width="464" height="34" fill="#000" />
        <rect x="8" y="148" width="464" height="34" fill="#000" />
        <rect x="8" y="42" width="464" height="106" fill="none" stroke="#f3efe5" strokeWidth="2" />
        {/* Corridor perspective */}
        <path
          d="M48 148 L180 64 L300 64 L432 148"
          fill="none"
          stroke="rgba(243,239,229,0.5)"
          strokeWidth="1.5"
        />
        <line x1="180" y1="64" x2="180" y2="148" stroke="rgba(243,239,229,0.45)" strokeWidth="1.5" />
        <line x1="300" y1="64" x2="300" y2="148" stroke="rgba(243,239,229,0.45)" strokeWidth="1.5" />
        <line x1="120" y1="106" x2="360" y2="106" stroke="rgba(243,239,229,0.28)" strokeWidth="1" />
        {/* Practical hanging lamp */}
        <line x1="240" y1="42" x2="240" y2="78" stroke="#f3efe5" strokeWidth="2" />
        <circle cx="240" cy="88" r="11" fill="#e23a2b" />
        <circle cx="240" cy="88" r="16" fill="none" stroke="rgba(226,58,43,0.45)" strokeWidth="1" />
        {/* Two figures mid-frame */}
        <circle cx="150" cy="108" r="11" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <path d="M134 148 V120 H166 V148" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <circle cx="310" cy="104" r="11" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <path d="M294 148 V116 H326 V148" fill="none" stroke="#f3efe5" strokeWidth="2" />
        <text className="frame-art-svg__label" x="20" y="30">
          NARRATIVE / 35MM · 2.39:1
        </text>
        <text className="frame-art-svg__label" x="360" y="170">
          HOLD ON LOOK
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
      <rect x="8" y="8" width="464" height="174" fill="none" stroke="rgba(243,239,229,0.45)" strokeWidth="1" />
      {/* Table plane */}
      <path d="M48 128 L200 108 L340 128 L188 148 Z" fill="none" stroke="#f3efe5" strokeWidth="2" />
      {/* Product bottle */}
      <rect x="188" y="64" width="52" height="58" rx="4" fill="none" stroke="#f3efe5" strokeWidth="2" />
      <rect x="198" y="74" width="32" height="28" fill="#e23a2b" />
      <line x1="214" y1="42" x2="214" y2="64" stroke="#f3efe5" strokeWidth="1.5" />
      <circle cx="214" cy="38" r="6" fill="#f3efe5" />
      <text className="frame-art-svg__label" x="168" y="100">
        24
      </text>
      {/* Soft key light mark */}
      <path d="M300 48 L360 88" stroke="rgba(226,58,43,0.7)" strokeWidth="2" />
      <circle cx="360" cy="88" r="5" fill="none" stroke="#e23a2b" strokeWidth="1.5" />
      {/* Timing strip — 24 ticks */}
      <line x1="40" y1="158" x2="440" y2="158" stroke="rgba(243,239,229,0.4)" strokeWidth="1" />
      {Array.from({ length: 24 }, (_, i) => (
        <line
          key={i}
          x1={40 + i * (400 / 23)}
          y1={i % 6 === 0 ? 146 : 152}
          x2={40 + i * (400 / 23)}
          y2={158}
          stroke={i % 6 === 0 ? "#e23a2b" : "rgba(243,239,229,0.55)"}
          strokeWidth="1.5"
        />
      ))}
      <text className="frame-art-svg__label" x="40" y="176">
        BRANDED / 24 FPS · HOLD 18F
      </text>
      <text className="frame-art-svg__label" x="340" y="68">
        TABLE TOP
      </text>
    </svg>
  );
}
