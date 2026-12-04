"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const steps = [
  {
    number: "01",
    name: "Capture",
    line: "Bank feeds, invoices, receipts, and card slips land in one queue. Nothing is keyed twice, nothing arrives by email.",
    note: "140 currencies, dated at the daily close.",
  },
  {
    number: "02",
    name: "Categorise",
    line: "Rules take the first pass. You confirm only the exceptions. Every suggestion keeps its source attached to the line.",
    note: "412 lines, 9 exceptions, one reviewer.",
  },
  {
    number: "03",
    name: "Close",
    line: "Lock the period, publish the figures, and hand the export to your accountant without a single follow-up question.",
    note: "Signed off on working day three.",
  },
];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function CloseProcess() {
  return (
    <PinnedSection
      className="close"
      stageClassName="close__stage"
      length="240vh"
      start="top"
      end="bottom"
    >
      {(progress) => {
        const active = progress < 1 / 3 ? 0 : progress < 2 / 3 ? 1 : 2;

        return (
          <div className="close__inner">
            <div className="close__head">
              <span className="eyebrow">02 / The method</span>
              <span className="close__count">{String(active + 1).padStart(2, "0")} / 03</span>
            </div>

            <h2 className="close__title">
              Capture.
              <br />
              Categorise.
              <br />
              Close.
            </h2>

            <div className="close__grid">
              {steps.map((step, index) => {
                const local = clamp01((progress - index / 3) * 3);
                const state =
                  index === active ? "is-active" : index < active ? "is-done" : "";

                return (
                  <article
                    className={`close__step ${state}`}
                    key={step.number}
                    style={{ "--hf-step": local } as CSSProperties}
                  >
                    <span className="close__number">{step.number}</span>
                    <h3>{step.name}</h3>
                    <p>{step.line}</p>
                    <span className="close__note">{step.note}</span>
                  </article>
                );
              })}
            </div>

            <div className="close__track" aria-hidden="true">
              <span style={{ transform: `scaleX(${clamp01(progress)})` }} />
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
