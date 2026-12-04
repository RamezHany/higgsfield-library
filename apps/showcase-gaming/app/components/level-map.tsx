"use client";

import { ScrollScrub } from "@higgsfield/motion";

type Cell = {
  col: number;
  row: number;
  kind: "start" | "room" | "path" | "accent" | "exit";
  label?: string;
};

/* Traversal order is the route through the game: quarry, hollow, spire. */
const cells: Cell[] = [
  { col: 1, row: 2, kind: "start", label: "IN" },
  { col: 2, row: 2, kind: "room" },
  { col: 3, row: 2, kind: "room" },
  { col: 4, row: 2, kind: "accent" },
  { col: 4, row: 3, kind: "path" },
  { col: 4, row: 4, kind: "path" },
  { col: 2, row: 4, kind: "room" },
  { col: 3, row: 4, kind: "room" },
  { col: 4, row: 5, kind: "room" },
  { col: 5, row: 5, kind: "room" },
  { col: 6, row: 5, kind: "accent" },
  { col: 7, row: 5, kind: "room" },
  { col: 8, row: 5, kind: "room" },
  { col: 8, row: 4, kind: "path" },
  { col: 8, row: 3, kind: "path" },
  { col: 8, row: 2, kind: "room" },
  { col: 9, row: 2, kind: "room" },
  { col: 10, row: 2, kind: "accent" },
  { col: 11, row: 2, kind: "room" },
  { col: 12, row: 2, kind: "exit", label: "OUT" },
  { col: 7, row: 7, kind: "room" },
  { col: 9, row: 7, kind: "room" },
];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function LevelMap() {
  return (
    <section className="map" id="map">
      <ScrollScrub className="map__scroll">
        {(progress) => {
          const p = clamp01(progress);
          const revealed = Math.min(cells.length, Math.floor(p * cells.length));

          return (
            <div className="map__stage shell">
              <div className="map__head">
                <div>
                  <span className="eyebrow">02 / Level map</span>
                  <h2>Drawn as you descend.</h2>
                </div>
                <p>
                  One run of HOLLOW SIGNAL in twenty-two nodes. The route is
                  fixed; which doors are already open is not.
                </p>
              </div>

              <div className="map__grid" aria-hidden="true">
                {cells.map((cell, index) => {
                  const local = clamp01(p * cells.length - index);
                  return (
                    <span
                      key={index}
                      className="map__cell"
                      data-kind={cell.kind}
                      data-label={cell.label}
                      style={{
                        gridColumn: cell.col,
                        gridRow: cell.row,
                        opacity: 0.12 + local * 0.88,
                        transform: `scale(${0.68 + local * 0.32})`,
                      }}
                    />
                  );
                })}
                <span className="map__scan" style={{ left: `${p * 100}%` }} />
              </div>

              <div className="map__foot">
                <span className="eyebrow">
                  TRACE / {String(revealed).padStart(2, "0")} OF {cells.length}{" "}
                  NODES
                </span>
                <div className="map__bar">
                  <span style={{ width: `${p * 100}%` }} />
                </div>
                <span className="eyebrow">SECTOR 01 → 03</span>
              </div>
            </div>
          );
        }}
      </ScrollScrub>
    </section>
  );
}
