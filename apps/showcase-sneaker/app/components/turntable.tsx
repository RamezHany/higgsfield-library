"use client";

import { ScrollScrub } from "@higgsfield/motion";
import { ShoeDrawing } from "./shoe-art";

function viewFor(angle: number) {
  if (angle < 30 || angle >= 330) return "LATERAL / OUTSIDE";
  if (angle < 90) return "FRONT THREE-QUARTER";
  if (angle < 150) return "MEDIAL / INSIDE";
  if (angle < 210) return "HEEL / REAR";
  if (angle < 270) return "LATERAL THREE-QUARTER";
  return "TOE / FOREFOOT";
}

export function Turntable() {
  return (
    <section className="turntable" id="turntable">
      <ScrollScrub className="turntable__scroll" start="top" end="bottom">
        {(progress) => {
          const angle = Math.round(progress * 360);
          const showBack = angle > 90 && angle < 270;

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
                  <span />
                </div>
                <div
                  className="shoe"
                  style={{ transform: `rotateY(${angle}deg)` }}
                  role="img"
                  aria-label={`GW/01 Field Runner at ${angle} degrees, ${viewFor(angle)} view`}
                >
                  <div className="shoe__face">
                    <ShoeDrawing />
                  </div>
                  <div className="shoe__face shoe__face--back">
                    <ShoeDrawing back />
                  </div>
                </div>
                <div className="turntable__floor" aria-hidden="true" />
                <span className="turntable__ghost" aria-hidden="true">
                  {showBack ? "01" : "GW"}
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
