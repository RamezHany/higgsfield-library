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

/* Outgoing reaches 0 before the next fades in — titles never share the frame. */
const FADE_IN = 0.12;
const HOLD_END = 0.88;
const FADE_OUT = 0.12;

function textOpacity(progress: number, index: number, count: number) {
  const u = progress * count;
  const t = u - index;
  if (t < 0 || t > 1) return 0;
  const fadeIn = index === 0 ? 0 : FADE_IN;
  if (t < fadeIn) return t / fadeIn;
  if (index === count - 1) return 1;
  if (t <= HOLD_END) return 1;
  if (t >= 1) return 0;
  return 1 - (t - HOLD_END) / FADE_OUT;
}

/** The studio method, held in place while a flat matrix aligns and a chapter changes. */
export function ProcessPin() {
  return (
    <PinnedSection className="process" stageClassName="process__stage" length="170vh">
      {(progress) => {
        const p = clamp(progress);
        const active = Math.min(chapters.length - 1, Math.floor(p * chapters.length));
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

              <div className="process__copy-stack">
                {chapters.map((item, index) => {
                  const opacity = textOpacity(p, index, chapters.length);
                  return (
                    <div
                      className="process__copy"
                      key={item.index}
                      style={{
                        opacity,
                        pointerEvents: opacity > 0 ? "auto" : "none",
                      }}
                      aria-hidden={opacity === 0}
                    >
                      <span className="process__weeks">{item.weeks}</span>
                      <h2>{item.title}</h2>
                      <p>{item.copy}</p>
                    </div>
                  );
                })}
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
