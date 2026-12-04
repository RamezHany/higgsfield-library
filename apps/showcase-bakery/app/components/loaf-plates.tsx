"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const loaves = [
  {
    id: "01",
    name: "Country boule",
    weight: "900 G",
    art: "boule",
    note: "Blind quarter, open crumb, a crust that crackles for an hour after the bake.",
  },
  {
    id: "02",
    name: "Seeded batard",
    weight: "780 G",
    art: "batard",
    note: "Linseed and sunflower soaked overnight, folded in at the second turn.",
  },
  {
    id: "03",
    name: "Tin loaf",
    weight: "650 G",
    art: "tin",
    note: "Baked covered, then uncovered. Built for toast and a soft, even crumb.",
  },
] as const;

/** Flat CSS loaves, each uncovered with a clip edge and a small parallax drift. */
export function LoafPlates() {
  return (
    <div className="plate-grid">
      {loaves.map((loaf, index) => (
        <article className="plate" key={loaf.id}>
          <div className="plate__meta">
            <span>NO. {loaf.id}</span>
            <span>{loaf.weight}</span>
          </div>
          <ImageReveal
            className="plate__reveal"
            direction="up"
            duration={1100}
            delay={index * 140}
          >
            <Parallax className="plate__drift" distance={index === 1 ? 44 : 64}>
              <div className={`loaf loaf--${loaf.art}`} aria-hidden="true">
                <span className="loaf__body" />
                <span className="loaf__score loaf__score--a" />
                <span className="loaf__score loaf__score--b" />
                <span className="loaf__speck loaf__speck--a" />
                <span className="loaf__speck loaf__speck--b" />
                <span className="loaf__speck loaf__speck--c" />
              </div>
            </Parallax>
          </ImageReveal>
          <div className="plate__caption">
            <h3>{loaf.name}</h3>
            <p>{loaf.note}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
