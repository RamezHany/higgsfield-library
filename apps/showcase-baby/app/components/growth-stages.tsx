"use client";

import { PinnedSection } from "@higgsfield/motion";

const STAGES = [
  {
    no: "01",
    age: "0-3",
    heading: "Newborn.",
    body: "A wrap shirt that opens flat, so a first change never goes over the head. 190 gsm organic interlock, flatlocked seams, and nickel-free snaps at the shoulder.",
    meta: ["Wrap opening", "190 gsm interlock", "Nickel-free snaps"],
  },
  {
    no: "02",
    age: "3-12",
    heading: "Moving.",
    body: "The same interlock, cut longer through the body with a wider gusset for crawling. Reinforced knees take the friction of a floor that is never quite clean.",
    meta: ["Wider gusset", "Reinforced knees", "Grow-with hem"],
  },
  {
    no: "03",
    age: "12-24",
    heading: "Walking.",
    body: "Room at the shoulder and a longer rise for first steps. The 01 size system keeps the same neckline and snap pitch, so each stage feels familiar.",
    meta: ["Longer rise", "Same snap pitch", "Hand-me-down ready"],
  },
];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function GrowthStages() {
  return (
    <section className="growth" id="stages">
      <PinnedSection
        className="growth__pin"
        stageClassName="growth__stage"
        length="260vh"
        start="top"
        end="bottom"
      >
        {(raw) => {
          const p = clamp01(raw);
          const segment = 1 / STAGES.length;
          const active = Math.min(STAGES.length - 1, Math.floor(p * STAGES.length));
          const scale = 0.74 + p * 0.34;

          return (
            <div className="growth__layout">
              <div className="growth__top">
                <span className="eyebrow">01 / The 01 size system</span>
                <span className="growth__readout">
                  <b>{STAGES[active].age}</b> months
                </span>
              </div>

              <div className="growth__main">
                <div className="growth__panels">
                  {STAGES.map((stage, index) => {
                    const enter = clamp01(
                      (p - (index * segment - segment * 0.35)) / (segment * 0.35),
                    );
                    const exit = clamp01(
                      ((index + 1) * segment + segment * 0.35 - p) / (segment * 0.35),
                    );
                    const opacity = Math.min(enter, exit);

                    return (
                      <article
                        className="stage-panel"
                        key={stage.no}
                        style={{
                          opacity,
                          transform: `translate3d(0, ${(1 - opacity) * 34}px, 0)`,
                        }}
                        aria-hidden={opacity < 0.05}
                      >
                        <span className="stage-panel__no">
                          {stage.no} · {stage.age} months
                        </span>
                        <h2 className="stage-panel__heading">{stage.heading}</h2>
                        <p className="stage-panel__body">{stage.body}</p>
                        <ul className="stage-panel__meta">
                          {stage.meta.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}
                </div>

                <div className="growth__art">
                  <div
                    className="grow-art"
                    style={{ transform: `scale(${scale})` }}
                    aria-hidden="true"
                  >
                    <span className="grow-art__neck" />
                    <span className="grow-art__sleeve grow-art__sleeve--l" />
                    <span className="grow-art__sleeve grow-art__sleeve--r" />
                    <span className="grow-art__body" />
                    <span className="grow-art__leg grow-art__leg--l" />
                    <span className="grow-art__leg grow-art__leg--r" />
                    <span className="grow-art__snap grow-art__snap--a" />
                    <span className="grow-art__snap grow-art__snap--b" />
                  </div>
                  <span className="growth__measure">
                    {(50 + p * 36).toFixed(0)} cm centre back
                  </span>
                </div>
              </div>

              <div className="growth__ruler" aria-hidden="true">
                <span className="growth__ruler-line" />
                <span className="growth__ruler-fill" style={{ transform: `scaleX(${p})` }} />
                <span className="growth__marker" style={{ left: `${p * 100}%` }} />
                <div className="growth__ticks">
                  {STAGES.map((stage) => (
                    <span key={stage.no}>{stage.age} months</span>
                  ))}
                </div>
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
