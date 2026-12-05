/** Section drawings for the three compartments, drawn in the same blueprint ink. */
export function BayDiagram({ kind }: { kind: number }) {
  return (
    <div className="bay-diagram" aria-hidden="true">
      <svg viewBox="0 0 320 130" focusable="false">
        <path className="bd-dash" d="M8 18h304M8 112h304" />

        {kind === 0 && (
          <>
            <path className="bd-line" d="M34 26h252v76H34Z" />
            <path className="bd-dash" d="M160 26v76" />
            {/* jacket */}
            <path className="bd-fill" d="M52 40c10-8 18-8 24 0l18 10-4 38H50l-6-38Z" />
            <path className="bd-line" d="M64 40v46M46 62l20 6M82 62l-18 6" />
            {/* camera body and lens */}
            <rect className="bd-fill" x="116" y="48" width="38" height="28" />
            <circle className="bd-accent-line" cx="135" cy="62" r="10" />
            <circle className="bd-line" cx="135" cy="62" r="5" />
            <path className="bd-line" d="M122 48v-6h12v6" />
            {/* ration pack */}
            <path className="bd-fill" d="M188 42h64v48h-64Z" />
            <path className="bd-dash" d="M188 54h64M188 78h64" />
            <text className="bd-text" x="220" y="70" textAnchor="middle">
              RATIONS
            </text>
            <path className="bd-dim" d="M34 116h252M34 110v12M286 110v12" />
            <text className="bd-text" x="160" y="128" textAnchor="middle">
              MAIN / 16 L / CLAMSHELL OPENS FLAT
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
