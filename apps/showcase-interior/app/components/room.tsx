"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const BEATS = [
  {
    n: "01",
    name: "Wall",
    text: "The plane goes up first. Lime plaster, sanded back until the corners read sharp enough to cut yourself on.",
  },
  {
    n: "02",
    name: "Floor",
    text: "Narrow oak, laid to the long axis. The joint pattern is set on the drawing before a single board is cut.",
  },
  {
    n: "03",
    name: "Joinery",
    text: "Walnut, oiled and scribed on site. Each cabinet meets the wall it was measured against, not a nominal drawing.",
  },
];

const BOARDS = [12, 24, 36, 48, 60, 72, 84];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function RoomAssembly() {
  return (
    <PinnedSection
      className="room"
      stageClassName="room__stage"
      length="240vh"
      start="top"
      end="bottom"
    >
      {(progress) => {
        const p = clamp01(progress);
        const wall = clamp01(p / 0.26);
        const floor = clamp01((p - 0.2) / 0.3);
        const joinery = clamp01((p - 0.44) / 0.34);
        const light = clamp01((p - 0.72) / 0.28);
        const active = p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : 2;

        return (
          <div className="room__inner">
            <div className="room__head">
              <span className="eyebrow">02 / The assembly</span>
              <span className="room__legend">Wall / Floor / Joinery · 1:20</span>
            </div>

            <div className="room__title-row">
              <h2>
                A room,
                <br />
                assembled.
              </h2>
              <span className="room__phase">{BEATS[active].name} / 0{active + 1}</span>
            </div>

            <div className="room__scene" aria-hidden="true">
              <div
                className="room__wallside"
                style={{ opacity: wall, transform: `translate3d(${(1 - wall) * -18}px, 0, 0)` }}
              />
              <div
                className="room__wall"
                style={{ opacity: wall, transform: `translate3d(0, ${(1 - wall) * 26}px, 0)` }}
              >
                <span
                  className="room__light"
                  style={{ transform: `scaleY(${light})`, opacity: light }}
                />
              </div>
              <div
                className="room__floor"
                style={{ opacity: floor, transform: `scaleY(${floor})` }}
              >
                {BOARDS.map((left) => (
                  <span className="room__board" key={left} style={{ left: `${left}%` }} />
                ))}
              </div>
              <div
                className="room__joinery"
                style={{
                  opacity: joinery,
                  transform: `translate3d(0, ${(1 - joinery) * 46}px, 0)`,
                }}
              >
                <span className="joinery__top" />
                <span className="joinery__door joinery__door--left" />
                <span className="joinery__door joinery__door--right">
                  <span className="joinery__pull" />
                </span>
                <span className="joinery__plinth" />
              </div>
              <div
                className="room__bench"
                style={{ opacity: joinery, transform: `translate3d(${(1 - joinery) * 24}px, 0, 0)` }}
              />
              <span
                className="room__measure"
                style={{ transform: `scaleX(${wall})` }}
              />
              <span className="room__scene-label">Plane study / 07</span>
              <span className="room__scene-label room__scene-label--right">
                Assembly {String(Math.round(p * 100)).padStart(3, "0")}%
              </span>
            </div>

            <div className="room__beats">
              {BEATS.map((beat, index) => {
                const local = clamp01((p - index / 3) * 3);
                const state = index === active ? "active" : index < active ? "done" : "idle";

                return (
                  <article
                    className="room__beat"
                    data-state={state}
                    key={beat.n}
                    style={{ "--hf-local": local } as CSSProperties}
                  >
                    <span className="room__beat-n">{beat.n} / {beat.name.toUpperCase()}</span>
                    <p>{beat.text}</p>
                  </article>
                );
              })}
            </div>

            <div className="room__foot">
              <span>ROOM / 07 — Drawing to build</span>
              <span>{String(Math.round(p * 100)).padStart(3, "0")}% assembled</span>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
