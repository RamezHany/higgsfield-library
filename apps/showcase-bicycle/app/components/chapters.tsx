"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { tubePolygon } from "./bike-art";

const CHAPTERS = [
  {
    id: "01",
    name: "FRAME",
    title: "A frame you can read.",
    copy: "6061 aluminium, drawn once and kept. The 2026 geometry slackens the head angle to 72.5° and shortens the reach by 12 mm. You sit over the front wheel, not behind it.",
    detail: "6061-T6 · 72.5° head · 1,012 mm wheelbase",
  },
  {
    id: "02",
    name: "DRIVE",
    title: "Twenty-two ways forward.",
    copy: "A 2 × 11 drivetrain gives 22 speeds with a 10–42 t cassette. The shifts are short and deliberate, and quiet enough that you still hear the road under the tyres.",
    detail: "2 × 11 · 10–42 t · 11 kg complete",
  },
  {
    id: "03",
    name: "TRAIL",
    title: "Eleven kilograms of purpose.",
    copy: "The complete bike weighs 11 kg in size 54. It climbs without argument, descends without drama, and asks for nothing except a road worth taking.",
    detail: "700c · 32 mm tyres · hydraulic disc brakes",
  },
] as const;

const CASSETTE = [92, 79, 66, 53, 40, 27, 16] as const;
const CONTOURS = [16, 30, 44, 58, 72, 86] as const;

function FrameScene() {
  return (
    <div className="frame-geo" aria-hidden="true">
      <span className="frame-geo__tube" style={{ clipPath: tubePolygon(20, 82, 42, 28, 2.6) }} />
      <span className="frame-geo__tube" style={{ clipPath: tubePolygon(42, 28, 76, 36, 2.4) }} />
      <span className="frame-geo__tube" style={{ clipPath: tubePolygon(76, 36, 20, 82, 3.0) }} />
      <span className="frame-geo__node frame-geo__node--seat" />
      <span className="frame-geo__node frame-geo__node--head" />
      <span className="frame-geo__angle">72.5°</span>
      <span className="frame-geo__label">6061-T6</span>
      <span className="frame-geo__base" />
    </div>
  );
}

function DriveScene() {
  return (
    <div className="cassette" aria-hidden="true">
      {CASSETTE.map((size, index) => (
        <span
          className={index === 4 ? "cassette__ring cassette__ring--active" : "cassette__ring"}
          key={size}
          style={{ width: `${size}%`, height: `${size}%` }}
        />
      ))}
      <span className="cassette__label">2 × 11</span>
      <span className="cassette__sub">22 speeds · 10–42 t</span>
    </div>
  );
}

function TrailScene() {
  return (
    <div className="trail-geo" aria-hidden="true">
      {CONTOURS.map((top) => (
        <span className="trail-geo__contour" key={top} style={{ top: `${top}%` }} />
      ))}
      <span className="trail-geo__route" />
      <span className="trail-geo__marker" />
      <span className="trail-geo__label">11 kg · all of it useful</span>
    </div>
  );
}

const SCENES = [FrameScene, DriveScene, TrailScene];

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
                <span className="eyebrow">03 / 05 — Three chapters</span>
                <span className="chapters__counter">{counter} / 100</span>
              </div>

              <div className="chapters__body">
                <div className="chapters__scene">
                  {SCENES.map((Scene, index) => {
                    const distance = Math.abs(scaled - (index + 0.5));
                    return (
                      <div
                        className="scene"
                        key={CHAPTERS[index].id}
                        style={
                          {
                            opacity: Math.max(0, 1 - distance * 1.5),
                            transform: `translate3d(${(scaled - (index + 0.5)) * -7}%, 0, 0)`,
                          } as CSSProperties
                        }
                      >
                        <Scene />
                        <span className="scene__name">{CHAPTERS[index].name}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="chapters__copy">
                  <ol className="chapters__list">
                    {CHAPTERS.map((chapter, index) => (
                      <li
                        className={index === active ? "is-active" : undefined}
                        key={chapter.id}
                      >
                        <span className="chapters__num">{chapter.id}</span>
                        <span>{chapter.name}</span>
                      </li>
                    ))}
                  </ol>
                  <h2 key={CHAPTERS[active].id}>{CHAPTERS[active].title}</h2>
                  <p key={`${CHAPTERS[active].id}-copy`}>{CHAPTERS[active].copy}</p>
                  <span className="chapters__detail">{CHAPTERS[active].detail}</span>
                </div>
              </div>

              <div className="chapters__foot">
                <span>Frame · Drive · Trail</span>
                <span>2026 geometry · 11 kg · 22 speeds</span>
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
