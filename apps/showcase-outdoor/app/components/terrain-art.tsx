/** CSS-only ridgelines. Each plane can be shifted by the scroll render prop. */

export function TerrainArt({
  back = 0,
  mid = 0,
  front = 0,
  sun = 0,
  className,
}: {
  back?: number;
  mid?: number;
  front?: number;
  sun?: number;
  className?: string;
}) {
  return (
    <div
      className={["terrain", className].filter(Boolean).join(" ")}
      aria-hidden="true"
    >
      <span className="terrain__sun" style={{ transform: `translate3d(0, ${sun}px, 0)` }} />
      <span
        className="terrain__plane terrain__plane--back"
        style={{ transform: `translate3d(${back}%, 0, 0)` }}
      />
      <span
        className="terrain__plane terrain__plane--mid"
        style={{ transform: `translate3d(${mid}%, 0, 0)` }}
      />
      <span
        className="terrain__plane terrain__plane--front"
        style={{ transform: `translate3d(${front}%, 0, 0)` }}
      />
      <span className="terrain__floor" />
    </div>
  );
}
