"use client";

import type { CSSProperties } from "react";
import { PinnedSection } from "@higgsfield/motion";
import { BlueprintRoom, YearTimeline } from "./artwork";
import { useHardSwap } from "./hard-swap";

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

function CourseStage({
  progress,
  active,
}: {
  progress: number;
  active: number;
}) {
  const { shown, visible } = useHardSwap(active);
  const stage = STAGES[shown];
  const local = Math.max(0, Math.min(1, progress * STAGES.length - shown));

  const panelStyle: CSSProperties = {
    opacity: visible ? 1 : 0,
    transition: "opacity 180ms ease",
  };

  return (
    <div className="course__room">
      <div className="course__grid" aria-hidden="true">
        {Array.from({ length: 7 }, (_, line) => (
          <span key={`v${line}`} style={{ left: `${(line / 6) * 100}%` }} />
        ))}
        {Array.from({ length: 5 }, (_, line) => (
          <span
            key={`h${line}`}
            className="course__grid-h"
            style={{ top: `${(line / 4) * 100}%` }}
          />
        ))}
      </div>

      <div className="course__blueprint" aria-hidden="true">
        <BlueprintRoom className="course__blueprint-svg" />
      </div>

      <div className="course__panels">
        <article className="course__panel" style={panelStyle} key={stage.number}>
          <span className="course__num" aria-hidden="true">
            {stage.number}
          </span>
          <div className="course__text">
            <span className="label">
              {stage.term} / {stage.weeks}
            </span>
            <h2 className="course__name">{stage.name}</h2>
            <p className="course__line">{stage.line}</p>
          </div>
          <ol className="course__modules">
            {stage.modules.map((module, order) => {
              const amount = Math.max(
                0,
                Math.min(1, local * 3.2 - order * 0.28),
              );
              return (
                <li
                  key={module}
                  style={{
                    opacity: visible ? amount : 0,
                    transform: `translate3d(0, ${((1 - amount) * 16).toFixed(1)}px, 0)`,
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
      </div>

      <div className="course__timeline" aria-hidden="true">
        <YearTimeline className="course__timeline-svg" />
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
        {stage.number}
      </span>
    </div>
  );
}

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
          return <CourseStage progress={progress} active={active} />;
        }}
      </PinnedSection>
    </section>
  );
}
