"use client";

import { ScrollScrub } from "@motion-commons/motion";
import { ShoeDrawing } from "./shoe-art";

function viewFor(angle: number) {
  if (angle < 30 || angle >= 330) return "LATERAL / OUTSIDE";
  if (angle < 90) return "FRONT THREE-QUARTER";
  if (angle < 150) return "MEDIAL / INSIDE";
  if (angle < 210) return "HEEL / REAR";
  if (angle < 270) return "LATERAL THREE-QUARTER";
  return "TOE / FOREFOOT";
}

function shoeView(angle: number): "lateral" | "threeQuarter" | "toe" | "heel" | "medial" {
  if (angle < 30 || angle >= 330) return "lateral";
  if (angle < 75) return "threeQuarter";
  if (angle < 120) return "toe";
  if (angle < 165) return "medial";
  if (angle < 240) return "heel";
  if (angle < 300) return "threeQuarter";
  return "toe";
}

export function Turntable() {
  return (
    <section className="turntable" id="turntable">
      <ScrollScrub className="turntable__scroll" start="top" end="bottom">
        {(progress) => {
          /* First readable angle on entry — never a stuck 000° widget. */
          const angle = Math.min(359, Math.round(24 + progress * 335));
          const view = shoeView(angle);
          const tilt = Math.sin((angle * Math.PI) / 180) * 8;

          return (
            <div className="turntable__stage">
              <div className="turntable__head shell">
                <div>
                  <span className="eyebrow">02 / Turntable</span>
                  <h2>One shoe. 360°.</h2>
                </div>
                <p>
                  Turn the GW/01. The lugged outsole wraps a recycled upper, and
                  the profile reads differently from every quarter.
                </p>
              </div>

              <div className="turntable__scene">
                <div className="turntable__orbit" aria-hidden="true">
                  <span
                    style={{
                      transform: `rotate(${angle}deg) translateY(calc(-1 * min(29vw, 240px)))`,
                    }}
                  />
                </div>
                <div
                  className="shoe shoe--flat"
                  style={{ transform: `rotateZ(${tilt}deg)` }}
                  role="img"
                  aria-label={`GW/01 Field Runner at ${angle} degrees, ${viewFor(angle)} view`}
                >
                  <div className="shoe__face shoe__face--single" key={view}>
                    <ShoeDrawing view={view} />
                  </div>
                </div>
                <div className="turntable__floor" aria-hidden="true" />
                <span className="turntable__ghost" aria-hidden="true">
                  {view === "heel" ? "01" : "GW"}
                </span>
              </div>

              <div className="turntable__readout shell">
                <div className="turntable__angle">
                  {String(angle).padStart(3, "0")}
                  <span>°</span>
                </div>
                <div className="turntable__view">{viewFor(angle)}</div>
                <div className="turntable__rail" aria-hidden="true">
                  <span style={{ width: `${progress * 100}%` }} />
                </div>
              </div>
            </div>
          );
        }}
      </ScrollScrub>
    </section>
  );
}
