"use client";

import { PinnedSection, clamp } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const stages = [
  {
    code: "01",
    name: "MASH",
    temp: "65°C",
    time: "60 MIN",
    note: "Crushed pale grain meets 65°C water. Sixty minutes, stirred four times, then the wort runs clear.",
    detail: "Pale / wheat / Munich — 19 kg of grain per batch.",
  },
  {
    code: "02",
    name: "BOIL",
    temp: "100°C",
    time: "60 MIN",
    note: "A full rolling boil. Bittering hops at the start, aroma in the last minute, then a hard chill.",
    detail: "Two hop charges. Nothing added after minute 59.",
  },
  {
    code: "03",
    name: "FERMENT",
    temp: "18°C",
    time: "18 H",
    note: "Eighteen hours at 18°C in one of 24 tanks. The yeast finishes the beer; we only keep it cold.",
    detail: "Gravity 1.050 → 1.010. Cans fill the next morning.",
  },
];

function stageFill(progress: number, index: number): number {
  return clamp((progress - index / stages.length) * stages.length);
}

/** A pinned brewhouse: three CSS vessels fill in sequence as the batch advances. */
export function BrewStages() {
  return (
    <PinnedSection
      className="brew"
      stageClassName="brew__stage"
      length="240vh"
      start="top"
      end="bottom"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : 2;
        const stage = stages[active];
        const ghostStyle: CSSProperties = {
          transform: `translate3d(0, ${(0.5 - p) * 6}vh, 0)`,
        };

        return (
          <div className="brew__inner">
            <div className="brew__head">
              <span className="eyebrow">YEAST / 4 — BREW NO. 004</span>
              <span className="brew__phase">STAGE {stage.code} / {stage.name}</span>
            </div>

            <div className="brew__scene">
              <span className="brew__ghost" aria-hidden="true" style={ghostStyle}>
                4
              </span>

              <div className="brew__vessels" aria-hidden="true">
                {stages.map((item, index) => (
                  <div
                    className={index === active ? "vessel is-active" : "vessel"}
                    key={item.code}
                  >
                    <span className="vessel__lip" />
                    <span className="vessel__body">
                      <span
                        className="vessel__fill"
                        style={{ height: `${stageFill(p, index) * 100}%` }}
                      />
                      <span className="vessel__ticks">
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                    </span>
                    <span className="vessel__label">{item.name}</span>
                    <span className="vessel__pipe" />
                  </div>
                ))}
              </div>

              <div className="brew__notes">
                <span className="brew__index">{stage.code} / 03</span>
                <h3>{stage.name}</h3>
                <p className="brew__note">{stage.note}</p>
                <p className="brew__detail">{stage.detail}</p>
                <div className="brew__readout">
                  <span>{stage.temp}</span>
                  <span>{stage.time}</span>
                  <span>{Math.round(p * 100)}%</span>
                </div>
                <div className="brew__bar" aria-hidden="true">
                  <span style={{ width: `${stageFill(p, active) * 100}%` }} />
                </div>
              </div>
            </div>

            <div className="brew__foot">
              <span>MASH → BOIL → FERMENT</span>
              <p>18 hours in the tank, then a cold room and a can date on the base.</p>
              <span>{Math.round(p * 100)}%</span>
            </div>
            <div className="brew__track" aria-hidden="true">
              <span style={{ width: `${p * 100}%` }} />
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
