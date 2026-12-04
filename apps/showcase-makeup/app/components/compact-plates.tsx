"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const plates = [
  {
    index: "01",
    type: "THE OBJECT",
    title: "One shell. Every shade.",
    copy:
      "Cast aluminium, a flat mirror and a magnetic seat. The pan lifts out with a press from the back; the shell stays with you for years.",
    meta: ["ALUMINIUM", "MAGNETIC PAN", "4.2 G"],
    art: "shell",
  },
  {
    index: "02",
    type: "THE FORMULA",
    title: "Six jobs, six pans.",
    copy:
      "Sheer, build, matte, satin, glow and cover. Each formula is pressed at its own density, so the pan does what its label says.",
    meta: ["6 FORMULAS", "TALC-FREE BASE", "LOT 02"],
    art: "formula",
  },
  {
    index: "03",
    type: "THE SURFACE",
    title: "Two ways to catch light.",
    copy:
      "Matte sits flat and dry. Satin holds one low, even reflection. No shimmer, no gloss, no filter required between the two.",
    meta: ["02 FINISHES", "MATTE / SATIN", "NO GLITTER"],
    art: "finish",
  },
] as const;

const formulas = ["SHEER", "BUILD", "MATTE", "SATIN", "GLOW", "COVER"] as const;

/** Three CSS-only plates: the shell, the formulas and the finishes. */
export function CompactPlates() {
  return (
    <div className="plates">
      {plates.map((plate, index) => {
        const direction: "up" | "left" = index === 2 ? "left" : "up";

        return (
          <article className="plate" key={plate.index}>
            <Parallax className="plate__ghost" distance={70} reverse={index === 1}>
              <span aria-hidden="true">{plate.index}</span>
            </Parallax>

            <ImageReveal
              className="plate__reveal"
              direction={direction}
              duration={950}
              delay={index * 110}
            >
              <div className="plate__card">
                <div className="plate__top">
                  <span>
                    {plate.index} / {plate.type}
                  </span>
                  <span>PIGMENT</span>
                </div>

                <div className="plate__art" aria-hidden="true">
                  {plate.art === "shell" && (
                    <div className="shell-art">
                      <span className="shell-art__lid">
                        <i>MIRROR</i>
                      </span>
                      <span className="shell-art__hinge" />
                      <span className="shell-art__pan">07</span>
                      <span className="shell-art__caption">REFILL / P-07</span>
                    </div>
                  )}

                  {plate.art === "formula" && (
                    <div className="formula-art">
                      {formulas.map((formula, cell) => (
                        <span className="formula-art__cell" key={formula}>
                          <i>0{cell + 1}</i>
                          <em>{formula}</em>
                        </span>
                      ))}
                    </div>
                  )}

                  {plate.art === "finish" && (
                    <div className="finish-plate-art">
                      <span className="finish-plate-art__side finish-plate-art__side--matte">
                        <i>MATTE</i>
                      </span>
                      <span className="finish-plate-art__side finish-plate-art__side--satin">
                        <i />
                        <i />
                        <i />
                        <i />
                        <em>SATIN</em>
                      </span>
                    </div>
                  )}
                </div>

                <div className="plate__meta">
                  {plate.meta.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </ImageReveal>

            <h3 className="plate__title">{plate.title}</h3>
            <p className="plate__copy">{plate.copy}</p>
          </article>
        );
      })}
    </div>
  );
}
