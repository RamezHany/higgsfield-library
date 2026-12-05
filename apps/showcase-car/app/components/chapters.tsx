"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { BatteryDiagram, MotorDiagram, NightRoad, PlanDrawing } from "./car-art";

const CHAPTERS = [
  {
    id: "01",
    name: "CITY",
    title: "Torque, instantly.",
    copy: "No wait for a gearbox. Dual motors put 480 hp on both axles from the first metre, then hand it back to regenerative braking when the light turns red.",
    Art: MotorDiagram,
  },
  {
    id: "02",
    name: "COAST",
    title: "Six hundred kilometres. One charge.",
    copy: "A 92 kWh pack and a low, clean floor give the 01 a 620 km WLTP range. The route is the point, not the calculation.",
    Art: BatteryDiagram,
  },
  {
    id: "03",
    name: "NIGHT",
    title: "The quiet arrives.",
    copy: "At speed the cabin holds 37 dB. No engine note to edit out — just tyre, air, and a thin line of light on the road ahead.",
    Art: NightRoad,
  },
] as const;

/**
 * Text layers: outgoing headline reaches 0 before the next rises, so two
 * titles never share the frame. Art uses a hard cut on the active index so
 * the plate never goes blank between chapters (backdrop stays drawn too).
 */
/* Outgoing reaches 0 at t=1.0; next starts after that — never overlapping. */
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

export function Chapters() {
  return (
    <section className="chapters" id="chapters">
      <PinnedSection
        length="135vh"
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
                  <div className="scene__backdrop" aria-hidden="true">
                    <PlanDrawing />
                  </div>
                  {CHAPTERS.map((chapter, i) => {
                    const Art = chapter.Art;
                    const on = i === active;
                    return (
                      <div
                        className={`art-layer${on ? " is-on" : ""}`}
                        key={chapter.id}
                        aria-hidden={!on}
                      >
                        <Art />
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
                      >
                        <span className="chapters__num">{chapter.id}</span>
                        <span>{chapter.name}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="chapters__copy-stack">
                    {CHAPTERS.map((chapter, i) => {
                      const opacity = textOpacity(p, i, CHAPTERS.length);
                      return (
                        <div
                          className="copy-layer"
                          key={chapter.id}
                          style={{
                            opacity,
                            pointerEvents: opacity > 0 ? "auto" : "none",
                          }}
                          aria-hidden={opacity === 0}
                        >
                          <h2>{chapter.title}</h2>
                          <p>{chapter.copy}</p>
                        </div>
                      );
                    })}
                  </div>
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
