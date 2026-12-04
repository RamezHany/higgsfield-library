"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const plates = [
  {
    index: "01",
    label: "THE VESSEL",
    title: "A jar you keep.",
    copy:
      "Matte ivory glass, 85 millimetres across, with a straight wall that shows the wax level at a glance. When the jar is empty, wash it and keep it on the shelf.",
    meta: ["220 G", "IVORY GLASS", "Ø 85 MM"],
    art: "vessel",
  },
  {
    index: "02",
    label: "THE BLEND",
    title: "Soy, and nothing else.",
    copy:
      "The wax is a soy blend with no paraffin and no dye. Oil goes in at eight percent while the wax is at 62°C, then the batch is covered and left alone for ten days.",
    meta: ["SOY BLEND", "8% OIL", "CURE 10 DAYS"],
    art: "blend",
  },
  {
    index: "03",
    label: "THE NUMBER",
    title: "Stamped, not printed.",
    copy:
      "One hundred and twenty jars make a pour. Each one is marked with its batch number while the wax is soft, so the number belongs to the wax, not to a label.",
    meta: ["BATCH 06", "120 JARS", "HAND MARKED"],
    art: "batch",
  },
];

/** Three CSS-only plates, uncovered as they enter the viewport. */
export function PourPlates() {
  return (
    <div className="plates">
      {plates.map((plate, index) => {
        const direction: "up" | "right" = index === 1 ? "right" : "up";

        return (
          <article className="plate" key={plate.index}>
            <Parallax className="plate__drift" distance={80} reverse={index % 2 === 1}>
              <span aria-hidden="true">{plate.index}</span>
            </Parallax>

            <ImageReveal
              className="plate__reveal"
              direction={direction}
              duration={900}
              delay={index * 90}
            >
              <div className={`plate__card plate__card--${plate.art}`}>
                <div className="plate__top">
                  <span>
                    {plate.index} / {plate.label}
                  </span>
                  <span>WICK / 06</span>
                </div>

                <div className="plate__art" aria-hidden="true">
                  {plate.art === "vessel" && (
                    <div className="art-jar">
                      <span className="art-jar__wax" />
                      <span className="art-jar__wick" />
                      <span className="art-jar__flame" />
                    </div>
                  )}

                  {plate.art === "blend" && (
                    <div className="art-blend">
                      <span className="art-blend__word">
                        SOY
                        <br />
                        BLEND
                      </span>
                      <i />
                      <i />
                      <i />
                      <span className="art-blend__dose">8% / OIL</span>
                    </div>
                  )}

                  {plate.art === "batch" && (
                    <div className="art-batch">
                      <strong>06</strong>
                      <span>120 JARS / POUR</span>
                      <i />
                      <i />
                      <i />
                      <i />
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
