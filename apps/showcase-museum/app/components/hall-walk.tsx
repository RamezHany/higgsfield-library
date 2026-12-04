"use client";

import type { CSSProperties } from "react";
import { PinnedSection } from "@higgsfield/motion";

const HALLS = [
  {
    number: "01",
    name: "Forms",
    copy: "Chairs, tools and vessels — the objects a hand remembers.",
    count: "68 objects",
    spec: "Bent plywood · cast iron · glazed clay",
  },
  {
    number: "02",
    name: "Signs",
    copy: "Type, posters and wayfinding. The moment instruction becomes image.",
    count: "74 objects",
    spec: "Screenprint · enamel · painted steel",
  },
  {
    number: "03",
    name: "Systems",
    copy: "Kits, packaging and interfaces. Design as an agreement you never read.",
    count: "78 objects",
    spec: "Board · injection mould · printed grid",
  },
] as const;

function ObjectStudy({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="study study--chair" aria-hidden="true">
        <span className="study__back" />
        <span className="study__seat" />
        <span className="study__leg study__leg--left" />
        <span className="study__leg study__leg--right" />
        <span className="study__accent" />
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="study study--poster" aria-hidden="true">
        <span className="study__letter">A</span>
        <span className="study__rule study__rule--one" />
        <span className="study__rule study__rule--two" />
        <span className="study__accent" />
      </div>
    );
  }

  return (
    <div className="study study--grid" aria-hidden="true">
      {Array.from({ length: 12 }, (_, cell) => (
        <span
          key={cell}
          className={cell === 5 ? "study__cell study__cell--accent" : "study__cell"}
        />
      ))}
    </div>
  );
}

export function HallWalk() {
  return (
    <section className="walk" id="galleries" aria-label="The three galleries">
      <PinnedSection
        length="220vh"
        className="walk__pin"
        stageClassName="walk__stage"
      >
        {(progress) => {
          const position = progress * (HALLS.length - 1);
          const active = Math.min(HALLS.length - 1, Math.floor(position + 0.001));
          const hall = HALLS[active];
          const trackStyle: CSSProperties = {
            transform: `translate3d(${(-position * 100).toFixed(3)}vw, 0, 0)`,
          };

          return (
            <div className="walk__interior">
              <div className="walk__floor" aria-hidden="true">
                <div className="walk__floor-grid">
                  {Array.from({ length: 13 }, (_, line) => (
                    <span
                      key={`seam-${line}`}
                      className="walk__seam"
                      style={{ left: `${line * 9}%` }}
                    />
                  ))}
                  {Array.from({ length: 5 }, (_, line) => (
                    <span
                      key={`cross-${line}`}
                      className="walk__cross"
                      style={{ top: `${10 + line * 23}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="walk__ceiling" aria-hidden="true">
                {Array.from({ length: 9 }, (_, light) => (
                  <span
                    key={light}
                    className={
                      light === 4
                        ? "walk__light walk__light--accent"
                        : "walk__light"
                    }
                    style={{
                      left: `${light * 13}%`,
                      transform: `translate3d(${(-progress * 380).toFixed(2)}vw, 0, 0)`,
                    }}
                  />
                ))}
              </div>

              <div className="walk__track" style={trackStyle}>
                {HALLS.map((room, index) => (
                  <article className="walk__bay" key={room.number}>
                    <span className="walk__numeral" aria-hidden="true">
                      {room.number}
                    </span>
                    <div className="walk__bay-top">
                      <span className="label">Gallery {room.number} / 03</span>
                      <span className="label">{room.spec}</span>
                    </div>
                    <div className="walk__bay-copy">
                      <h2 className="walk__bay-title">{room.name}</h2>
                      <p className="walk__bay-line">{room.copy}</p>
                      <span className="label">{room.count}</span>
                    </div>
                    <div className="walk__plinth">
                      <ObjectStudy index={index} />
                      <span className="walk__plinth-label label">
                        Study {room.number} / Archive
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              <div className="walk__hud">
                <span className="label">
                  Walking / Hall {hall.number} of 03
                </span>
                <span className="walk__hud-title">{hall.name}</span>
                <span className="label">{hall.count}</span>
              </div>
              <div className="walk__rail" aria-hidden="true">
                <span style={{ width: `${(progress * 100).toFixed(2)}%` }} />
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
