"use client";

import { ScrollScrub } from "@higgsfield/motion";

function viewFor(angle: number) {
  if (angle < 30 || angle >= 330) return "LATERAL / OUTSIDE";
  if (angle < 90) return "FRONT THREE-QUARTER";
  if (angle < 150) return "MEDIAL / INSIDE";
  if (angle < 210) return "HEEL / REAR";
  if (angle < 270) return "LATERAL THREE-QUARTER";
  return "TOE / FOREFOOT";
}

function ShoeFace({ back = false }: { back?: boolean }) {
  return (
    <div className={`shoe__face${back ? " shoe__face--back" : ""}`}>
      <div className="shoe__upper" />
      <div className="shoe__collar" />
      <div className="shoe__toe" />
      <div className="shoe__heel" />
      <div className="shoe__strap" />
      <div className="shoe__mark" />
      <div className="shoe__laces">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="shoe__outsole" />
      <div className="shoe__lugs">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  );
}

export function Turntable() {
  return (
    <section className="turntable" id="turntable">
      <ScrollScrub className="turntable__scroll" start="top" end="bottom">
        {(progress) => {
          const angle = Math.round(progress * 360);

          return (
            <div className="turntable__stage">
              <div className="turntable__head shell">
                <div>
                  <span className="eyebrow">02 / Turntable</span>
                  <h2>One shoe. Three hundred sixty degrees.</h2>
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
                  <ShoeFace />
                  <ShoeFace back />
                </div>
                <div className="turntable__floor" aria-hidden="true" />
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
