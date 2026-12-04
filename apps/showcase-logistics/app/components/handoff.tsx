"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const PHASES = [
  {
    code: "01",
    name: "Hub",
    text: "A box arrives, is scanned, and is sorted to a lane within ninety minutes. It leaves on the next departure, not the next convenient one.",
  },
  {
    code: "02",
    name: "Line",
    text: "One scheduled trunk between two hubs. The trailer is sealed once, carries a single manifest, and is not opened in transit.",
  },
  {
    code: "03",
    name: "Last mile",
    text: "The final hub hands the consignment to a named driver. Delivery is booked to a two-hour slot and scanned at the door.",
  },
];

const TICKS = [9, 18, 27, 36, 45, 54, 63, 72, 81, 90];
const BAYS = Array.from({ length: 9 }, (_, index) => index);

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function Handoff() {
  return (
    <PinnedSection
      className="handoff"
      stageClassName="handoff__stage"
      length="240vh"
      start="top"
      end="bottom"
    >
      {(progress) => {
        const p = clamp01(progress);
        const hub = clamp01(p / 0.3);
        const line = clamp01((p - 0.28) / 0.38);
        const mile = clamp01((p - 0.66) / 0.34);
        const hubOpacity = Math.min(hub * 3, 1) * (1 - clamp01((p - 0.32) / 0.07));
        const lineOpacity = clamp01((p - 0.3) / 0.07) * (1 - clamp01((p - 0.68) / 0.07));
        const mileOpacity = clamp01((p - 0.66) / 0.07);
        const active = p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : 2;

        return (
          <div className="handoff__inner">
            <div className="handoff__head">
              <span className="eyebrow">03 / The hand-offs</span>
              <span className="handoff__legend">Hub / Line / Last mile</span>
            </div>

            <div className="handoff__title-row">
              <h2>
                Three hands.
                <br />
                One manifest.
              </h2>
              <span className="handoff__phase">{PHASES[active].name} / {PHASES[active].code}</span>
            </div>

            <div className="handoff__scene" aria-hidden="true">
              <div
                className="scene-layer scene-layer--hub"
                style={{ opacity: hubOpacity, transform: `scale(${0.96 + hub * 0.04})` }}
              >
                <span className="scene__tag">HUB 04 / LYON / 04:40</span>
                <div className="hub__bays">
                  {BAYS.map((index) => (
                    <span
                      className={`hub__bay${hub > (index + 1) / 10 ? " is-filled" : ""}`}
                      key={index}
                    >
                      <span className="hub__bay-inner" />
                    </span>
                  ))}
                </div>
                <span className="hub__caption">SORT / 09 BAYS / 90 MIN</span>
              </div>

              <div
                className="scene-layer scene-layer--line"
                style={{ opacity: lineOpacity }}
              >
                <span className="scene__tag">LINE 07 / LYON — MILAN / SEALED</span>
                <div className="line__rail">
                  {TICKS.map((left) => (
                    <span className="line__tick" key={left} style={{ left: `${left}%` }} />
                  ))}
                  <span className="line__base" />
                  <span className="line__draw" style={{ transform: `scaleX(${line})` }} />
                  <span className="line__token" style={{ left: `${line * 100}%` }} />
                </div>
                <span className="hub__caption">470 KM / ONE TRAILER / ONE MANIFEST</span>
              </div>

              <div
                className="scene-layer scene-layer--mile"
                style={{ opacity: mileOpacity, transform: `scale(${0.97 + mile * 0.03})` }}
              >
                <span className="scene__tag">MILE 03 / BARI / DRIVER 218</span>
                <div className="mile__grid">
                  {[22, 44, 66, 88].map((left) => (
                    <span className="mile__v" key={`v${left}`} style={{ left: `${left}%` }} />
                  ))}
                  {[28, 56, 84].map((top) => (
                    <span className="mile__h" key={`h${top}`} style={{ top: `${top}%` }} />
                  ))}
                  <span className="mile__drop" style={{ transform: `scaleY(${mile})` }} />
                  <span className="mile__turn" style={{ transform: `scaleX(${mile})` }} />
                  <span className="mile__pin" style={{ opacity: mile }} />
                </div>
                <span className="hub__caption">BOOKED SLOT / 16:00 — 18:00 / SCANNED AT DOOR</span>
              </div>
            </div>

            <div className="handoff__phases">
              {PHASES.map((phase, index) => {
                const state = index === active ? "active" : index < active ? "done" : "idle";

                return (
                  <article
                    className="handoff__phase-card"
                    data-state={state}
                    key={phase.code}
                    style={{ "--hf-local": clamp01((p - index / 3) * 3) } as CSSProperties}
                  >
                    <span className="handoff__phase-code">{phase.code}</span>
                    <h3>{phase.name}</h3>
                    <p>{phase.text}</p>
                  </article>
                );
              })}
            </div>

            <div className="handoff__foot">
              <span>ROUTE / 01 — Consignment R01-2026-0148</span>
              <span>{String(Math.round(p * 100)).padStart(3, "0")}% through hand-off</span>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
