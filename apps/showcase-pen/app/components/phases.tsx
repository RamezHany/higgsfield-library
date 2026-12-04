"use client";

import { clamp, easeOutCubic, PinnedSection } from "@higgsfield/motion";

const PHASES = [
  {
    number: "01",
    title: "GEOMETRY",
    note: "Nib / 14k gold",
    headline: "A 21 mm writing face, ground to a 0.6 mm iridium point.",
    fact: "Shoulders meet the feed at 12°.",
  },
  {
    number: "02",
    title: "FLOW",
    note: "Feed / ebonite",
    headline: "A 0.25 mm channel draws ink evenly in both directions.",
    fact: "The breather hole holds the draw on returns.",
  },
  {
    number: "03",
    title: "BALANCE",
    note: "Posted / 27 g",
    headline: "The balance point sits 41 mm from the tip.",
    fact: "Directly over the first third of the hand.",
  },
];

export function Phases() {
  return (
    <PinnedSection
      className="phase"
      stageClassName="phase__stage"
      length="180vh"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = Math.min(PHASES.length - 1, Math.floor(p * PHASES.length));
        const local = clamp(p * PHASES.length - active);
        const current = PHASES[active] ?? PHASES[0];
        const percent = String(Math.round(p * 100)).padStart(3, "0");

        return (
          <div className="phase__inner">
            <div className="phase__head">
              <span>02 / Three decisions</span>
              <span>Scroll to advance — {percent}%</span>
            </div>

            <div className="phase__main">
              <div className="phase__number">
                <span className="phase__big">{current.number}</span>
                <span className="phase__of">/ 03</span>
              </div>

              <div className="phase__steps">
                <ol className="phase__list">
                  {PHASES.map((phase, index) => (
                    <li
                      key={phase.number}
                      className={index === active ? "is-active" : undefined}
                    >
                      <span className="phase__num">{phase.number}</span>
                      <span className="phase__title">{phase.title}</span>
                      <span className="phase__note">{phase.note}</span>
                    </li>
                  ))}
                </ol>

                <div className="phase__ink" aria-hidden="true">
                  <span
                    className="phase__fill"
                    style={{ width: `${easeOutCubic(p) * 100}%` }}
                  />
                  <span
                    className="phase__dot"
                    style={{ left: `${easeOutCubic(p) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div
              className="phase__detail"
              key={current.number}
              style={{ opacity: 0.45 + local * 0.55 }}
            >
              <h2>{current.headline}</h2>
              <p>{current.fact}</p>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
