"use client";

import { PinnedSection, clamp } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { DryFlacon } from "./drawings";

const tiers = [
  {
    index: "01",
    name: "TOP",
    notes: "BERGAMOT / BITTER ORANGE / PINK PEPPER",
    window: "00:00 — 00:12",
    detail: "Cold-pressed peel from Calabria. Sharp, then gone in twelve minutes.",
    mark: 0,
  },
  {
    index: "02",
    name: "HEART",
    notes: "IRIS / ORRIS BUTTER / CARNATION",
    window: "00:12 — 04:00",
    detail: "Orris rhizomes aged three years. Powdery, cool, the centre of the perfume.",
    mark: 0.36,
  },
  {
    index: "03",
    name: "BASE",
    notes: "CEDAR / VETIVER / LABDANUM",
    window: "04:00 — 12:00",
    detail: "Virginia cedar, dry vetiver, resin. Holds the line to the last hour.",
    mark: 0.7,
  },
];

function elapsed(progress: number): string {
  const minutes = 2 + Math.round(progress * 718);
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
      length="12vh"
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
              <div className="pyramid__flacon">
                <DryFlacon progress={p} />
                <span className="pyramid__flacon-meta" aria-hidden="true">
                  <span>FIG. 02 / DRY DOWN</span>
                  <span>NOIR / 07 · 50 ML · 22% · BATCH 07</span>
                  <span>12 HOURS ON SKIN</span>
                </span>
              </div>

              <div className="pyramid__tiers" data-active={String(active)}>
                {tiers.map((tier, index) => {
                  const isActive = index === active;
                  const detailStyle: CSSProperties = {
                    opacity: isActive ? 1 : 0,
                    maxHeight: isActive ? "6rem" : 0,
                    overflow: "hidden",
                    margin: isActive ? undefined : 0,
                    pointerEvents: isActive ? "auto" : "none",
                  };

                  return (
                    <div
                      className={isActive ? "tier is-active" : "tier"}
                      key={tier.index}
                      data-active={isActive ? "true" : "false"}
                      aria-hidden={!isActive}
                    >
                      <span className="tier__index">{tier.index}</span>
                      <div className="tier__main">
                        <span className="tier__name">{tier.name}</span>
                        <span className="tier__notes">{tier.notes}</span>
                        <span className="tier__detail" style={detailStyle}>
                          {tier.detail}
                        </span>
                      </div>
                      <span className="tier__window" style={{ opacity: isActive ? 1 : 0.35 }}>
                        {tier.window}
                      </span>
                      <span className="tier__bar" aria-hidden="true">
                        <span style={{ width: isActive ? "100%" : index < active ? "100%" : "0%" }} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pyramid__foot">
              <div className="pyramid__timeline" aria-hidden="true">
                <div className="pyramid__clock-row">
                  <span className="pyramid__clock">{elapsed(p)}</span>
                  <span className="pyramid__clock-end">12:00</span>
                </div>
                <div className="pyramid__scale">
                  <span className="pyramid__scale-fill" style={{ width: `${p * 100}%` }} />
                  {tiers.map((tier, index) => (
                    <span
                      key={tier.index}
                      className={
                        active === index
                          ? "pyramid__mark is-active"
                          : "pyramid__mark"
                      }
                      data-align={
                        index === 0 ? "start" : index === tiers.length - 1 ? "end" : "mid"
                      }
                      style={{ left: `${tier.mark * 100}%` }}
                    >
                      {tier.name}
                    </span>
                  ))}
                </div>
              </div>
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
