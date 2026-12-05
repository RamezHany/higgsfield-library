"use client";

import { PinnedSection, useReducedMotion } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const chapters = [
  {
    number: "01",
    name: "MIX",
    lead: "Flour, water, salt. Then time.",
    lines: [
      "Starter refreshed at 18:00 and used the following evening.",
      "78% hydration, brought together by hand — no mixer.",
      "Rest 45 minutes before the first fold.",
    ],
    metric: "78%",
    metricLabel: "HYDRATION",
  },
  {
    number: "02",
    name: "FOLD",
    lead: "Four folds. Thirty minutes apart.",
    lines: [
      "Lift one edge, fold it to the centre, turn the bowl.",
      "Repeat until the dough holds a smooth, taut dome.",
      "Bench temperature held at 24°C through the sequence.",
    ],
    metric: "04",
    metricLabel: "FOLDS / 30 MIN APART",
  },
  {
    number: "03",
    name: "BAKE",
    lead: "The first loaf leaves at 06:30.",
    lines: [
      "Shape at 04:10, proof in bannetons until 05:40.",
      "Steam for 20 minutes, then dry heat to finish the crust.",
      "Six loaves daily. Sold until they are gone.",
    ],
    metric: "06:30",
    metricLabel: "FIRST BAKE",
  },
] as const;

/** Exclusive chapter fades — outgoing copy fully hidden before the next appears. */
export function ProcessChapters() {
  const reduced = useReducedMotion();

  return (
    <PinnedSection
      className="process"
      stageClassName="process__stage"
      length="150vh"
    >
      {(progress) => {
        const p = reduced ? 0.92 : clamp01(progress);
        const active = p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : 2;
        const local = (p * 3) % 1;
        // Hold fully opaque in the middle of each third; fade only at edges so no ghosts.
        const hold = local < 0.12 ? local / 0.12 : local > 0.88 ? (1 - local) / 0.12 : 1;

        if (reduced) {
          return (
            <div className="process__static">
              <p className="kicker">03 / THE DAY</p>
              {chapters.map((chapter) => (
                <article className="process__static-item" key={chapter.number}>
                  <span className="process__rail-index">{chapter.number}</span>
                  <div>
                    <h3>{chapter.name}</h3>
                    <p>{chapter.lead}</p>
                    <ul className="process__lines">
                      {chapter.lines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          );
        }

        return (
          <div className="process__grid">
            <nav className="process__rail" aria-label="Baking stages">
              <p className="kicker">03 / THE DAY</p>
              {chapters.map((chapter, index) => (
                <span
                  className="process__rail-item"
                  key={chapter.number}
                  data-active={index === active ? "true" : "false"}
                >
                  <span className="process__rail-index">{chapter.number}</span>
                  {chapter.name}
                </span>
              ))}
              <span className="process__rail-line" aria-hidden="true">
                <span style={{ transform: `scaleY(${p})` } as CSSProperties} />
              </span>
            </nav>

            <div className="process__panels">
              {chapters.map((chapter, index) => {
                const visible = index === active;
                const style = {
                  opacity: visible ? hold : 0,
                  visibility: visible && hold > 0.02 ? "visible" : "hidden",
                  transform: `translate3d(0, ${visible ? (1 - hold) * 12 : 0}px, 0)`,
                  pointerEvents: visible ? "auto" : "none",
                } as CSSProperties;

                return (
                  <article className="process__chapter" key={chapter.number} style={style}>
                    <span className="kicker">
                      {chapter.number} / {chapter.name}
                    </span>
                    <h3>{chapter.name}</h3>
                    <p className="process__chapter-lead">{chapter.lead}</p>
                    <ul className="process__lines">
                      {chapter.lines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <div className="process__metric">
              <span className="process__metric-value">{chapters[active].metric}</span>
              <span className="kicker">{chapters[active].metricLabel}</span>
            </div>
            <span className="process__watermark" aria-hidden="true">
              {chapters[active].number}
            </span>
          </div>
        );
      }}
    </PinnedSection>
  );
}
