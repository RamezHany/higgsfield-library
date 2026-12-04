"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { Chili, FermentJar, SauceBottle } from "./css-visuals";

const chapters = [
  {
    number: "01",
    title: "FRUIT",
    eyebrow: "Raw material",
    lead: "We buy whole chilli from two growers and weigh it the day it arrives. Stems come off by hand. Nothing is bought as a paste or a powder.",
    facts: ["PICKED RIPE", "STEMMED BY HAND", "WEIGHED ON ARRIVAL"],
    visual: "fruit" as const,
    caption: "WHOLE FRUIT · NO POWDER",
  },
  {
    number: "02",
    title: "FERMENT",
    eyebrow: "Fourteen days",
    lead: "Chilli, salt and water go into a sealed crock. Fourteen days later the pH is where we want it and the fruit tastes darker, rounder and more complete.",
    facts: ["14 DAYS", "SEA SALT ONLY", "pH TESTED DAILY"],
    visual: "ferment" as const,
    caption: "SEALED CROCK · DAY 14",
  },
  {
    number: "03",
    title: "BOTTLE",
    eyebrow: "Small batch",
    lead: "We blend in sixty-litre lots, bottle by hand and label each batch with its Scoville result. Eight blends, and every one of them leaves the room as a full bottle.",
    facts: ["60 LITRE LOTS", "LAB-MEASURED SHU", "NO EXTRACTS"],
    visual: "bottle" as const,
    caption: "FIFTY ML · BATCH DATED",
  },
];

function ChapterVisual({ kind }: { kind: (typeof chapters)[number]["visual"] }) {
  if (kind === "fruit") {
    return (
      <span className="chapter__fruit">
        <Chili className="chili--a" />
        <Chili className="chili--b" />
        <Chili className="chili--c" />
      </span>
    );
  }

  if (kind === "ferment") {
    return <FermentJar className="chapter__jar" />;
  }

  return <SauceBottle className="chapter__bottle" />;
}

/** Three pinned chapters: fruit, ferment, bottle. */
export function Chapters() {
  return (
    <section className="chapters" id="process" aria-labelledby="chapters-title">
      <PinnedSection
        className="chapters__pin"
        stageClassName="chapters__stage"
        length="240vh"
      >
        {(progress) => {
          const position = Math.min(2, progress * 3);
          const active = Math.floor(position);

          return (
            <div className="chapters__grid">
              <div className="chapters__head">
                <span className="eyebrow">03 / The process</span>
                <h2 id="chapters-title">THREE THINGS HAPPEN.</h2>
                <nav className="chapters__rail" aria-label="Process chapters">
                  {chapters.map((chapter, index) => (
                    <span
                      key={chapter.number}
                      className={index === active ? "is-active" : undefined}
                    >
                      {chapter.number} {chapter.title}
                    </span>
                  ))}
                </nav>
              </div>

              <div className="chapters__panels">
                {chapters.map((chapter, index) => {
                  const visibility = Math.max(0, 1 - Math.abs(position - index));
                  const style = {
                    opacity: visibility,
                    transform: `translate3d(0, ${(1 - visibility) * 64}px, 0)`,
                  } as CSSProperties;

                  return (
                    <article
                      className="chapter__panel"
                      key={chapter.number}
                      style={style}
                      aria-hidden={index !== active}
                    >
                      <div className="chapter__copy">
                        <span className="chapter__number">
                          {chapter.number} / 03 — {chapter.eyebrow}
                        </span>
                        <h3>{chapter.title}</h3>
                        <p>{chapter.lead}</p>
                        <ul>
                          {chapter.facts.map((fact) => (
                            <li key={fact}>{fact}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="chapter__visual">
                        <ChapterVisual kind={chapter.visual} />
                        <span className="chapter__caption">{chapter.caption}</span>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="chapters__foot">
                <span>FRUIT → FERMENT → BOTTLE</span>
                <span>14 DAYS · 60 LITRE LOTS · NO EXTRACTS</span>
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
