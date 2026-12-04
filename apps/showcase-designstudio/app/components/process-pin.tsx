"use client";

import { PinnedSection, clamp, lerp } from "@higgsfield/motion";

const chapters = [
  {
    index: "01",
    name: "RESEARCH",
    weeks: "WEEKS 01—04",
    title: "Find the real problem.",
    copy: "Interviews with the people doing the work, a survey of everything already in use, and one written position. No mood boards leave the room.",
  },
  {
    index: "02",
    name: "SYSTEM",
    weeks: "WEEKS 05—09",
    title: "Make a few rules hold.",
    copy: "Type scale, grid, colour and image logic get tested against the hardest real page first. If it survives that page, it becomes the system.",
  },
  {
    index: "03",
    name: "BUILD",
    weeks: "WEEKS 10—12",
    title: "Hand over something usable.",
    copy: "Production files, a working site, and a one-page manual your team can follow without us in the meeting.",
  },
];

/** The studio method, held in place while a flat matrix aligns and a chapter changes. */
export function ProcessPin() {
  return (
    <PinnedSection className="process" stageClassName="process__stage" length="240vh">
      {(progress) => {
        const p = clamp(progress);
        const active = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
        const chapter = chapters[active];
        const liveCell = Math.floor(p * 12);

        return (
          <div className="process__inner">
            <div className="process__head">
              <span className="eyebrow">02 / THE METHOD — TWELVE WEEKS</span>
              <span className="process__counter">
                {chapter.index} / 03 · {String(Math.round(p * 100)).padStart(3, "0")}
              </span>
            </div>

            <div className="process__body">
              <div className="process__rail" aria-label="Method chapters">
                {chapters.map((item, index) => (
                  <span
                    key={item.index}
                    className={index === active ? "process__step is-active" : "process__step"}
                  >
                    <span>{item.index}</span>
                    {item.name}
                  </span>
                ))}
              </div>

              <div className="process__matrix" aria-hidden="true">
                {[0, 1, 2].map((row) => (
                  <div
                    key={row}
                    className="process__row"
                    style={{ transform: `translateX(${lerp(16 - row * 16, 0, p)}px)` }}
                  >
                    {Array.from({ length: 12 }, (_, cell) => (
                      <span
                        key={cell}
                        className={
                          row === active && cell === liveCell
                            ? "process__cell is-live"
                            : "process__cell"
                        }
                      />
                    ))}
                  </div>
                ))}
                <div className="process__axis" />
              </div>

              <div className="process__copy" key={chapter.index}>
                <span className="process__weeks">{chapter.weeks}</span>
                <h2>{chapter.title}</h2>
                <p>{chapter.copy}</p>
              </div>
            </div>

            <div className="process__foot">
              <span>ONE TEAM / ONE DECISION MAKER / NO HANDOVER GAP</span>
              <div className="process__track" aria-hidden="true">
                <span style={{ width: `${p * 100}%` }} />
              </div>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
