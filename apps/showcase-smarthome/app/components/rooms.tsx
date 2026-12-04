"use client";

import type { CSSProperties } from "react";
import { clamp, easeOutCubic, PinnedSection } from "@higgsfield/motion";

const SCENES = [
  {
    number: "01",
    name: "MORNING",
    summary: "The blinds open to 40%. The kettle goes on. Lights rise to 60%.",
    note:
      "A single command at 07:10. Four devices answer, and the hall lamp waits until the entry sensor sees movement.",
    devices: "05 devices active",
  },
  {
    number: "02",
    name: "EVENING",
    summary: "Lights fall to 20%. Both locks engage. The hall sensor arms.",
    note:
      "At 19:40 the house moves to low light. The living lamp keeps its own dimming curve so the room never jumps.",
    devices: "07 devices active",
  },
  {
    number: "03",
    name: "AWAY",
    summary: "Everything off. The bridge and the two locks stay awake.",
    note:
      "The away scene is a state, not a timer. It holds until a registered phone comes back through the front door.",
    devices: "03 devices active",
  },
];

const SLATS = [0, 1, 2, 3];

function RoomArt({ local, scene }: { local: number; scene: string }) {
  const sunRise = (1 - easeOutCubic(local)) * 55;
  const lampWidth = 70 + easeOutCubic(local) * 30;

  return (
    <div className="rooms__frame" aria-hidden="true">
      <span className="rooms__wall" />
      <span className="rooms__window">
        <span className="rooms__sun" style={{ transform: `translate(-50%, ${sunRise}px)` }} />
        {SLATS.map((slat) => (
          <span className="rooms__slat" key={slat} />
        ))}
      </span>
      <span className="rooms__floor" />
      <span className="rooms__table" />
      <span className="rooms__chair" />
      <span
        className="rooms__lamp"
        style={{ "--lamp-spread": `${lampWidth}%` } as CSSProperties}
      />
      <span className="rooms__node rooms__node--one" />
      <span className="rooms__node rooms__node--two" />
      <span className="rooms__stamp">{scene}</span>
    </div>
  );
}

export function Rooms() {
  return (
    <PinnedSection
      className="rooms"
      stageClassName="rooms__stage"
      length="250vh"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = Math.min(SCENES.length - 1, Math.floor(p * SCENES.length));
        const local = clamp(p * SCENES.length - active);
        const current = SCENES[active] ?? SCENES[0];
        const percent = String(Math.round(p * 100)).padStart(3, "0");
        const clock =
          active === 0
            ? `07:${String(10 + Math.round(local * 45)).padStart(2, "0")}`
            : active === 1
              ? `19:${String(40 + Math.round(local * 19)).padStart(2, "0")}`
              : "00:00";

        return (
          <div className="rooms__inner">
            <div className="rooms__head">
              <span>02 / Three scenes</span>
              <span>Day cycle — {percent}%</span>
            </div>

            <div className="rooms__main">
              <div className="rooms__index">
                <span className="rooms__big">{current.number}</span>
                <span className="rooms__of">/ 03</span>
                <span className="rooms__clock">{clock}</span>
              </div>

              <div className="rooms__screen">
                {SCENES.map((scene, index) => (
                  <div
                    key={scene.number}
                    className="rooms__scene"
                    data-scene={scene.name.toLowerCase()}
                    style={{
                      opacity: index === active ? 1 : 0,
                      transform: `translateY(${index === active ? 0 : 18}px) scale(${
                        index === active ? 1 : 0.99
                      })`,
                    }}
                  >
                    <RoomArt local={index === active ? local : 0} scene={scene.name} />
                  </div>
                ))}
              </div>

              <div className="rooms__list">
                {SCENES.map((scene, index) => (
                  <div
                    key={scene.number}
                    className={index === active ? "rooms__item is-active" : "rooms__item"}
                  >
                    <span>{scene.number}</span>
                    <span>{scene.name}</span>
                    <span>{scene.devices}</span>
                  </div>
                ))}
                <div className="rooms__track" aria-hidden="true">
                  <span style={{ width: `${easeOutCubic(p) * 100}%` }} />
                </div>
              </div>
            </div>

            <div className="rooms__detail" key={current.number}>
              <h2>{current.summary}</h2>
              <div className="rooms__detail-foot">
                <p>{current.note}</p>
                <span>{current.name} / LOCAL</span>
              </div>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
