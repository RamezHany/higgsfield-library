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

/** Exclusive stage: outgoing copy fully hidden before the next appears. */
function stageVisibility(scaled: number, index: number) {
  const active = Math.min(2, Math.floor(Math.min(scaled, 2.999)));
  if (index !== active) {
    return { opacity: 0, visibility: "hidden" as const, local: 0 };
  }
  const local = scaled - active;
  const hold = local < 0.12 ? local / 0.12 : local > 0.88 ? (1 - local) / 0.12 : 1;
  const clamped = Math.min(1, Math.max(0, hold));
  const visible = clamped > 0.05;
  return {
    opacity: visible ? clamped : 0,
    visibility: visible ? ("visible" as const) : ("hidden" as const),
    local: clamped,
  };
}

/** The wheel stays put while scroll centres, pulls and trims one vessel. */
export function ThrowingStages() {
  return (
    <PinnedSection
      className="throwing"
      stageClassName="throwing__stage"
      length="140vh"
      start="top"
      end="bottom"
    >
      {(progress) => {
        const p = clamp(progress);
        const scaled = p * 3;
        const active = Math.min(2, Math.floor(Math.min(scaled, 2.999)));
        const pull = clamp(p / 0.62);
        const trim = clamp((p - 0.62) / 0.38);

        /* Start as a substantial centred lump so pin entry is never a blank viewport. */
        const height = Math.round(88 + pull * 108 - trim * 14);
        const opening = Math.round(54 + pull * 44 + trim * 10);
        const belly = Math.round(78 + pull * 54 - trim * 12);
        const foot = Math.round(70 + pull * 8 - trim * 8);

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
                  const { opacity, visibility, local } = stageVisibility(scaled, index);
                  const barStyle = { width: `${local * 100}%` } as CSSProperties;
                  const rowStyle = { opacity, visibility } as CSSProperties;

                  return (
                    <div
                      className={index === active ? "stage is-active" : "stage"}
                      style={rowStyle}
                      aria-hidden={visibility === "hidden"}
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
