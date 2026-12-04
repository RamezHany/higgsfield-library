"use client";

import { clamp, easeOutCubic, PinnedSection } from "@higgsfield/motion";

const CHAPTERS = [
  {
    number: "01",
    title: "ACETATE",
    tag: "9 mm block",
    headline: "Nine millimetres of block acetate, cut and tumbled for 48 hours.",
    fact: "The front keeps its density at the hinge. Edges are polished flat, never lacquered.",
  },
  {
    number: "02",
    title: "LENS",
    tag: "42 mm / 18 mm",
    headline: "A 42 mm lens sits level in the rim across an 18 mm bridge.",
    fact: "Base curve 6. The optical centre is set 24 mm up from the lower rim.",
  },
  {
    number: "03",
    title: "FIT",
    tag: "22 g / 145 mm",
    headline: "The frame weighs 22 grams and carries a 145 mm temple.",
    fact: "Two adjustment points close the temple without pressing on the temple bone.",
  },
];

export function Chapters() {
  return (
    <PinnedSection
      className="chapters"
      stageClassName="chapters__stage"
      length="200vh"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length));
        const local = clamp(p * CHAPTERS.length - active);
        const current = CHAPTERS[active] ?? CHAPTERS[0];
        const percent = String(Math.round(p * 100)).padStart(3, "0");

        return (
          <div className="chapters__inner">
            <div className="chapters__head">
              <span>03 / Three decisions</span>
              <span>Scroll to advance — {percent}%</span>
            </div>

            <div className="chapters__main">
              <div className="chapters__number">
                <span className="chapters__big">{current.number}</span>
                <span className="chapters__of">/ 03</span>
              </div>

              <div className="chapters__steps">
                <ol className="chapters__list">
                  {CHAPTERS.map((chapter, index) => (
                    <li key={chapter.number} className={index === active ? "is-active" : undefined}>
                      <span className="chapters__numcell">{chapter.number}</span>
                      <span className="chapters__name">{chapter.title}</span>
                      <span className="chapters__tag">{chapter.tag}</span>
                    </li>
                  ))}
                </ol>

                <div className="chapters__track" aria-hidden="true">
                  <span className="chapters__fill" style={{ width: `${easeOutCubic(p) * 100}%` }} />
                </div>
              </div>
            </div>

            <div
              className="chapters__detail"
              key={current.number}
              style={{ opacity: 0.4 + local * 0.6 }}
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
