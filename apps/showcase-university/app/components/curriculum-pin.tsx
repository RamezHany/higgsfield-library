"use client";

import type { CSSProperties } from "react";
import { PinnedSection } from "@higgsfield/motion";

const STAGES = [
  {
    number: "01",
    name: "Foundations",
    term: "Term one",
    weeks: "Weeks 01—12",
    line: "Type, grid, material, method. The vocabulary before the voice.",
    modules: ["Type & hierarchy", "Grid systems", "Material studies", "Ways of making"],
  },
  {
    number: "02",
    name: "Studio",
    term: "Term two",
    weeks: "Weeks 13—24",
    line: "Live briefs with practising designers. One desk, one critique a week.",
    modules: ["Live briefs", "Weekly critique", "Prototyping", "Public review"],
  },
  {
    number: "03",
    name: "Thesis",
    term: "Term three",
    weeks: "Weeks 25—36",
    line: "A question you set yourself, a body of work, and a defence in public.",
    modules: ["The question", "Field research", "Making", "The defence"],
  },
] as const;

export function CurriculumPin() {
  return (
    <section className="course" id="curriculum" aria-label="The three terms">
      <PinnedSection
        length="260vh"
        className="course__pin"
        stageClassName="course__stage"
      >
        {(progress) => {
          const cursor = progress * STAGES.length;
          const active = Math.min(
            STAGES.length - 1,
            Math.floor(cursor + 0.001),
          );
          const stage = STAGES[active];

          return (
            <div className="course__room">
              <div className="course__grid" aria-hidden="true">
                {Array.from({ length: 6 }, (_, line) => (
                  <span key={line} style={{ left: `${line * 20}%` }} />
                ))}
              </div>

              <div className="course__panels">
                {STAGES.map((item, index) => {
                  const distance = Math.abs(cursor - index);
                  const opacity = Math.max(0, 1 - distance * 1.15);
                  const shift = (index - cursor) * 46;
                  const reveal = (order: number) =>
                    Math.max(0, Math.min(1, (cursor - index) * 3 - order * 0.22));
                  const panelStyle: CSSProperties = {
                    opacity,
                    transform: `translate3d(0, ${shift.toFixed(1)}px, 0)`,
                    pointerEvents: opacity < 0.05 ? "none" : "auto",
                  };

                  return (
                    <article
                      className="course__panel"
                      key={item.number}
                      style={panelStyle}
                      aria-hidden={opacity < 0.05}
                    >
                      <span className="course__num" aria-hidden="true">
                        0{index + 1}
                      </span>
                      <div className="course__text">
                        <span className="label">
                          {item.term} / {item.weeks}
                        </span>
                        <h2 className="course__name">{item.name}</h2>
                        <p className="course__line">{item.line}</p>
                      </div>
                      <ol className="course__modules">
                        {item.modules.map((module, order) => {
                          const amount = reveal(order);
                          return (
                            <li
                              key={module}
                              style={{
                                opacity: amount,
                                transform: `translate3d(0, ${((1 - amount) * 20).toFixed(1)}px, 0)`,
                              }}
                            >
                              <span className="course__module-index">
                                {String(order + 1).padStart(2, "0")}
                              </span>
                              <span>{module}</span>
                            </li>
                          );
                        })}
                      </ol>
                    </article>
                  );
                })}
              </div>

              <div className="course__hud">
                <span className="label">Curriculum / {stage.term}</span>
                <span className="course__hud-name">{stage.name}</span>
                <span className="label">{stage.weeks}</span>
              </div>
              <div className="course__rail" aria-hidden="true">
                <span style={{ width: `${(progress * 100).toFixed(2)}%` }} />
              </div>
              <span className="course__ghost" aria-hidden="true">
                0{active + 1}
              </span>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
