"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const chapters = [
  {
    number: "I",
    city: "Reykjavík",
    coordinates: "64.14° N / 21.94° W",
    dates: "06—11 FEB 2026",
    detail: "Six days on the ice, in the water, and along the south coast.",
  },
  {
    number: "II",
    city: "Lisbon",
    coordinates: "38.72° N / 9.14° W",
    dates: "17—21 APR 2026",
    detail: "Five days of tiled façades, river light, and two hill towns.",
  },
  {
    number: "III",
    city: "Kyoto",
    coordinates: "35.01° N / 135.77° E",
    dates: "09—15 NOV 2026",
    detail: "Seven days of gateways, gardens, and the last warm trains.",
  },
];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function RoutePin() {
  return (
    <PinnedSection
      className="route"
      stageClassName="route__stage"
      length="260vh"
      start="top"
      end="bottom"
    >
      {(progress) => {
        const active = progress < 1 / 3 ? 0 : progress < 2 / 3 ? 1 : 2;

        return (
          <div className="route__inner">
            <div className="route__head">
              <span className="eyebrow">02 / The route</span>
              <span className="route__legend">Three chapters / one line</span>
            </div>

            <h2 className="route__title">
              Three stops.
              <br />
              One line.
            </h2>

            <div className="route__map" aria-hidden="true">
              <span className="route__base" />
              <span className="route__spine" style={{ transform: `scaleX(${clamp01(progress)})` }} />
              {chapters.map((chapter, index) => (
                <span
                  className={`route__dot${index <= active ? " is-on" : ""}`}
                  key={chapter.number}
                  style={{ left: `${index * 50}%` }}
                >
                  <span
                    className="route__branch"
                    style={{ transform: `scaleY(${clamp01((progress - index / 3) * 3)})` }}
                  />
                </span>
              ))}
            </div>

            <div className="route__stops">
              {chapters.map((chapter, index) => {
                const local = clamp01((progress - index / 3) * 3);
                const state = index === active ? "is-active" : index < active ? "is-done" : "";

                return (
                  <article
                    className={`route__stop ${state}`}
                    key={chapter.number}
                    style={{ "--hf-local": local } as CSSProperties}
                  >
                    <div className="route__stop-top">
                      <span className="route__roman">{chapter.number}</span>
                      <span className="route__dates">{chapter.dates}</span>
                    </div>
                    <h3>{chapter.city}</h3>
                    <span className="route__coords">{chapter.coordinates}</span>
                    <p>{chapter.detail}</p>
                  </article>
                );
              })}
            </div>

            <div className="route__foot">
              <span>Departure log / 2026</span>
              <span>
                {String(active + 1).padStart(2, "0")} — {chapters[active].city}
              </span>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
