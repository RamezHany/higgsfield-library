/** Section drawings for the three compartments, drawn in the same blueprint ink. */
export function BayDiagram({ kind }: { kind: number }) {
  return (
    <div className="bay-diagram" aria-hidden="true">
      <svg viewBox="0 0 320 130" focusable="false">
        <path className="bd-dash" d="M8 18h304M8 112h304" />

        {kind === 0 && (
          <>
            <path className="bd-line" d="M28 22h264v88H28Z" />
            {/* clamshell split */}
            <path className="bd-dash" d="M160 22v88" />
            {/* left: organiser panel with sleeves */}
            <path className="bd-fill" d="M40 34h108v64H40Z" />
            <path className="bd-line" d="M48 42h92M48 58h92M48 74h92" />
            <path className="bd-accent-line" d="M48 42v48M92 42v48" />
            <text className="bd-text" x="86" y="54" textAnchor="middle">
              ORGANISER
            </text>
            <text className="bd-text" x="86" y="70" textAnchor="middle">
              6 SLOTS
            </text>
            {/* right: laptop sleeve suspended */}
            <rect className="bd-fill" x="176" y="40" width="100" height="52" rx="3" />
            <path className="bd-line" d="M184 48h84v36h-84Z" />
            {Array.from({ length: 7 }, (_, i) => (
              <path className="bd-hatch" key={i} d={`M${190 + i * 11} 80l8-28`} />
            ))}
            <path className="bd-accent-line" d="M176 96h100M176 90v12M276 90v12" />
            <text className="bd-text bd-text--accent" x="226" y="36" textAnchor="middle">
              LAPTOP SLEEVE
            </text>
            <path className="bd-dim" d="M28 118h264M28 112v12M292 112v12" />
            <text className="bd-text" x="160" y="128" textAnchor="middle">
              MAIN / 16 L / SLEEVE + ORGANISER
            </text>
          </>
        )}

        {kind === 1 && (
          <>
            <path className="bd-line" d="M34 30h252v70H34Z" />
            <path className="bd-dash" d="M34 40h252" />
            {/* suspended slab */}
            <rect className="bd-fill" x="70" y="42" width="180" height="38" rx="4" />
            <path className="bd-line" d="M78 50h164v22H78Z" />
            {Array.from({ length: 9 }, (_, i) => (
              <path className="bd-hatch" key={i} d={`M${86 + i * 18} 70l10-16`} />
            ))}
            <path className="bd-accent-line" d="M70 88h180M70 82v12M250 82v12" />
            <path className="bd-accent-line" d="M94 88v16M94 84v4M226 88v16M226 84v4" />
            <text className="bd-text bd-text--accent" x="160" y="112" textAnchor="middle">
              18 MM SUSPENSION / 16-INCH FIT
            </text>
            <text className="bd-text" x="160" y="24" textAnchor="middle">
              LAPTOP / 18 L / DUAL-SIDE ACCESS
            </text>
          </>
        )}

        {kind === 2 && (
          <>
            <path className="bd-line" d="M50 26h220v78H50Z" />
            <path className="bd-dash" d="M50 38h220" />
            {Array.from({ length: 6 }, (_, i) => (
              <path className="bd-line" key={i} d={`M${66 + i * 34} 46v48`} />
            ))}
            {/* key loop */}
            <circle className="bd-accent-line" cx="83" cy="62" r="8" />
            <path className="bd-accent-line" d="M83 70v14" />
            {/* coin sleeve */}
            <circle className="bd-fill" cx="151" cy="62" r="9" />
            <circle className="bd-line" cx="151" cy="62" r="9" />
            {/* pen */}
            <path className="bd-accent-fill" d="M200 52h8v38h-8Z" />
            <path className="bd-accent-line" d="M200 52h8l-4-8Z" />
            <text className="bd-text" x="160" y="116" textAnchor="middle">
              POCKET / 2 L / SIX SLOTS + KEY LOOP
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
