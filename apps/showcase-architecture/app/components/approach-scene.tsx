"use client";

import { PinnedSection, clamp, lerp } from "@higgsfield/motion";

const chapters = ["APPROACH", "THRESHOLD", "INTERIOR"];

/** Three flat CSS planes travel at different speeds as the viewport is pinned. */
export function ApproachScene() {
  return (
    <PinnedSection
      className="approach"
      stageClassName="approach__stage"
      length="180vh"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = p < 0.34 ? 0 : p < 0.7 ? 1 : 2;

        return (
          <div className="scene">
            <div className="scene__top">
              <span className="scene__eyebrow">AXIS / SECTION AA — MOVEMENT STUDY</span>
              <span className="scene__counter">{String(Math.round(p * 100)).padStart(3, "0")}</span>
            </div>

            <div className="scene__viewport" aria-hidden="true">
              <div
                className="scene__plane scene__plane--far"
                style={{
                  transform: `translate3d(${lerp(6, -7, p)}%, 0, 0) scale(${lerp(1, 1.06, p)})`,
                }}
              >
                <div className="scene__facade">
                  {Array.from({ length: 7 }, (_, index) => (
                    <span key={index} />
                  ))}
                </div>
                <span className="scene__plane-tag">EXISTING WALL / 1912</span>
              </div>

              <div
                className="scene__plane scene__plane--mid"
                style={{
                  transform: `translate3d(${lerp(22, -24, p)}%, ${lerp(4, -4, p)}%, 0) scale(${lerp(1, 1.16, p)})`,
                }}
              >
                <span className="scene__door" style={{ height: `${lerp(18, 80, p)}%` }} />
                <span className="scene__plane-tag">NEW THRESHOLD / 2025</span>
              </div>

              <div
                className="scene__plane scene__plane--near"
                style={{
                  transform: `translate3d(${lerp(-15, 260, p)}%, 0, 0) scale(${lerp(1, 1.12, p)})`,
                }}
              >
                <span className="scene__near-rule" />
              </div>
            </div>

            <div className="scene__bottom">
              <div className="scene__chapters">
                {chapters.map((chapter, index) => (
                  <span
                    key={chapter}
                    className={index === active ? "scene__chapter is-active" : "scene__chapter"}
                  >
                    {`0${index + 1} / ${chapter}`}
                  </span>
                ))}
              </div>
              <div className="scene__progress" aria-hidden="true">
                <span style={{ width: `${p * 100}%` }} />
              </div>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
