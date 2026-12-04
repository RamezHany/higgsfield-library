"use client";

import { PinnedSection, clamp, lerp } from "@higgsfield/motion";

const chapters = [
  {
    label: "SITE",
    note: "Drawing 01 / Plot",
    copy:
      "Kade 14: 612 square metres of hard standing and one street edge. Light arrives from the west. The brick spine stays; everything attached to it is up for review.",
  },
  {
    label: "SECTION",
    note: "Drawing 02 / Typical floor",
    copy:
      "A 2.9 metre clear height, the core against the quiet party wall, and a living room that vents through both façades. Average home: 112 square metres.",
  },
  {
    label: "ELEVATION",
    note: "Drawing 03 / Street face",
    copy:
      "Six original piers kept. Three new openings, each 2.1 metres wide, cut only where the survey says the wall can take them. One entrance, no lobby theatre.",
  },
];

function phase(progress: number, start: number, end: number) {
  return clamp((progress - start) / (end - start), 0, 1);
}

/** Lines are uncovered one sheet at a time while the viewport is held in place. */
export function PlanScene() {
  return (
    <PinnedSection className="drawing" stageClassName="drawing__stage" length="220vh">
      {(progress) => {
        const p = clamp(progress);
        const site = phase(p, 0, 0.34);
        const section = phase(p, 0.3, 0.68);
        const elevation = phase(p, 0.64, 1);
        const active = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
        const chapter = chapters[active];

        return (
          <div className="drawing__frame">
            <div className="drawing__top">
              <span className="eyebrow">PLAN / 01 — SHEET 04 / A1</span>
              <span className="drawing__counter">{String(Math.round(p * 100)).padStart(3, "0")}</span>
            </div>

            <div className="drawing__board">
              <div
                className="draft draft--site"
                style={{
                  clipPath: `inset(0 ${(1 - site) * 100}% 0 0)`,
                  transform: `translate3d(0, ${lerp(10, 0, site)}px, 0)`,
                }}
                aria-hidden="true"
              >
                <div className="draft__plot">
                  <span className="draft__plot-line" style={{ left: "28%" }} />
                  <span className="draft__plot-line" style={{ left: "64%" }} />
                  <span className="draft__plot-line draft__plot-line--horizontal" style={{ top: "46%" }} />
                  <span className="draft__retained" />
                  <span className="draft__dimension draft__dimension--wide">42.8 M / STREET EDGE</span>
                  <span className="draft__dimension draft__dimension--tall">18.2 M</span>
                </div>
              </div>

              <div
                className="draft draft--section"
                style={{
                  clipPath: `inset(0 0 ${(1 - section) * 100}% 0)`,
                  transform: `translate3d(0, ${lerp(18, 0, section)}px, 0)`,
                }}
                aria-hidden="true"
              >
                <div className="draft__section">
                  {[0, 1, 2, 3].map((index) => (
                    <span key={index} className="draft__slab" style={{ top: `${index * 25}%` }} />
                  ))}
                  <span className="draft__core" />
                  {[0, 1, 2].map((index) => (
                    <span
                      key={index}
                      className="draft__step"
                      style={{ left: `${62 + index * 6}%`, top: `${18 + index * 22}%` }}
                    />
                  ))}
                  <span className="draft__dimension draft__dimension--wide">2.9 M CLEAR / TYPICAL</span>
                </div>
              </div>

              <div
                className="draft draft--elevation"
                style={{
                  clipPath: `inset(${(1 - elevation) * 100}% 0 0 0)`,
                  transform: `translate3d(0, ${lerp(-14, 0, elevation)}px, 0)`,
                }}
                aria-hidden="true"
              >
                <div className="draft__facade">
                  {Array.from({ length: 6 }, (_, index) => (
                    <span key={index} className="draft__bay" />
                  ))}
                  <span className="draft__ground" />
                  <span className="draft__door" />
                  <span className="draft__dimension draft__dimension--wide">WEST ELEVATION / 1:200</span>
                </div>
              </div>

              <span className="drawing__sheet-tag">SURVEY 2025 / DRAWING SET 04</span>
            </div>

            <div className="drawing__bottom">
              <div className="drawing__note" key={active}>
                <span className="eyebrow">{chapter.note}</span>
                <p>{chapter.copy}</p>
              </div>
              <div className="drawing__chapters">
                {chapters.map((item, index) => (
                  <span
                    key={item.label}
                    className={index === active ? "drawing__chapter is-active" : "drawing__chapter"}
                  >
                    0{index + 1} / {item.label}
                  </span>
                ))}
              </div>
              <div className="drawing__progress" aria-hidden="true">
                <span style={{ width: `${p * 100}%` }} />
              </div>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
