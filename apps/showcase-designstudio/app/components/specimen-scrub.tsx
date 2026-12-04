"use client";

import { ScrollScrub, clamp, easeOutCubic, lerp } from "@higgsfield/motion";

const MAX_COLUMNS = 12;

/** A type specimen and its column grid resolve together as the viewport travels. */
export function SpecimenScrub() {
  return (
    <ScrollScrub className="specimen" start="top" end="bottom">
      {(progress) => {
        const p = clamp(progress);
        const eased = easeOutCubic(p);
        const size = lerp(12, 33, eased);
        const tracking = lerp(-0.085, -0.02, eased);
        const columns = Math.max(4, Math.round(lerp(4, MAX_COLUMNS, p)));
        const liveCell = Math.min(columns - 1, Math.floor(p * columns));
        const points = Math.round(lerp(96, 384, eased));

        return (
          <div className="specimen__stage">
            <div className="specimen__head">
              <span className="eyebrow">01 / LIVE SPECIMEN — GRID 04 TO 12</span>
              <span className="specimen__counter">
                {String(Math.round(p * 100)).padStart(3, "0")}
              </span>
            </div>

            <div className="specimen__field">
              <div
                className="specimen__glyph"
                style={{ fontSize: `${size}vw`, letterSpacing: `${tracking}em` }}
                aria-hidden="true"
              >
                08
              </div>

              <div
                className="specimen__columns"
                style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
                aria-hidden="true"
              >
                {Array.from({ length: columns }, (_, index) => (
                  <span
                    key={index}
                    className={index === liveCell ? "specimen__cell is-live" : "specimen__cell"}
                    style={{ opacity: lerp(0.28, 1, eased) }}
                  />
                ))}
              </div>
            </div>

            <div className="specimen__readout">
              <div className="specimen__metric">
                <span>SIZE</span>
                <strong>{points} PT</strong>
              </div>
              <div className="specimen__metric">
                <span>COLUMNS</span>
                <strong>{String(columns).padStart(2, "0")}</strong>
              </div>
              <div className="specimen__metric">
                <span>BASELINE</span>
                <strong>12 / 16</strong>
              </div>
              <div className="specimen__bar" aria-hidden="true">
                <span style={{ width: `${p * 100}%` }} />
              </div>
            </div>
          </div>
        );
      }}
    </ScrollScrub>
  );
}
