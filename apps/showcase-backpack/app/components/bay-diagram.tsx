/** Section drawings for the three compartments — fine blueprint line art, no flat fills. */
export function BayDiagram({ kind }: { kind: number }) {
  return (
    <div className="bay-diagram" aria-hidden="true">
      {kind === 0 && (
        /* Main bay — clamshell exploded: organiser left, suspended sleeve right */
        <svg viewBox="0 0 320 150" focusable="false">
          <path className="bd-dash" d="M8 14h304M8 116h304" />
          <path className="bd-line" d="M24 20h272v88H24Z" />
          <path className="bd-dash" d="M160 20v88" />

          {/* Organiser panel — six card slots as line sleeves */}
          <path className="bd-line" d="M36 30h108v68H36Z" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              className="bd-line"
              d={`M44 ${38 + i * 10}h92`}
              strokeWidth="1.2"
            />
          ))}
          <path className="bd-accent-line" d="M44 38v56M90 38v56" />
          <rect className="bd-label-bg" x="36" y="4" width="108" height="14" />
          <text className="bd-text" x="90" y="15" textAnchor="middle">
            ORGANISER / 6 SLOTS
          </text>

          {/* Laptop sleeve — padded envelope, suspended, hatch as padding */}
          <path className="bd-line" d="M176 34h108v60H176Z" />
          <path className="bd-line" d="M184 42h92v36H184Z" />
          {Array.from({ length: 8 }, (_, i) => (
            <path className="bd-hatch" key={i} d={`M${190 + i * 10} 76l8-28`} />
          ))}
          {/* Suspension straps */}
          <path className="bd-accent-line" d="M186 34v-8M274 34v-8M186 26h88" />
          <path className="bd-accent-line" d="M176 102h108M176 96v12M284 96v12" />
          <rect className="bd-label-bg" x="176" y="4" width="108" height="14" />
          <text className="bd-text bd-text--accent" x="230" y="15" textAnchor="middle">
            LAPTOP SLEEVE
          </text>
          <text className="bd-text" x="230" y="90" textAnchor="middle">
            18 MM CLEAR
          </text>

          <path className="bd-dim" d="M24 122h272M24 116v12M296 116v12" />
          <text className="bd-text" x="160" y="142" textAnchor="middle">
            MAIN / 16 L / SLEEVE + ORGANISER
          </text>
        </svg>
      )}

      {kind === 1 && (
        /* Laptop bay — full-bleed 1:1 scale strip (distinct composition) */
        <svg className="bay-diagram--strip" viewBox="0 0 320 150" focusable="false">
          <path className="bd-dash" d="M4 65h312" />
          {/* Side elevation of suspended sleeve — long horizontal strip */}
          <path className="bd-line" d="M16 28h288v74H16Z" />
          <path className="bd-line" d="M28 40h264v42H28Z" />
          {/* Padding channels */}
          {Array.from({ length: 14 }, (_, i) => (
            <path className="bd-hatch" key={i} d={`M${36 + i * 18} 78l12-30`} />
          ))}
          {/* Dual-side zip runs */}
          <path className="bd-accent-line" d="M28 40h264" />
          <path className="bd-accent-line" d="M28 82h264" />
          {/* Suspension gap dimension */}
          <path className="bd-accent-line" d="M16 102h288M16 96v12M304 96v12" />
          <path className="bd-dim" d="M8 28v74M4 28h8M4 102h8" />
          <rect className="bd-label-bg" x="36" y="4" width="248" height="14" />
          <text className="bd-text bd-text--accent" x="160" y="15" textAnchor="middle">
            1:1 SLEEVE STRIP · 16-INCH · DUAL ZIP
          </text>
          <text className="bd-text" x="160" y="136" textAnchor="middle">
            18 MM SUSPENSION / LAPTOP NEVER TOUCHES BASE
          </text>
        </svg>
      )}

      {kind === 2 && (
        /* Pocket — tool board with key loop, coin sleeve, pen slots */
        <svg viewBox="0 0 320 150" focusable="false">
          <path className="bd-dash" d="M8 16h304M8 114h304" />
          <path className="bd-line" d="M40 24h240v80H40Z" />
          <path className="bd-dash" d="M40 36h240" />

          {/* Six vertical organiser slots */}
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i}>
              <path className="bd-line" d={`M${56 + i * 36} 44v52`} />
              <path className="bd-line" d={`M${64 + i * 36} 48v40`} />
            </g>
          ))}

          {/* Key loop — line ring */}
          <circle className="bd-accent-line" cx="74" cy="68" r="10" />
          <path className="bd-accent-line" d="M74 78v14" />
          <text className="bd-text" x="74" y="108" textAnchor="middle">
            KEY
          </text>

          {/* Coin sleeve — double circle, no fill */}
          <circle className="bd-line" cx="160" cy="68" r="12" />
          <circle className="bd-accent-line" cx="160" cy="68" r="7" />
          <text className="bd-text" x="160" y="108" textAnchor="middle">
            COIN
          </text>

          {/* Pen slot — outline only */}
          <path className="bd-accent-line" d="M230 48h10v44h-10Z" />
          <path className="bd-accent-line" d="M230 48h10l-5-8Z" />
          <text className="bd-text" x="235" y="108" textAnchor="middle">
            PEN
          </text>

          <rect className="bd-label-bg" x="40" y="4" width="240" height="14" />
          <text className="bd-text" x="160" y="15" textAnchor="middle">
            POCKET / 2 L / TOOL BOARD
          </text>
        </svg>
      )}
    </div>
  );
}
