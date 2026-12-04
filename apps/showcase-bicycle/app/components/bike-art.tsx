/** CSS-only bicycle drawing. All geometry is expressed as clip-path polygons. */

const ASPECT = 2.6;

/**
 * Builds a thin quadrilateral between two points in the drawing's percentage
 * space. x is scaled by the box aspect ratio so tube thickness stays even.
 */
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

const FRAME_TUBES = [
  tubePolygon(46, 78, 36, 41, 2.6), // seat tube
  tubePolygon(36, 41, 69, 33, 2.2), // top tube
  tubePolygon(46, 78, 71, 47, 2.8), // down tube
  tubePolygon(69, 33, 71, 47, 3.2), // head tube
  tubePolygon(71, 47, 84, 74, 2.2), // fork
  tubePolygon(16, 74, 46, 78, 1.8), // chainstay
  tubePolygon(16, 74, 36, 41, 1.6), // seatstay
  tubePolygon(36, 41, 34, 25, 1.6), // seat post
  tubePolygon(69, 33, 65, 25, 1.6), // stem
  tubePolygon(59, 25, 70, 25, 1.6), // handlebar
  tubePolygon(46, 78, 53, 86, 1.4), // crank
] as const;

const SPOKES = [0, 45, 90, 135, 180, 225, 270, 315] as const;

export function Wheel({
  rotation = 0,
  className,
}: {
  rotation?: number;
  className?: string;
}) {
  return (
    <div className={["wheel", className].filter(Boolean).join(" ")}>
      <span className="wheel__tire" aria-hidden="true" />
      <span className="wheel__rim" aria-hidden="true" />
      <span
        className="wheel__spokes"
        style={{ transform: `rotate(${rotation}deg)` }}
        aria-hidden="true"
      >
        {SPOKES.map((angle) => (
          <span
            className="wheel__spoke"
            key={angle}
            style={{ transform: `rotate(${angle}deg)` }}
          />
        ))}
        <span className="wheel__valve" />
      </span>
      <span className="wheel__hub" aria-hidden="true" />
    </div>
  );
}

export function BikeSide({ className }: { className?: string }) {
  return (
    <div
      className={["bike", className].filter(Boolean).join(" ")}
      role="img"
      aria-label="SPOKE bicycle in side profile"
    >
      <Wheel className="bike__wheel bike__wheel--rear" />
      <Wheel className="bike__wheel bike__wheel--front" />
      <span className="bike__frame" aria-hidden="true">
        {FRAME_TUBES.map((clipPath, index) => (
          <span className="bike__tube" key={index} style={{ clipPath }} />
        ))}
      </span>
      <span className="bike__saddle" aria-hidden="true" />
      <span className="bike__chainring" aria-hidden="true" />
      <span className="bike__pedal" aria-hidden="true" />
    </div>
  );
}
