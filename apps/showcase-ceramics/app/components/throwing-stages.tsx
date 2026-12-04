"use client";

import { PinnedSection, clamp } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const stages = [
  {
    index: "01",
    name: "CENTRE",
    speed: "140 RPM",
    detail:
      "A weighed lump is coned down, opened at the middle and kept true against the wheel head. If it is off-centre here, nothing after this holds.",
  },
  {
    index: "02",
    name: "PULL",
    speed: "110 RPM",
    detail:
      "Four slow pulls raise the wall. The clay between thumb and finger thins to a few millimetres while the belly opens out and the lip is kept level.",
  },
  {
    index: "03",
    name: "TRIM",
    speed: "90 RPM",
    detail:
      "At leather-hard the piece goes back on the wheel upside down. The foot is cut, the base is flattened, and the number is pressed while it is still soft.",
  },
];

function stageProgress(p: number, index: number): number {
  return clamp((p - index * 0.32) / 0.44);
}

/** The wheel stays put while scroll centres, pulls and trims one vessel. */
export function ThrowingStages() {
  return (
    <PinnedSection
      className="throwing"
      stageClassName="throwing__stage"
      length="240vh"
      start="top"
      end="bottom"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = p >= 0.66 ? 2 : p >= 0.33 ? 1 : 0;
        const pull = clamp(p / 0.62);
        const trim = clamp((p - 0.62) / 0.38);

        const height = Math.round(34 + pull * 160 - trim * 14);
        const opening = Math.round(32 + pull * 66 + trim * 10);
        const belly = Math.round(58 + pull * 74 - trim * 12);
        const foot = Math.round(58 + pull * 20 - trim * 8);

        const openHalf = opening / 4;
        const bellyHalf = belly / 4;
        const footHalf = foot / 4;
        const clipPath = `polygon(
          ${50 - openHalf}% 0%,
          ${50 + openHalf}% 0%,
          ${50 + openHalf + 1.5}% 9%,
          ${50 + bellyHalf}% 40%,
          ${50 + bellyHalf - 2}% 76%,
          ${50 + footHalf}% 100%,
          ${50 - footHalf}% 100%,
          ${50 - bellyHalf + 2}% 76%,
          ${50 - bellyHalf}% 40%,
          ${50 - openHalf - 1.5}% 9%
        )`;

        const vesselStyle = { height: `${height}px`, clipPath } as CSSProperties;
        const rimStyle = {
          width: `${opening}px`,
          bottom: `${30 + height - 8}px`,
        } as CSSProperties;
        const trackStyle = { width: `${p * 100}%` } as CSSProperties;

        return (
          <div className="throwing__inner">
            <div className="throwing__head">
              <span className="eyebrow">CLAY / 09 — THROWING</span>
              <span>
                STAGE 0{active + 1} / 03 — {stages[active].name}
              </span>
            </div>

            <div className="throwing__scene">
              <div className="wheel" aria-hidden="true">
                <span className="wheel__axis" />
                <span className="wheel__head" />
                <span className="wheel__scale">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <div className="vessel" style={vesselStyle} />
                <span className="vessel__rim" style={rimStyle} />
              </div>

              <div className="throwing__list">
                {stages.map((stage, index) => {
                  const local = stageProgress(p, index);
                  const barStyle = { width: `${local * 100}%` } as CSSProperties;
                  const rowStyle = { opacity: 0.42 + local * 0.58 } as CSSProperties;

                  return (
                    <div
                      className={index === active ? "stage is-active" : "stage"}
                      style={rowStyle}
                      key={stage.index}
                    >
                      <span className="stage__index">{stage.index}</span>
                      <div className="stage__main">
                        <span className="stage__name">{stage.name}</span>
                        <span className="stage__speed">{stage.speed}</span>
                        <span className="stage__detail">{stage.detail}</span>
                      </div>
                      <span className="stage__bar" aria-hidden="true">
                        <span style={barStyle} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="throwing__foot">
              <span>STONEWARE / FIRED TO 1240°C</span>
              <span>{Math.round(p * 100)}%</span>
            </div>
            <div className="throwing__track" aria-hidden="true">
              <span style={trackStyle} />
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
