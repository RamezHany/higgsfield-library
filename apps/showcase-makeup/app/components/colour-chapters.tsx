"use client";

import { PinnedSection, clamp } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const chapters = [
  {
    id: "01",
    name: "BASE",
    title: "A surface that behaves.",
    copy:
      "Six formulas, each with one job. The first layer grips, evens or softens; it never tries to do the pigment's work for it.",
    spec: "FORMULA / 01 — 06",
  },
  {
    id: "02",
    name: "COLOUR",
    title: "Build in thin layers.",
    copy:
      "Twenty-four pans arranged by depth. Tap, do not drag. Two passes of a mid shade read truer than one heavy pass of a dark one.",
    spec: "SHADE / 01 — 24",
  },
  {
    id: "03",
    name: "FINISH",
    title: "Choose how light lands.",
    copy:
      "Matte takes the shine out and holds flat. Satin keeps a low, even reflection. Both are built into the pan, not sprayed on after.",
    spec: "FINISH / MATTE + SATIN",
  },
] as const;

const pigment = ["#e5c9ad", "#cfab8c", "#be9474", "#a94d38", "#6e3b4b"] as const;

/** Pinned three-chapter walk through the application system. */
export function ColourChapters() {
  return (
    <PinnedSection
      length="260vh"
      className="method__pin"
      stageClassName="method__stage"
    >
      {(progress) => {
        const p = clamp(progress);
        const scaled = p * chapters.length;
        const active = Math.min(chapters.length - 1, Math.floor(scaled));
        const chapter = chapters[active];

        const visibility = (index: number) =>
          Math.max(0, 1 - Math.abs(scaled - (index + 0.5)) * 1.5);
        const local = (index: number) => clamp(scaled - index);

        return (
          <div className="method__inner" style={{ "--p": p } as CSSProperties}>
            <div className="method__head">
              <span className="eyebrow">PIGMENT — APPLICATION SEQUENCE</span>
              <span className="method__counter">{String(Math.round(p * 100)).padStart(3, "0")} / 100</span>
            </div>

            <div className="method__body">
              <div className="method__text">
                <ol className="method__list">
                  {chapters.map((item, index) => (
                    <li
                      className={index === active ? "is-active" : undefined}
                      key={item.id}
                      style={{ opacity: Math.max(0.4, 1 - Math.abs(scaled - index) * 0.55) }}
                    >
                      <span className="method__num">{item.id}</span>
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ol>

                <div className="method__copy" key={chapter.id}>
                  <span className="method__spec">{chapter.spec}</span>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.copy}</p>
                </div>
              </div>

              <div className="method__scene" aria-hidden="true">
                <div className="method__art" style={{ opacity: visibility(0) }}>
                  <span className="base-art__panel" />
                  <span className="base-art__film" style={{ width: `${20 + p * 64}%` }} />
                  <span className="base-art__rule base-art__rule--a" />
                  <span className="base-art__rule base-art__rule--b" />
                  <span className="base-art__rule base-art__rule--c" />
                  <span className="base-art__label">BASE / 06 FORMULAS</span>
                </div>

                <div className="method__art" style={{ opacity: visibility(1) }}>
                  <div className="colour-art__bars">
                    {pigment.map((hex, index) => (
                      <span
                        className="colour-art__bar"
                        key={hex}
                        style={{
                          backgroundColor: hex,
                          transform: `scaleY(${0.28 + local(1) * (0.52 + index * 0.05)})`,
                        }}
                      />
                    ))}
                  </div>
                  <span className="base-art__label">COLOUR / 24 PANS</span>
                </div>

                <div className="method__art" style={{ opacity: visibility(2) }}>
                  <div className="finish-art__tiles">
                    <span className="finish-art__tile finish-art__tile--matte">
                      <em>MATTE</em>
                    </span>
                    <span className="finish-art__tile finish-art__tile--satin">
                      {[0, 1, 2, 3, 4].map((line) => (
                        <i
                          key={line}
                          style={{ width: `${18 + local(2) * (30 + line * 11)}%` }}
                        />
                      ))}
                      <em>SATIN</em>
                    </span>
                  </div>
                  <span className="base-art__label">FINISH / 02 OPTIONS</span>
                </div>
              </div>
            </div>

            <div className="method__foot">
              <span>PRIME → BUILD → SET</span>
              <span className="method__segments">
                {chapters.map((item, index) => (
                  <i className={index <= active ? "is-on" : undefined} key={item.id} />
                ))}
              </span>
              <span>{chapter.name}</span>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
