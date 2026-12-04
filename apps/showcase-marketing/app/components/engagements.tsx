"use client";

import { clamp, PinnedSection } from "@higgsfield/motion";

const ENGAGEMENTS = [
  {
    number: "01",
    client: "MERIDIAN FREIGHT",
    discipline: "Identity system",
    headline: "Forty-one sub-brands, one grid, one voice.",
    detail: "14 weeks / 12 markets / 380 assets",
  },
  {
    number: "02",
    client: "SABLE SPORTS",
    discipline: "Launch campaign",
    headline: "A launch film cut into 240 usable pieces.",
    detail: "Film / retail / paid social — 6 weeks",
  },
  {
    number: "03",
    client: "NORTHLINE BANK",
    discipline: "Motion kit",
    headline: "Eighteen transitions, timed and documented.",
    detail: "4 products / 1 shared motion library",
  },
];

export function Engagements() {
  return (
    <PinnedSection
      className="chapter"
      stageClassName="chapter__stage"
      length="200vh"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = Math.min(
          ENGAGEMENTS.length - 1,
          Math.floor(p * ENGAGEMENTS.length),
        );
        const local = clamp(p * ENGAGEMENTS.length - active);
        const current = ENGAGEMENTS[active] ?? ENGAGEMENTS[0];
        const percent = String(Math.round(p * 100)).padStart(3, "0");

        return (
          <div className="chapter__inner">
            <div className="chapter__head">
              <span>02 / Selected engagements</span>
              <span>Scroll to advance — {percent}%</span>
            </div>

            <div className="chapter__main">
              <div className="chapter__index">
                <span className="chapter__big">{current.number}</span>
                <span className="chapter__of">/ 03</span>
                <div className="chapter__meter">
                  <span style={{ width: `${p * 100}%` }} />
                </div>
              </div>

              <ol className="chapter__list">
                {ENGAGEMENTS.map((item, index) => (
                  <li
                    key={item.number}
                    className={index === active ? "is-active" : undefined}
                  >
                    <span className="chapter__num">{item.number}</span>
                    <span className="chapter__client">{item.client}</span>
                    <span className="chapter__type">{item.discipline}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div
              className="chapter__detail"
              key={current.number}
              style={{ opacity: 0.4 + local * 0.6 }}
            >
              <h2>{current.headline}</h2>
              <p>{current.detail}</p>
            </div>

            <div className="chapter__ticks" aria-hidden="true">
              {ENGAGEMENTS.map((item, index) => (
                <span
                  key={item.number}
                  className={index <= active ? "is-on" : undefined}
                />
              ))}
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
