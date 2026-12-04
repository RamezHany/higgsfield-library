"use client";

import { PinnedSection, clamp } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const layers = [
  {
    index: "01",
    name: "WAX",
    label: "SOY BLEND / 220 G",
    detail:
      "A soy blend chosen for a flat melt pool. No paraffin, no dye, no tunnel left down the side of the jar.",
  },
  {
    index: "02",
    name: "WICK",
    label: "COTTON / 5 MM TRIM",
    detail:
      "Cotton, centred by hand and trimmed to five millimetres. The small flame is deliberate — the jar runs cooler and longer.",
  },
  {
    index: "03",
    name: "SCENT",
    label: "8% OIL / SIX FORMULAS",
    detail:
      "Fragrance oil stirred in at 62°C, then rested for ten days. The formula is dosed to read at room temperature, not over a burning wick.",
  },
];

function layerProgress(p: number, index: number): number {
  return clamp((p - index * 0.3) / 0.42);
}

/** A pinned cutaway: wax, wick and scent take the jar one layer at a time. */
export function WaxLayers() {
  return (
    <PinnedSection
      className="layers"
      stageClassName="layers__stage"
      length="220vh"
      start="top"
      end="bottom"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = p >= 0.66 ? 2 : p >= 0.33 ? 1 : 0;
        const waxOn = 0.32 + layerProgress(p, 0) * 0.68;
        const wickOn = 0.24 + layerProgress(p, 1) * 0.76;
        const scentOn = 0.2 + layerProgress(p, 2) * 0.8;
        const trackStyle = { width: `${p * 100}%` } as CSSProperties;

        return (
          <div className="layers__inner">
            <div className="layers__head">
              <span className="eyebrow">WICK / 06 — ANATOMY</span>
              <span>
                LAYER 0{active + 1} / 03 — {layers[active].name}
              </span>
            </div>

            <div className="layers__scene">
              <div className="layers__diagram" aria-hidden="true">
                <span className="layers__axis" />
                <span className="layers__wax" style={{ opacity: waxOn }} />
                <span className="layers__surface" style={{ opacity: waxOn }} />
                <span className="layers__wick" style={{ opacity: wickOn }} />
                <span className="layers__scent" style={{ opacity: scentOn }}>
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="layers__diagram-label">CUT / 06</span>
              </div>

              <div className="layers__list">
                {layers.map((layer, index) => {
                  const local = layerProgress(p, index);
                  const barStyle = { width: `${local * 100}%` } as CSSProperties;
                  const rowStyle = { opacity: 0.42 + local * 0.58 } as CSSProperties;

                  return (
                    <div
                      className={index === active ? "layer is-active" : "layer"}
                      style={rowStyle}
                      key={layer.index}
                    >
                      <span className="layer__index">{layer.index}</span>
                      <div className="layer__main">
                        <span className="layer__name">{layer.name}</span>
                        <span className="layer__label">{layer.label}</span>
                        <span className="layer__detail">{layer.detail}</span>
                      </div>
                      <span className="layer__bar" aria-hidden="true">
                        <span style={barStyle} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="layers__foot">
              <span>POURED IN BATCHES OF 120</span>
              <span>{Math.round(p * 100)}%</span>
            </div>
            <div className="layers__track" aria-hidden="true">
              <span style={trackStyle} />
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
