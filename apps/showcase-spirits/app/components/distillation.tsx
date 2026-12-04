"use client";

import { PinnedSection, clamp } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const phases = [
  {
    code: "01",
    name: "WASH",
    strength: "40% WASH",
    note: "The 120L still takes its first charge. Wash comes in at 40% and climbs the wash column one tray at a time.",
    detail: "Two runs a week. The first hour is watched, not measured.",
  },
  {
    code: "02",
    name: "SPIRIT",
    strength: "46% CUT",
    note: "Over the spirit column the vapour turns twice. We take the heart by nose and stop the run at 46% ABV.",
    detail: "Foreshots and feints are set aside. Only the middle goes to cask.",
  },
  {
    code: "03",
    name: "CASK",
    strength: "8 YEARS",
    note: "Cask 08 was filled in 2017. Eight years in first-fill oak leave 46% ABV and a bottle that needs no water.",
    detail: "One cask, 03 expressions drawn from it, numbered by hand.",
  },
];

function phaseFill(progress: number, index: number): number {
  return clamp((progress - index / phases.length) * phases.length);
}

/** Layered CSS columns: fills rise, the transfer line opens, the cask comes forward. */
export function Distillation() {
  return (
    <PinnedSection
      className="rig-pin"
      stageClassName="rig-pin__stage"
      length="260vh"
      start="top"
      end="bottom"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : 2;
        const phase = phases[active];
        const wash = phaseFill(p, 0);
        const spirit = phaseFill(p, 1);
        const cask = phaseFill(p, 2);
        const transfer = clamp((p - 0.16) / 0.34);
        const ghostStyle: CSSProperties = {
          transform: `translate3d(0, ${(0.5 - p) * 6}vh, 0)`,
        };

        return (
          <div className="rig__inner">
            <div className="rig__head">
              <span className="eyebrow">DISTIL / 03 — RUN NO. 003</span>
              <span className="rig__phase">PHASE {phase.code} / {phase.name}</span>
            </div>

            <div className="rig__scene">
              <span className="rig__ghost" aria-hidden="true" style={ghostStyle}>
                03
              </span>

              <div className="rig" aria-hidden="true">
                <div className={active === 0 ? "column column--wash is-active" : "column column--wash"}>
                  <span className="column__name">WASH / 40%</span>
                  <span className="column__shell">
                    <span className="column__fill" style={{ height: `${wash * 100}%` }} />
                    <span className="column__plates">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  </span>
                  <span className="column__base">01</span>
                </div>

                <div className={active === 1 ? "column column--spirit is-active" : "column column--spirit"}>
                  <span className="column__name">SPIRIT / 46%</span>
                  <span className="column__shell">
                    <span className="column__fill" style={{ height: `${spirit * 100}%` }} />
                    <span className="column__plates">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  </span>
                  <span className="column__base">02</span>
                </div>

                <div className="rig__transfer">
                  <span style={{ transform: `scaleX(${transfer})` }} />
                </div>

                <div className="rig__condenser">
                  <span className="rig__condenser-name">CONDENSER</span>
                  <span className="rig__coil">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>

                <div className={active === 2 ? "rig__cask is-active" : "rig__cask"}>
                  <span className="rig__cask-name">CASK 08</span>
                  <span className="rig__cask-body">
                    <span className="rig__cask-band" style={{ width: `${cask * 100}%` }} />
                    <strong>08</strong>
                  </span>
                  <span className="rig__cask-base">{Math.round(cask * 8)} / 8 YEARS</span>
                </div>
              </div>

              <div className="rig__notes">
                <span className="rig__index">{phase.code} / 03</span>
                <h3>{phase.name}</h3>
                <p className="rig__note">{phase.note}</p>
                <p className="rig__detail">{phase.detail}</p>
                <div className="rig__readout">
                  <span>{phase.strength}</span>
                  <span>{Math.round(p * 100)}%</span>
                </div>
                <div className="rig__bar" aria-hidden="true">
                  <span style={{ width: `${phaseFill(p, active) * 100}%` }} />
                </div>
              </div>
            </div>

            <div className="rig__foot">
              <span>WASH → SPIRIT → CASK</span>
              <p>From the first charge to eight years in oak, one run at a time.</p>
              <span>{Math.round(p * 100)}%</span>
            </div>
            <div className="rig__track" aria-hidden="true">
              <span style={{ width: `${p * 100}%` }} />
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
