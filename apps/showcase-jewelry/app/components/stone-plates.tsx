"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const stones = [
  {
    id: "01",
    name: "Brilliant",
    carat: "0.82 CT",
    grade: "G / VS1",
    art: "brilliant",
    note: "The house setting. Fifty-seven facets, cut for a hard, clean flash.",
  },
  {
    id: "02",
    name: "Emerald cut",
    carat: "1.10 CT",
    grade: "F / VVS2",
    art: "emerald",
    note: "Step-cut and long in the finger. Quiet from the side, deliberate head-on.",
  },
  {
    id: "03",
    name: "Pear",
    carat: "0.74 CT",
    grade: "H / VS1",
    art: "pear",
    note: "Set with the point toward the hand. One claw protects the tip.",
  },
] as const;

/** Flat CSS stones, uncovered with a clip edge and offset on scroll. */
export function StonePlates() {
  return (
    <div className="plate-grid">
      {stones.map((stone, index) => (
        <article className="plate" key={stone.id}>
          <div className="plate__meta">
            <span>NO. {stone.id}</span>
            <span>{stone.carat}</span>
          </div>
          <ImageReveal
            className="plate__reveal"
            direction="up"
            duration={1100}
            delay={index * 140}
          >
            <Parallax className="plate__drift" distance={index === 1 ? 44 : 64}>
              <div className={`stone-art stone-art--${stone.art}`} aria-hidden="true">
                <div className={`stone-shape stone-shape--${stone.art}`}>
                  <span className="stone__facet stone__facet--a" />
                  <span className="stone__facet stone__facet--b" />
                  <span className="stone__facet stone__facet--c" />
                  <span className="stone__table" />
                </div>
              </div>
            </Parallax>
          </ImageReveal>
          <div className="plate__caption">
            <h3>{stone.name}</h3>
            <p className="plate__grade">{stone.grade}</p>
            <p>{stone.note}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
