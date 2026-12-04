"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const covers = [
  {
    issue: "21",
    season: "SPRING 2026",
    title: "THE GROUND FLOOR",
    deck: "Thresholds, counters, public rooms",
    note: "180 pages / 14 projects / editorial essay",
    direction: "up" as const,
  },
  {
    issue: "20",
    season: "WINTER 2025",
    title: "LOAD BEARING",
    deck: "Structures with more than one job",
    note: "180 pages / field notes from Porto and Osaka",
    direction: "left" as const,
  },
  {
    issue: "19",
    season: "AUTUMN 2025",
    title: "AFTER USE",
    deck: "Buildings between purposes",
    note: "180 pages / 9 buildings / 4 correspondents",
    direction: "up" as const,
  },
];

/** Covers composed entirely from type, hard rules and flat blocks. */
export function CoverPlates() {
  return (
    <div className="covers__grid">
      {covers.map((cover) => (
        <article className="cover" key={cover.issue}>
          <div className="cover__head">
            <span>SECTION / {cover.issue}</span>
            <span>{cover.season}</span>
          </div>

          <ImageReveal className="cover__window" direction={cover.direction} duration={950}>
            <div className="cover__sheet">
              <Parallax distance={58} className="cover__ghost">
                <span aria-hidden="true">{cover.issue}</span>
              </Parallax>
              <div className="cover__masthead">SECTION</div>
              <div className="cover__rule" />
              <div className="cover__title">{cover.title}</div>
              <div className="cover__footline">
                <span>{cover.deck}</span>
                <span className="cover__ticks" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, index) => (
                    <span key={index} />
                  ))}
                </span>
              </div>
            </div>
          </ImageReveal>

          <p className="cover__note">{cover.note}</p>
        </article>
      ))}
    </div>
  );
}
