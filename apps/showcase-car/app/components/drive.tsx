"use client";

import { ScrollScrub } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { TelemetryStrip } from "./car-art";

export function Drive() {
  return (
    <ScrollScrub className="drive" start="enter" end="exit">
      {(progress) => {
        const p = Math.min(1, Math.max(0, progress));
        const speed = String(Math.round(p * 260)).padStart(3, "0");
        const range = Math.round(p * 620);
        const charge = Math.round(p * 100);

        return (
          <div className="drive__inner" style={{ "--p": p } as CSSProperties}>
            <div className="drive__head">
              <span className="eyebrow">02 / 05 — Live figures</span>
              <span className="drive__head-note">Scrub the page · figures follow the scroll</span>
            </div>

            <div className="drive__readouts">
              <div className="drive__readout drive__readout--speed">
                <span className="drive__value" aria-live="off">
                  {speed}
                </span>
                <span className="drive__unit">km/h</span>
                <span className="drive__label">Governed top speed — scrub to climb</span>
              </div>
              <div className="drive__readout">
                <span className="drive__value">{range}</span>
                <span className="drive__unit">km</span>
                <span className="drive__label">WLTP range on one charge</span>
              </div>
              <div className="drive__readout drive__readout--small">
                <span className="drive__value">{charge}</span>
                <span className="drive__unit">%</span>
                <span className="drive__label">State of charge</span>
              </div>
            </div>

            <div className="drive__telemetry" aria-hidden="true">
              <TelemetryStrip />
              <span className="drive__marker" />
            </div>

            <div className="drive__foot">
              <p>0–100 km/h in 3.4 s. 480 hp on both axles. 620 km between plugs.</p>
              <p>92 kWh usable · 800 V architecture</p>
            </div>
          </div>
        );
      }}
    </ScrollScrub>
  );
}
