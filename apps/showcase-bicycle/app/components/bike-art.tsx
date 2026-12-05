/**
 * Original SVG drawings for SPOKE. Everything here is hand-authored vector
 * geometry: tyres, rims, spokes, frame tubes, chainring teeth, chain, cassette,
 * derailleur, brake rotors, and dimension lines. No images or borrowed assets.
 */

const ASPECT = 2.6;

/** Kept as a helper for clip-path based details that still use CSS geometry. */
export function tubePolygon(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  thickness = 2,
): string {
  const u1 = x1 * ASPECT;
  const v1 = y1;
  const u2 = x2 * ASPECT;
  const v2 = y2;
  const dx = u2 - u1;
  const dy = v2 - v1;
  const length = Math.hypot(dx, dy) || 1;
  const nx = (-dy / length) * (thickness / 2);
  const ny = (dx / length) * (thickness / 2);
  const points: Array<[number, number]> = [
    [u1 + nx, v1 + ny],
    [u2 + nx, v2 + ny],
    [u2 - nx, v2 - ny],
    [u1 - nx, v1 - ny],
  ];

  return `polygon(${points
    .map(([u, v]) => `${(u / ASPECT).toFixed(3)}% ${v.toFixed(3)}%`)
    .join(", ")})`;
}

const WHEEL_SPOKES = Array.from({ length: 24 }, (_, index) => index * 15);

/** A complete 700c wheel: knobby tread, double rim, 24 spokes, hub and valve. */
export function Wheel({
  rotation = 0,
  className,
}: {
  rotation?: number;
  className?: string;
}) {
  return (
    <svg
      className={["wheel", className].filter(Boolean).join(" ")}
      viewBox="-120 -120 240 240"
      role="img"
      aria-label="700c wheel with 24 spokes, rim, hub and valve"
    >
      <circle className="wheel__tread" r="113" />
      <circle className="wheel__tire" r="107" />
      <circle className="wheel__rim" r="93" />
      <circle className="wheel__rim-inner" r="88" />
      <circle className="wheel__rotor" r="54" />
      {/* SVG rotate() without a centre turns around the wheel hub at (0, 0). */}
      <g className="wheel__spokes" transform={`rotate(${rotation})`}>
        {WHEEL_SPOKES.map((angle) => {
          const radians = (angle * Math.PI) / 180;
          const x = Math.cos(radians);
          const y = Math.sin(radians);
          return (
            <g key={angle}>
              <line x1={x * 18} y1={y * 18} x2={x * 90} y2={y * 90} />
              <circle className="wheel__nipple" cx={x * 90} cy={y * 90} r="2" />
            </g>
          );
        })}
        <rect className="wheel__valve" x="-3" y="-110" width="6" height="13" />
      </g>
      <circle className="wheel__hub" r="16" />
      <circle className="wheel__hub-core" r="6" />
    </svg>
  );
}

const CHAINRING_TEETH = Array.from({ length: 26 }, (_, index) => index * (360 / 26));
const TEETH = Array.from({ length: 11 }, (_, index) => 11 + index * 3);

/** Full side elevation: frame triangle, transmission, brakes and measurements. */
export function BikeSide({ className }: { className?: string }) {
  return (
    <svg
      className={["bike", className].filter(Boolean).join(" ")}
      viewBox="0 0 1000 430"
      role="img"
      aria-label="SPOKE 6061 aluminium bicycle in side profile with drivetrain and dimensions"
    >
      <g className="bike-svg__grid" aria-hidden="true">
        <line x1="40" y1="300" x2="960" y2="300" />
        <line x1="185" y1="40" x2="185" y2="410" />
        <line x1="815" y1="40" x2="815" y2="410" />
        <line x1="430" y1="40" x2="430" y2="410" />
      </g>

      {/* rolling stock — filled tyre walls, rim and hub */}
      <g className="bike-svg__wheel" transform="translate(185 300)">
        <circle className="bike-svg__tire-fill" r="112" />
        <circle className="bike-svg__tire-hole" r="96" />
        <circle className="bike-svg__rim" r="93" />
        <circle className="bike-svg__rotor" r="52" />
        <circle className="bike-svg__hub" r="14" />
        {WHEEL_SPOKES.slice(0, 12).map((angle) => {
          const r = (angle * Math.PI) / 180;
          return (
            <line
              key={angle}
              x1={Math.cos(r) * 17}
              y1={Math.sin(r) * 17}
              x2={Math.cos(r) * 90}
              y2={Math.sin(r) * 90}
            />
          );
        })}
      </g>
      <g className="bike-svg__wheel" transform="translate(815 300)">
        <circle className="bike-svg__tire-fill" r="112" />
        <circle className="bike-svg__tire-hole" r="96" />
        <circle className="bike-svg__rim" r="93" />
        <circle className="bike-svg__rotor" r="52" />
        <circle className="bike-svg__hub" r="14" />
        {WHEEL_SPOKES.slice(0, 12).map((angle) => {
          const r = (angle * Math.PI) / 180;
          return (
            <line
              key={angle}
              x1={Math.cos(r) * 17}
              y1={Math.sin(r) * 17}
              x2={Math.cos(r) * 90}
              y2={Math.sin(r) * 90}
            />
          );
        })}
      </g>

      {/* main triangle and fork — filled tube polygons, not thin strokes */}
      <g className="bike-svg__tubes">
        <polygon className="bike-svg__tube-fill" points="185,292 430,292 430,308 185,308" />
        <polygon className="bike-svg__tube-fill" points="178,308 342,148 358,156 194,312" />
        <polygon className="bike-svg__tube-fill" points="342,148 438,308 422,312 334,156" />
        <polygon className="bike-svg__tube-fill" points="350,148 690,162 690,178 350,162" />
        <polygon className="bike-svg__tube-fill" points="422,292 720,224 704,240 414,308" />
        <polygon className="bike-svg__tube-fill bike-svg__tube-fill--head" points="682,162 720,224 700,238 668,174" />
        <polygon className="bike-svg__tube-fill bike-svg__tube-fill--fork" points="712,228 815,294 815,306 704,240" />
        <polygon className="bike-svg__tube-fill bike-svg__tube-fill--fork" points="712,238 815,304 815,314 704,250" />
        <polygon className="bike-svg__tube-fill bike-svg__tube-fill--thin" points="346,155 338,116 348,114 356,153" />
        <polygon className="bike-svg__tube-fill bike-svg__tube-fill--thin" points="690,170 654,136 662,130 698,164" />
        <path
          className="bike-svg__bar"
          d="M654 136 C 628 132, 608 142, 606 158 C 604 178, 618 192, 632 196"
        />
      </g>

      {/* saddle, contact points and bottle bosses */}
      <polygon className="bike-svg__saddle" points="294,112 392,110 374,124 312,126" />
      <rect className="bike-svg__boss" x="555" y="256" width="8" height="8" />
      <rect className="bike-svg__boss" x="578" y="246" width="8" height="8" />

      {/* transmission: chainring teeth, chain, cassette and derailleur */}
      <g className="bike-svg__drive">
        <circle className="bike-svg__chainring" cx="430" cy="300" r="42" />
        {CHAINRING_TEETH.map((angle) => {
          const r = (angle * Math.PI) / 180;
          return (
            <line
              key={angle}
              x1={430 + Math.cos(r) * 42}
              y1={300 + Math.sin(r) * 42}
              x2={430 + Math.cos(r) * 49}
              y2={300 + Math.sin(r) * 49}
            />
          );
        })}
        <circle className="bike-svg__crank-center" cx="430" cy="300" r="11" />
        <line className="bike-svg__crank" x1="430" y1="300" x2="472" y2="352" />
        <rect className="bike-svg__pedal" x="458" y="350" width="42" height="10" />
        <line className="bike-svg__chain" x1="185" y1="282" x2="430" y2="258" />
        <line className="bike-svg__chain" x1="185" y1="318" x2="430" y2="342" />
        <circle className="bike-svg__cog" cx="185" cy="300" r="21" />
        <circle className="bike-svg__cog-inner" cx="185" cy="300" r="12" />
        <path
          className="bike-svg__derailleur"
          d="M205 316 L236 326 L250 352 M218 330 L248 338 M250 352 L280 360"
        />
        <circle className="bike-svg__jockey" cx="250" cy="352" r="12" />
        <circle className="bike-svg__jockey" cx="280" cy="360" r="12" />
        <circle className="bike-svg__jockey-core" cx="250" cy="352" r="3" />
        <circle className="bike-svg__jockey-core" cx="280" cy="360" r="3" />
      </g>

      {/* disc brakes */}
      <g className="bike-svg__brakes">
        <rect x="151" y="232" width="26" height="15" />
        <rect x="823" y="232" width="26" height="15" />
        <line x1="164" y1="247" x2="185" y2="300" />
        <line x1="836" y1="247" x2="815" y2="300" />
      </g>

      {/* measurement marks and drawing labels */}
      <g className="bike-svg__measure" aria-hidden="true">
        <line x1="185" y1="392" x2="815" y2="392" />
        <line x1="185" y1="384" x2="185" y2="400" />
        <line x1="815" y1="384" x2="815" y2="400" />
        <line x1="430" y1="386" x2="430" y2="398" />
      </g>
      <text className="bike-svg__label" x="500" y="385" textAnchor="middle">
        1,012 MM WHEELBASE
      </text>
      <text className="bike-svg__label" x="468" y="145">
        6061-T6
      </text>
      <text className="bike-svg__label bike-svg__label--accent" x="444" y="417">
        SPOKE / 01
      </text>
      <text className="bike-svg__label" x="735" y="406" textAnchor="end">
        700C × 32 MM
      </text>
    </svg>
  );
}

/** Compact geometry sheet used in the specification section. */
export function GeometrySheet() {
  return (
    <svg
      className="geometry-sheet"
      viewBox="0 0 600 360"
      role="img"
      aria-label="Frame geometry sheet with head angle, seat angle and wheelbase dimensions"
    >
      <g className="geometry-sheet__grid" aria-hidden="true">
        {Array.from({ length: 11 }, (_, index) => (
          <line key={`v${index}`} x1={index * 60} y1="20" x2={index * 60} y2="340" />
        ))}
        {Array.from({ length: 7 }, (_, index) => (
          <line key={`h${index}`} x1="20" y1={20 + index * 53} x2="580" y2={20 + index * 53} />
        ))}
      </g>
      <line className="geometry-sheet__tube" x1="90" y1="300" x2="250" y2="80" />
      <line className="geometry-sheet__tube" x1="250" y1="80" x2="430" y2="105" />
      <line className="geometry-sheet__tube" x1="250" y1="80" x2="270" y2="300" />
      <line className="geometry-sheet__tube" x1="430" y1="105" x2="460" y2="175" />
      <line className="geometry-sheet__tube" x1="460" y1="175" x2="540" y2="300" />
      <line className="geometry-sheet__tube-thin" x1="90" y1="300" x2="270" y2="300" />
      <circle className="geometry-sheet__node" cx="250" cy="80" r="7" />
      <circle className="geometry-sheet__node" cx="430" cy="105" r="7" />
      <circle className="geometry-sheet__node" cx="270" cy="300" r="7" />
      <circle className="geometry-sheet__node" cx="90" cy="300" r="7" />
      <circle className="geometry-sheet__hub" cx="540" cy="300" r="16" />
      <path className="geometry-sheet__angle" d="M400 105 A 40 40 0 0 1 431 140" />
      <text className="geometry-sheet__label geometry-sheet__label--accent" x="400" y="92">
        72.5°
      </text>
      <text className="geometry-sheet__label" x="286" y="120">
        73.5°
      </text>
      <g className="geometry-sheet__measure" aria-hidden="true">
        <line x1="90" y1="332" x2="540" y2="332" />
        <line x1="90" y1="324" x2="90" y2="340" />
        <line x1="540" y1="324" x2="540" y2="340" />
        <line x1="270" y1="326" x2="270" y2="338" />
      </g>
      <text className="geometry-sheet__label" x="315" y="327" textAnchor="middle">
        1,012 MM
      </text>
      <text className="geometry-sheet__caption" x="20" y="28">
        FIG. 05 — SIZE 54 / ALL DIMENSIONS IN MILLIMETRES
      </text>
    </svg>
  );
}
