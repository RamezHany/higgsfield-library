"use client";

import { PinnedSection } from "@higgsfield/motion";

const STAGES = [
  {
    number: "01",
    name: "MAIN",
    headliner: "AURAL STATE",
    slot: "23:40 — 00:50",
    format: "Live / full system",
    note: "Seventy minutes of live electronics close the main field. The field clears at 01:00.",
  },
  {
    number: "02",
    name: "CONCRETE",
    headliner: "DRIFT INDEX",
    slot: "21:30 — 23:00",
    format: "Techno / four decks",
    note: "A warehouse room under the pier. No screens, no seating, four decks and a flat kick.",
  },
  {
    number: "03",
    name: "PIER",
    headliner: "SLOW SIGNAL",
    slot: "19:15 — 20:15",
    format: "Ambient / opening",
    note: "Sunset at the end of the pier. Standing only, capped at four hundred people.",
  },
];

export function StageSequence() {
  return (
    <section className="stages" id="stages">
      <PinnedSection
        className="stages__pin"
        stageClassName="stages__stage"
        length="220vh"
      >
        {(progress) => {
          const index = Math.min(2, Math.floor(progress * 3));
          const stage = STAGES[index];

          return (
            <div className="stages__inner shell">
              <div className="stages__head">
                <span className="eyebrow">02 / Three stages</span>
                <span className="eyebrow">Scroll to move through the night</span>
              </div>

              <div className="stages__body">
                <div className="stages__number" key={`number-${stage.number}`}>
                  {stage.number}
                </div>
                <div className="stages__info" key={`info-${stage.number}`}>
                  <span className="stages__label">
                    STAGE {stage.number} / {stage.name}
                  </span>
                  <h2>{stage.headliner}</h2>
                  <p>{stage.note}</p>
                  <span className="stages__slot">
                    {stage.slot} · {stage.format}
                  </span>
                </div>
                <div className="wave" aria-hidden="true">
                  {Array.from({ length: 28 }, (_, i) => (
                    <span
                      key={i}
                      style={{
                        height: `${8 + Math.abs(Math.sin(i * 0.55 + progress * 9)) * 92}%`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="stages__nav">
                {STAGES.map((item, i) => (
                  <div
                    className={`stages__tab${i === index ? " is-active" : ""}`}
                    key={item.number}
                  >
                    <span>{item.number}</span>
                    <span>{item.name}</span>
                    <span
                      className="stages__tab-fill"
                      style={{
                        width: `${Math.max(0, Math.min(1, progress * 3 - i)) * 100}%`,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
