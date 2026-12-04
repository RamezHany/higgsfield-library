"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const plates = [
  {
    index: "02",
    label: "THE POURER",
    title: "A lip that cuts clean.",
    copy:
      "Thrown in one piece with a narrow neck and a pulled spout. The ash glaze stops short of the foot, so the clay stays visible where the hand held it.",
    meta: ["FORM 02", "ASH GLAZE", "Ø 110 MM"],
    art: "pourer",
  },
  {
    index: "05",
    label: "THE BOWL",
    title: "Weight in the base.",
    copy:
      "A wide bowl with a deliberately heavy base. The wall thins as it rises, then turns at the rim; iron in the slip darkens wherever the glaze pools.",
    meta: ["FORM 05", "IRON SLIP", "Ø 180 MM"],
    art: "bowl",
  },
  {
    index: "09",
    label: "THE CUP",
    title: "The last form, kept.",
    copy:
      "The ninth form is the one we keep coming back to. Straight wall, thin lip, a foot you can feel. Made in batches of about forty and numbered underneath.",
    meta: ["FORM 09", "SLIP GLAZE", "Ø 90 MM"],
    art: "cup",
  },
];

/** Three CSS-only vessel plates, uncovered as they enter the viewport. */
export function VesselPlates() {
  return (
    <div className="plates">
      {plates.map((plate, index) => {
        const direction: "up" | "right" = index === 1 ? "right" : "up";

        return (
          <article className="plate" key={plate.index}>
            <Parallax className="plate__drift" distance={90} reverse={index % 2 === 1}>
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
                  <span>CLAY / 09</span>
                </div>

                <div className="plate__art" aria-hidden="true">
                  <div className={`form form--${plate.art}`}>
                    <span className="form__rim" />
                    <span className="form__foot" />
                  </div>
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
