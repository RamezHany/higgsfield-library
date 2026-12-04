"use client";

import type { CSSProperties } from "react";
import { PinnedSection } from "@higgsfield/motion";

const PHASES = [
  { num: "01", label: "Select", note: "One board lot, matched grain" },
  { num: "02", label: "Cut", note: "12 mm tenon, 8° shoulder" },
  { num: "03", label: "Fit", note: "Drawbored, walnut pin" },
];

function arrive(progress: number, from: number, to: number) {
  return Math.min(1, Math.max(0, (progress - from) / (to - from)));
}

export function Room() {
  return (
    <PinnedSection className="room" stageClassName="room__stage" length="240vh">
      {(progress) => {
        const phase = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
        const back = arrive(progress, 0.02, 0.28);
        const seat = arrive(progress, 0.18, 0.46);
        const legs = arrive(progress, 0.34, 0.62);
        const pin = arrive(progress, 0.68, 0.9);

        return (
          <div className="room__inner">
            <div className="room__head">
              <p className="eyebrow">02 / The room, in layers</p>
              <span className="room__count">
                {String(phase + 1).padStart(2, "0")} / 03
              </span>
            </div>

            <div className="room__scene" style={{ "--p": progress } as CSSProperties}>
              <div className="room__plane room__plane--back">
                <span className="room__gridline room__gridline--a" />
                <span className="room__gridline room__gridline--b" />
                <span className="room__gridline room__gridline--c" />
              </div>
              <div className="room__plane room__plane--side" />
              <div className="room__plane room__plane--floor" />

              <div className="room__object" aria-hidden="true">
                <span
                  className="room__part room__part--backrest"
                  style={{
                    opacity: back,
                    transform: `translateY(${(1 - back) * 26}px)`,
                  }}
                />
                <span
                  className="room__part room__part--seat"
                  style={{
                    opacity: seat,
                    transform: `translateY(${(1 - seat) * 36}px)`,
                  }}
                />
                <span
                  className="room__part room__part--leg room__part--leg-a"
                  style={{
                    opacity: legs,
                    transform: `translateY(${(1 - legs) * 50}px)`,
                  }}
                />
                <span
                  className="room__part room__part--leg room__part--leg-b"
                  style={{
                    opacity: legs,
                    transform: `translateY(${(1 - legs) * 50}px)`,
                  }}
                />
                <span className="room__mortise" />
                <span
                  className="room__part room__part--pin"
                  style={{
                    opacity: pin,
                    transform: `translateX(${(1 - pin) * -34}px)`,
                  }}
                />
              </div>
            </div>

            <div className="room__rail">
              {PHASES.map((item, index) => (
                <div
                  className={`room__phase${index === phase ? " is-active" : ""}`}
                  key={item.num}
                >
                  <span className="room__phase-num">{item.num}</span>
                  <span className="room__phase-label">{item.label}</span>
                  <span className="room__phase-note">{item.note}</span>
                </div>
              ))}
            </div>

            <div className="room__foot">
              <span>Mortise &amp; tenon — 12 mm</span>
              <div className="room__progress">
                <i style={{ width: `${progress * 100}%` }} />
              </div>
              <span>{Math.round(progress * 100)}%</span>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
