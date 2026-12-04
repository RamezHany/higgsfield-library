"use client";

import { PinnedSection, clamp } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const tiers = [
  {
    index: "01",
    name: "TOP",
    notes: "BERGAMOT / BITTER ORANGE / PINK PEPPER",
    window: "00:00 — 00:12",
    detail: "Cold-pressed peel from Calabria. Sharp, then gone in twelve minutes.",
  },
  {
    index: "02",
    name: "HEART",
    notes: "IRIS / ORRIS BUTTER / CARNATION",
    window: "00:12 — 04:00",
    detail: "Orris rhizomes aged three years. Powdery, cool, the centre of the perfume.",
  },
  {
    index: "03",
    name: "BASE",
    notes: "CEDAR / VETIVER / LABDANUM",
    window: "04:00 — 12:00",
    detail: "Virginia cedar, dry vetiver, resin. Holds the line to the last hour.",
  },
];

function elapsed(progress: number): string {
  const minutes = Math.round(progress * 720);
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

function phase(progress: number): string {
  if (progress >= 0.7) return "03 / BASE — DRY DOWN";
  if (progress >= 0.36) return "02 / HEART — BLOOM";
  return "01 / TOP — OPENING";
}

/** The dry-down of batch 07, drawn as three tiers that fill with scroll progress. */
export function ScentPyramid() {
  return (
    <PinnedSection
      className="pyramid"
      stageClassName="pyramid__stage"
      length="200vh"
      start="top"
      end="bottom"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = p >= 0.7 ? 2 : p >= 0.36 ? 1 : 0;

        return (
          <div className="pyramid__inner">
            <div className="pyramid__head">
              <span className="eyebrow">NOIR / 07 — SCENT PYRAMID</span>
              <span className="pyramid__phase">{phase(p)}</span>
            </div>

            <div className="pyramid__scene">
              <span
                className="pyramid__ghost"
                aria-hidden="true"
                style={{ transform: `translate3d(0, ${(0.5 - p) * 8}vh, 0)` }}
              >
                07
              </span>

              <div className="pyramid__flacon" aria-hidden="true">
                <span className="pyramid__cap" />
                <span className="pyramid__neck" />
                <span className="pyramid__body">
                  <span className="pyramid__liquid" style={{ height: `${14 + p * 74}%` }} />
                  <span className="pyramid__label">
                    NOIR
                    <br />
                    07
                  </span>
                </span>
              </div>

              <div className="pyramid__tiers">
                {tiers.map((tier, index) => {
                  const local = clamp((p - index * 0.33) / 0.34);
                  const style: CSSProperties = {
                    opacity: 0.28 + local * 0.72,
                    transform: `translate3d(${(1 - local) * -18}px, 0, 0)`,
                  };

                  return (
                    <div
                      className={index === active ? "tier is-active" : "tier"}
                      key={tier.index}
                      style={style}
                    >
                      <span className="tier__index">{tier.index}</span>
                      <div className="tier__main">
                        <span className="tier__name">{tier.name}</span>
                        <span className="tier__notes">{tier.notes}</span>
                        <span className="tier__detail">{tier.detail}</span>
                      </div>
                      <span className="tier__window">{tier.window}</span>
                      <span className="tier__bar" aria-hidden="true">
                        <span style={{ width: `${local * 100}%` }} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pyramid__foot">
              <span className="pyramid__clock">{elapsed(p)} / 12:00</span>
              <p>
                Scroll to move through the dry-down. Twenty-two percent concentrate changes
                shape for twelve hours on skin.
              </p>
              <span className="pyramid__percent">{Math.round(p * 100)}%</span>
            </div>
            <div className="pyramid__track" aria-hidden="true">
              <span style={{ width: `${p * 100}%` }} />
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
