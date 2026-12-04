"use client";

import { clamp, easeOutCubic, PinnedSection } from "@higgsfield/motion";

const CHAPTERS = [
  {
    number: "01",
    name: "BODY",
    tag: "620 g magnesium",
    headline: "A shell that carries the sensor and stays out of the way.",
    fact:
      "One magnesium casting, 1.4 mm at the wall, with the battery inside the grip. The weight sits where the fingers already are.",
    spec: "138 × 84 × 62 mm / 620 g",
  },
  {
    number: "02",
    name: "GLASS",
    tag: "05 matched primes",
    headline: "Five focal lengths, drawn to the same 35 mm frame.",
    fact:
      "21, 28, 35, 50 and 85 mm. Each prime is matched to the stack before it leaves the bench; contrast holds to the last millimetre of the frame.",
    spec: "35 mm sensor / 24 MP / f/1.4",
  },
  {
    number: "03",
    name: "GRIP",
    tag: "Held, not handled",
    headline: "The camera settles into the hand on the first frame.",
    fact:
      "A 14 mm grip, a rubber face with seven ribs, and a shutter exactly under the index finger. Controls are placed by reach, not by fashion.",
    spec: "7 ribs / 1 shutter / 1 dial",
  },
];

export function Chapters() {
  return (
    <PinnedSection
      className="chapters"
      stageClassName="chapters__stage"
      length="230vh"
    >
      {(progress) => {
        const p = clamp(progress);
        const eased = easeOutCubic(p);
        const active = Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length));
        const local = clamp(p * CHAPTERS.length - active);
        const current = CHAPTERS[active] ?? CHAPTERS[0];
        const percent = String(Math.round(p * 100)).padStart(3, "0");

        return (
          <div className="chapters__inner">
            <div className="chapters__head">
              <span>03 / Three chapters</span>
              <span>Disassembly — {percent}%</span>
            </div>

            <div className="chapters__main">
              <div className="chapters__index">
                <span className="chapters__big">{current.number}</span>
                <span className="chapters__of">/ 03</span>
              </div>

              <div
                className="chapters__scene"
                data-chapter={current.name.toLowerCase()}
                aria-hidden="true"
              >
                <div className="chapters__assembly">
                  <span
                    className="cutaway cutaway__shell"
                    style={{ transform: `translateY(${(1 - eased) * 16}px)` }}
                  />
                  <span
                    className="cutaway cutaway__sensor"
                    style={{ opacity: 0.35 + eased * 0.65 }}
                  />
                  <span
                    className="cutaway cutaway__mount"
                    style={{ transform: `scale(${0.88 + eased * 0.12})` }}
                  />
                  <span
                    className="cutaway cutaway__element cutaway__element--a"
                    style={{ transform: `translateX(${(1 - local) * 18}px)` }}
                  />
                  <span
                    className="cutaway cutaway__element cutaway__element--b"
                    style={{ transform: `translateX(${(1 - local) * 34}px)` }}
                  />
                  <span
                    className="cutaway cutaway__grip"
                    style={{ width: `${18 + local * 14}%` }}
                  />
                </div>
                <span className="chapters__scene-label">FIG. {current.number} — {current.name}</span>
              </div>

              <div className="chapters__list">
                {CHAPTERS.map((chapter, index) => (
                  <div
                    key={chapter.number}
                    className={index === active ? "chapters__item is-active" : "chapters__item"}
                  >
                    <span>{chapter.number}</span>
                    <span>{chapter.name}</span>
                    <span>{chapter.tag}</span>
                  </div>
                ))}
                <div className="chapters__track" aria-hidden="true">
                  <span style={{ width: `${eased * 100}%` }} />
                </div>
              </div>
            </div>

            <div className="chapters__detail" key={current.number}>
              <h2>{current.headline}</h2>
              <div className="chapters__detail-foot">
                <p>{current.fact}</p>
                <span>{current.spec}</span>
              </div>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
