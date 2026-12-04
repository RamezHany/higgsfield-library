"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const plates = [
  {
    index: "01",
    type: "PLATE / A",
    title: "The crop.",
    copy:
      "A blunt fringe and a clean edge at the jaw. Cut dry so the line holds when the hair moves. Six weeks later it grows out as a shape, not a mistake.",
    meta: ["45 MIN", "DRY CUT", "6 WEEK SHAPE"],
    art: "crop",
  },
  {
    index: "02",
    type: "PLATE / B",
    title: "The shag.",
    copy:
      "Weight removed through the crown, length left around the face. It asks for nothing in the morning except a hand through it and a little salt spray.",
    meta: ["45 MIN", "INTERNAL LAYERS", "LOW MAINTENANCE"],
    art: "shag",
  },
  {
    index: "03",
    type: "PLATE / C",
    title: "The long line.",
    copy:
      "One length, ends left heavy, no staircase around the shoulders. The test is whether it moves as one piece when you turn your head.",
    meta: ["75 MIN", "RESET CUT", "ONE LENGTH"],
    art: "long",
  },
] as const;

/** Three CSS-only style plates uncovered with a clip reveal. */
export function StylePlates() {
  return (
    <div className="plates">
      {plates.map((plate, index) => {
        const direction: "up" | "left" = index === 2 ? "left" : "up";

        return (
          <article className="plate" key={plate.index}>
            <Parallax className="plate__ghost" distance={80} reverse={index === 1}>
              <span aria-hidden="true">{plate.index}</span>
            </Parallax>

            <ImageReveal
              className="plate__reveal"
              direction={direction}
              duration={1000}
              delay={index * 110}
            >
              <div className="plate__card">
                <div className="plate__top">
                  <span>
                    {plate.index} / {plate.type}
                  </span>
                  <span>CUT / 11</span>
                </div>

                <div className="plate__art" aria-hidden="true">
                  <div className={`silhouette silhouette--${plate.art}`}>
                    <span className="silhouette__crown" />
                    <span className="silhouette__face" />
                    <span className="silhouette__neck" />
                    {plate.art === "crop" && (
                      <>
                        <span className="crop-art__fringe" />
                        <span className="crop-art__edge" />
                      </>
                    )}
                    {plate.art === "shag" && (
                      <>
                        <span className="shag-art__tier shag-art__tier--a" />
                        <span className="shag-art__tier shag-art__tier--b" />
                        <span className="shag-art__tier shag-art__tier--c" />
                      </>
                    )}
                    {plate.art === "long" && (
                      <>
                        <span className="long-art__fall long-art__fall--left" />
                        <span className="long-art__fall long-art__fall--right" />
                        <span className="long-art__hem" />
                      </>
                    )}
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
