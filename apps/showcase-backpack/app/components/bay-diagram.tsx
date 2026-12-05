/** Section drawings for the three compartments — fine blueprint line art, no flat fills. */
export function BayDiagram({ kind }: { kind: number }) {
  return (
    <div className="bay-diagram" aria-hidden="true">
      {kind === 0 && (
        /* Main bay — clamshell exploded: organiser left, suspended sleeve right */
        <svg viewBox="0 -6 320 162" focusable="false">
          <path className="bd-dash" d="M8 14h304M8 110h304" />
          {/* Outer bay frame stops above the corner name lane */}
          <path className="bd-line" d="M24 20h272v82H24Z" />
          <path className="bd-dash" d="M160 20v82" />

          {/* Organiser panel — six card slots as line sleeves */}
          <path className="bd-line" d="M36 30h108v62H36Z" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              className="bd-line"
              d={`M44 ${38 + i * 9}h92`}
              strokeWidth="1.2"
            />
          ))}
          <path className="bd-accent-line" d="M44 38v50M90 38v50" />
          <rect className="bd-label-bg" x="36" y="4" width="108" height="14" />
          <text className="bd-text" x="90" y="15" textAnchor="middle">
            ORGANISER / 6 SLOTS
          </text>

          {/* Laptop sleeve — padded envelope, suspended, hatch as padding */}
          <path className="bd-line" d="M176 34h108v54H176Z" />
          <path className="bd-line" d="M184 42h92v32H184Z" />
          {Array.from({ length: 8 }, (_, i) => (
            <path className="bd-hatch" key={i} d={`M${190 + i * 10} 70l8-24`} />
          ))}
          {/* Suspension straps */}
          <path className="bd-accent-line" d="M186 34v-8M274 34v-8M186 26h88" />
          <path className="bd-accent-line" d="M176 96h108M176 90v12M284 90v12" />
          <rect className="bd-label-bg" x="176" y="4" width="108" height="14" />
          <text className="bd-text bd-text--accent" x="230" y="15" textAnchor="middle">
            LAPTOP SLEEVE
          </text>
          <rect className="bd-label-bg" x="188" y="78" width="84" height="12" />
          <text className="bd-text" x="230" y="88" textAnchor="middle">
            18 MM CLEAR
          </text>

          <path className="bd-dim" d="M24 118h272M24 112v12M296 112v12" />
          <text className="bd-text" x="160" y="140" textAnchor="middle">
            MAIN / 16 L / SLEEVE + ORGANISER
          </text>
        </svg>
      )}

      {kind === 1 && (
        /* Laptop bay — full-bleed 1:1 scale strip (distinct composition) */
        <svg className="bay-diagram--strip" viewBox="0 -6 320 162" focusable="false">
          <path className="bd-dash" d="M4 60h312" />
          {/* Side elevation — frame stops clear of corner bay__name labels */}
          <path className="bd-line" d="M16 28h288v64H16Z" />
          <path className="bd-line" d="M28 38h264v36H28Z" />
          {/* Padding channels */}
          {Array.from({ length: 14 }, (_, i) => (
            <path className="bd-hatch" key={i} d={`M${36 + i * 18} 70l12-26`} />
          ))}
          {/* Dual-side zip runs */}
          <path className="bd-accent-line" d="M28 38h264" />
          <path className="bd-accent-line" d="M28 74h264" />
          {/* Suspension gap dimension */}
          <path className="bd-accent-line" d="M16 98h288M16 92v12M304 92v12" />
          <path className="bd-dim" d="M8 28v64M4 28h8M4 92h8" />
          <rect className="bd-label-bg" x="36" y="4" width="248" height="14" />
          <text className="bd-text bd-text--accent" x="160" y="15" textAnchor="middle">
            1:1 SLEEVE STRIP · 16-INCH · DUAL ZIP
          </text>
          <rect className="bd-label-bg" x="48" y="118" width="224" height="14" />
          <text className="bd-text" x="160" y="129" textAnchor="middle">
            18 MM SUSPENSION / LAPTOP NEVER TOUCHES BASE
          </text>
        </svg>
      )}

      {kind === 2 && (
        /* Pocket — tool board with key loop, coin sleeve, pen slots */
        <svg viewBox="0 -6 320 162" focusable="false">
          <path className="bd-dash" d="M8 16h304M8 128h304" />
          {/* Pocket frame ends above the KEY/COIN/PEN lane */}
          <path className="bd-line" d="M40 24h240v72H40Z" />
          <path className="bd-dash" d="M40 36h240" />

          {/* Six vertical organiser slots — stop above the label lane */}
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i}>
              <path className="bd-line" d={`M${56 + i * 36} 44v44`} />
              <path className="bd-line" d={`M${64 + i * 36} 48v36`} />
            </g>
          ))}

          {/* Key loop — line ring */}
          <circle className="bd-accent-line" cx="74" cy="62" r="10" />
          <path className="bd-accent-line" d="M74 72v16" />
          <rect className="bd-label-bg" x="58" y="112" width="32" height="14" />
          <text className="bd-text" x="74" y="123" textAnchor="middle">
            KEY
          </text>

          {/* Coin sleeve — double circle, no fill */}
          <circle className="bd-line" cx="160" cy="62" r="12" />
          <circle className="bd-accent-line" cx="160" cy="62" r="7" />
          <rect className="bd-label-bg" x="140" y="112" width="40" height="14" />
          <text className="bd-text" x="160" y="123" textAnchor="middle">
            COIN
          </text>

          {/* Pen slot — outline only */}
          <path className="bd-accent-line" d="M230 48h10v36h-10Z" />
          <path className="bd-accent-line" d="M230 48h10l-5-8Z" />
          <rect className="bd-label-bg" x="220" y="112" width="30" height="14" />
          <text className="bd-text" x="235" y="123" textAnchor="middle">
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
