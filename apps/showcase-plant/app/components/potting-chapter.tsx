"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { Leaf, type LeafShape, type LeafTone } from "./leaf";

type Stem = {
  name: string;
  nursery: string;
  tilt: number;
  length: string;
  size: string;
  tone: LeafTone;
  shape: LeafShape;
  at: number;
};

const stems: Stem[] = [
  { name: "FICUS", nursery: "Yard Gate", tilt: -46, length: "62%", size: "clamp(44px, 5.6vw, 86px)", tone: "accent", shape: "oval", at: 0.1 },
  { name: "MONSTERA", nursery: "Fern Hollow", tilt: -29, length: "78%", size: "clamp(48px, 6vw, 92px)", tone: "ink", shape: "split", at: 0.21 },
  { name: "POTHOS", nursery: "North Row", tilt: -13, length: "68%", size: "clamp(42px, 5vw, 80px)", tone: "accent", shape: "heart", at: 0.32 },
  { name: "CALATHEA", nursery: "Quarry Green", tilt: 5, length: "84%", size: "clamp(46px, 5.8vw, 88px)", tone: "ink", shape: "lance", at: 0.43 },
  { name: "PHILODENDRON", nursery: "Fern Hollow", tilt: 23, length: "71%", size: "clamp(44px, 5.4vw, 84px)", tone: "accent", shape: "round", at: 0.54 },
  { name: "SANSEVIERIA", nursery: "Yard Gate", tilt: 41, length: "59%", size: "clamp(40px, 5vw, 78px)", tone: "ink", shape: "striped", at: 0.65 },
  { name: "SPATHIPHYLLUM", nursery: "North Row", tilt: 57, length: "51%", size: "clamp(38px, 4.8vw, 74px)", tone: "accent", shape: "lance", at: 0.76 },
];

function between(progress: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (progress - start) / (end - start)));
}

function easeOut(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

export function PottingChapter() {
  return (
    <section className="potting" id="potting" aria-labelledby="potting-heading">
      <PinnedSection
        className="potting__pin"
        stageClassName="potting__stage"
        length="260vh"
      >
        {(progress) => {
          const placed = stems.filter((stem) => progress > stem.at).length;
          const pot = between(progress, 0.01, 0.12);

          return (
            <div className="potting__grid">
              <div className="potting__top">
                <span className="eyebrow">02 / The potting</span>
                <span className="potting__counter">
                  LEAVES PLACED {String(placed).padStart(2, "0")} / 07
                </span>
              </div>

              <div className="potting__copy">
                <h2 id="potting-heading" className="potting__heading">
                  Seven leaves.
                  <br />
                  <em>One pot.</em>
                </h2>
                <p className="potting__body">
                  Trays arrive from our four nurseries on Thursday. We pot on Friday, one
                  stem at a time, and write the care card while the soil is still loose.
                  Nothing is wrapped until it has been checked a second time.
                </p>
                <ol className="potting__ledger">
                  {stems.map((stem) => {
                    const active = progress > stem.at;
                    return (
                      <li className={active ? "is-active" : undefined} key={stem.name}>
                        <span>{stem.name}</span>
                        <span>{stem.nursery}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="potting__work" aria-hidden="true">
                <span className="potting__rule potting__rule--v" />
                <span className="potting__rule potting__rule--h" />
                <span className="potting__axis">N ↑ / DISPLAY BENCH</span>
                {stems.map((stem) => {
                  const lift = easeOut(between(progress, stem.at, stem.at + 0.17));
                  const style = {
                    "--tilt": `${stem.tilt}deg`,
                    "--counter": `${-stem.tilt}deg`,
                    "--length": stem.length,
                    "--size": stem.size,
                    "--grow": 0.4 + lift * 0.6,
                    opacity: lift,
                  } as CSSProperties;

                  return (
                    <span className="potting__sprig" key={stem.name} style={style}>
                      <Leaf tone={stem.tone} shape={stem.shape} />
                    </span>
                  );
                })}
                <span
                  className="potting__pot"
                  style={{ "--pot-grow": 0.78 + pot * 0.22 } as CSSProperties}
                />
                <div className="potting__scale">
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((tick) => (
                    <span key={tick} />
                  ))}
                  <small>0 — 30 CM / POT DEPTH</small>
                </div>
                <span className="potting__progress">
                  <span style={{ width: `${(progress * 100).toFixed(2)}%` }} />
                </span>
              </div>

              <div className="potting__foot">
                <span>THURSDAY IN · FRIDAY POTTED · TUESDAY OUT</span>
                <span aria-hidden="true">SCROLL TO BUILD THE PLANT ↑</span>
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
