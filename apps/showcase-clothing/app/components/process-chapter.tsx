"use client";

import type { CSSProperties } from "react";
import { PinnedSection } from "@higgsfield/motion";

const steps = [
  {
    name: "CUT",
    note: "Patterns graded in-house. Cloth laid flat, one direction, one marker per run.",
    spec: "Marker / one per run",
  },
  {
    name: "SEW",
    note: "Two machinists, one garment each. Flat-felled seams, no overlock shortcuts.",
    spec: "Seam / 8 mm flat-fell",
  },
  {
    name: "FINISH",
    note: "Washed, pressed, measured. Each piece gets a numbered label and a final mend.",
    spec: "Label / hand numbered",
  },
];

export function ProcessChapter() {
  return (
    <section id="process" className="process">
      <PinnedSection length="300vh" stageClassName="process__stage">
        {(progress) => {
          const step = Math.min(steps.length - 1, Math.floor(progress * steps.length));
          const active = steps[step];

          return (
            <>
              <div className="process__head">
                <span>From roll to garment</span>
                <span>
                  {String(step + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                </span>
              </div>

              <div className="process__body">
                <div className="process__text">
                  <span className="process__kicker">Run 05 — station {step + 1}</span>
                  <h2 className="process__word" key={active.name}>
                    {active.name}
                  </h2>
                  <p className="process__note">{active.note}</p>
                  <span className="process__spec">{active.spec}</span>
                </div>

                <div
                  className="process__figure"
                  data-step={step}
                  style={{ "--turn": `${(progress - 0.5) * 14}deg` } as CSSProperties}
                  aria-hidden="true"
                >
                  <span className="process__panel" />
                  <span className="process__rule process__rule--a" />
                  <span className="process__rule process__rule--b" />
                  <span className="process__tag" />
                </div>
              </div>

              <div className="process__foot">
                <div className="process__ticks">
                  {steps.map((item, index) => (
                    <span
                      key={item.name}
                      className="process__tick"
                      data-active={index === step}
                    >
                      {String(index + 1).padStart(2, "0")} {item.name}
                    </span>
                  ))}
                </div>
                <div className="process__rail">
                  <div
                    className="process__rail-fill"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
                <span className="process__pct">
                  {String(Math.round(progress * 100)).padStart(3, "0")}%
                </span>
              </div>
            </>
          );
        }}
      </PinnedSection>
    </section>
  );
}
