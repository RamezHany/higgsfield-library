"use client";

import { PinnedSection, clamp } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const chapters = [
  {
    id: "01",
    name: "FRINGE",
    title: "Dry first. Then cut.",
    copy:
      "We look at the hair where it actually falls. The fringe is set with the head upright and cut dry, because wet hair lies about its length.",
    spec: "01 / DRY SECTION",
  },
  {
    id: "02",
    name: "LAYERS",
    title: "Take the weight out.",
    copy:
      "Length is a separate decision. We remove bulk inside the shape so the ends keep their line and the head keeps its volume after six weeks.",
    spec: "02 / INTERNAL WEIGHT",
  },
  {
    id: "03",
    name: "FINISH",
    title: "Check it from three sides.",
    copy:
      "Front, profile, back. The mirror check happens before the wash and again at the end. Nothing is disguised with product or a camera angle.",
    spec: "03 / MIRROR CHECK",
  },
] as const;

/** Pinned walk through the three decisions of a forty-five minute cut. */
export function CutChapters() {
  return (
    <PinnedSection
      length="280vh"
      className="cut__pin"
      stageClassName="cut__stage"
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
          <div className="cut__inner" style={{ "--p": p } as CSSProperties}>
            <div className="cut__head">
              <span className="eyebrow">CUT / 11 — RUNNING ORDER</span>
              <span className="cut__counter">{String(Math.round(p * 100)).padStart(3, "0")} / 100</span>
            </div>

            <div className="cut__body">
              <div className="cut__text">
                <ol className="cut__list">
                  {chapters.map((item, index) => (
                    <li
                      className={index === active ? "is-active" : undefined}
                      key={item.id}
                      style={{ opacity: Math.max(0.4, 1 - Math.abs(scaled - index) * 0.55) }}
                    >
                      <span className="cut__num">{item.id}</span>
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ol>

                <div className="cut__copy" key={chapter.id}>
                  <span className="cut__spec">{chapter.spec}</span>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.copy}</p>
                </div>
              </div>

              <div className="cut__scene" aria-hidden="true">
                <div className="cut__art" style={{ opacity: visibility(0) }}>
                  <span className="fringe-art__head" />
                  <span
                    className="fringe-art__blade"
                    style={{ transform: `translateY(${(local(0) - 0.5) * 62}px) rotate(-4deg)` }}
                  />
                  {[0, 1, 2, 3, 4, 5].map((strand) => (
                    <i
                      className="fringe-art__strand"
                      key={strand}
                      style={{
                        left: `${18 + strand * 12}%`,
                        height: `${34 + strand * 7 - local(0) * 22}px`,
                      }}
                    />
                  ))}
                  <span className="cut-art__label">FRINGE / DRY CUT</span>
                </div>

                <div className="cut__art" style={{ opacity: visibility(1) }}>
                  <div className="layers-art__stack">
                    {[0, 1, 2, 3, 4].map((layer) => (
                      <span
                        className="layers-art__layer"
                        key={layer}
                        style={{
                          width: `${88 - layer * 11}%`,
                          transform: `translateX(${local(1) * (layer - 2) * 14}px) skewX(-10deg)`,
                        }}
                      />
                    ))}
                  </div>
                  <span
                    className="layers-art__blade"
                    style={{ transform: `translateY(${(local(1) - 0.5) * 120}px)` }}
                  />
                  <span className="cut-art__label">LAYERS / WEIGHT REMOVED</span>
                </div>

                <div className="cut__art" style={{ opacity: visibility(2) }}>
                  <div className="finish-art__mirror">
                    <span
                      className="finish-art__reflection"
                      style={{ transform: `translateX(${(local(2) - 0.5) * 120}px)` }}
                    />
                    <span className="finish-art__edge" />
                  </div>
                  <div className="finish-art__views">
                    {["FRONT", "SIDE", "BACK"].map((view, index) => (
                      <span className={index <= Math.floor(local(2) * 3) ? "is-on" : undefined} key={view}>
                        {view}
                      </span>
                    ))}
                  </div>
                  <span className="cut-art__label">FINISH / MIRROR CHECK</span>
                </div>
              </div>
            </div>

            <div className="cut__foot">
              <span>45 MINUTES / ONE CHAIR / ONE STYLIST</span>
              <span className="cut__segments">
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
