"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const CHAPTERS = [
  {
    id: "01",
    name: "CITY",
    title: "Torque, instantly.",
    copy: "No wait for a gearbox. Dual motors put 480 hp on both axles from the first metre, then hand it back to regenerative braking when the light turns red.",
  },
  {
    id: "02",
    name: "COAST",
    title: "Six hundred kilometres. One charge.",
    copy: "A 92 kWh pack and a low, clean floor give the 01 a 620 km WLTP range. The route is the point, not the calculation.",
  },
  {
    id: "03",
    name: "NIGHT",
    title: "The quiet arrives.",
    copy: "At speed the cabin holds 37 dB. No engine note to edit out — just tyre, air, and a thin line of light on the road ahead.",
  },
] as const;

const BUILDINGS = [34, 58, 42, 76, 50, 88, 46, 66, 38, 54];
const STARS = [
  { left: "9%", top: "14%", size: 2 },
  { left: "22%", top: "31%", size: 1 },
  { left: "36%", top: "11%", size: 2 },
  { left: "49%", top: "26%", size: 1 },
  { left: "61%", top: "8%", size: 2 },
  { left: "74%", top: "34%", size: 1 },
  { left: "88%", top: "17%", size: 2 },
] as const;

export function Chapters() {
  return (
    <section className="chapters" id="chapters">
      <PinnedSection
        length="240vh"
        className="chapters__pin"
        stageClassName="chapters__stage"
      >
        {(progress) => {
          const p = Math.min(1, Math.max(0, progress));
          const scaled = p * CHAPTERS.length;
          const active = Math.min(CHAPTERS.length - 1, Math.floor(scaled));
          const counter = String(Math.round(p * 100)).padStart(3, "0");

          return (
            <div className="chapters__inner" style={{ "--p": p } as CSSProperties}>
              <div className="chapters__head">
                <span className="eyebrow">03 / 05 — Three roads</span>
                <span className="chapters__counter">{counter} / 100</span>
              </div>

              <div className="chapters__stage-body">
                <div className="chapters__scene">
                  {CHAPTERS.map((chapter, i) => {
                    const distance = Math.abs(scaled - (i + 0.5));
                    const opacity = Math.max(0, 1 - distance * 1.4);
                    return (
                      <div
                        className={`scene scene--${i}`}
                        key={chapter.id}
                        style={
                          {
                            opacity,
                            transform: `translate3d(${(scaled - (i + 0.5)) * -6}%, 0, 0)`,
                          } as CSSProperties
                        }
                        aria-hidden="true"
                      >
                        {i === 0 && (
                          <div className="city">
                            <div className="city__skyline">
                              {BUILDINGS.map((height, j) => (
                                <span
                                  className="city__tower"
                                  key={j}
                                  style={{ height: `${height}%` }}
                                />
                              ))}
                            </div>
                            <span className="city__window" />
                            <span className="city__road" />
                          </div>
                        )}
                        {i === 1 && (
                          <div className="coast">
                            <span className="coast__sun" />
                            <span className="coast__horizon" />
                            <span className="coast__water coast__water--a" />
                            <span className="coast__water coast__water--b" />
                            <span className="coast__water coast__water--c" />
                          </div>
                        )}
                        {i === 2 && (
                          <div className="night">
                            <div className="night__stars">
                              {STARS.map((star, j) => (
                                <span
                                  className="night__star"
                                  key={j}
                                  style={{
                                    left: star.left,
                                    top: star.top,
                                    width: star.size,
                                    height: star.size,
                                  }}
                                />
                              ))}
                            </div>
                            <span className="night__road" />
                            <span className="night__beam" />
                          </div>
                        )}
                        <span className="scene__name">{chapter.name}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="chapters__copy">
                  <ol className="chapters__list">
                    {CHAPTERS.map((chapter, i) => (
                      <li
                        key={chapter.id}
                        className={i === active ? "is-active" : undefined}
                        style={
                          {
                            opacity: Math.max(0.35, 1 - Math.abs(scaled - i) * 0.7),
                          } as CSSProperties
                        }
                      >
                        <span className="chapters__num">{chapter.id}</span>
                        <span>{chapter.name}</span>
                      </li>
                    ))}
                  </ol>
                  <h2 key={CHAPTERS[active].id}>{CHAPTERS[active].title}</h2>
                  <p key={`${CHAPTERS[active].id}-copy`}>{CHAPTERS[active].copy}</p>
                </div>
              </div>

              <div className="chapters__foot">
                <span>Dual motor · all-wheel drive · torque vectoring</span>
                <span>0–100 km/h — 3.4 s</span>
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
