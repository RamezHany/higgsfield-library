"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const expressions = [
  {
    code: "01",
    name: "Cask Eight",
    style: "SINGLE CASK",
    tag: "8-YEAR CASK",
    strength: "46% ABV",
    extra: "FIRST FILL",
    line: "Filled in 2017, drawn in 2025. Eight years of oak and nothing taken out of it.",
  },
  {
    code: "02",
    name: "High Cut",
    style: "HEART OF THE RUN",
    tag: "46% ABV",
    strength: "120L STILL",
    extra: "NO DILUTION",
    line: "The middle of the second run, kept at strength. Warm, dry, and short on the finish.",
  },
  {
    code: "03",
    name: "Still 120",
    style: "SMALL BATCH",
    tag: "120L STILL",
    strength: "03 EXPRESSIONS",
    extra: "CUT BY NOSE",
    line: "Two charges a week, cut by hand. Only three expressions from this room each year.",
  },
];

/** Three CSS-drawn bottles, each uncovered behind a moving clip edge. */
export function BottlePlates() {
  return (
    <div className="bottles">
      {expressions.map((expression, index) => (
        <article className="bottle" key={expression.code}>
          <Parallax className="bottle__drift" distance={64} reverse={index % 2 === 1}>
            <span aria-hidden="true">{expression.code}</span>
          </Parallax>

          <ImageReveal
            className="bottle__reveal"
            direction={index === 1 ? "left" : "up"}
            duration={950}
            delay={index * 90}
          >
            <div className="bottle-label">
              <div className="bottle-label__top">
                <span>
                  {expression.code} / 03
                </span>
                <span>DISTIL / 03</span>
              </div>

              <div className="bottle-label__art" aria-hidden="true">
                <div className="bottle-art">
                  <span className="bottle-art__neck" />
                  <span className="bottle-art__shoulder" />
                  <span className="bottle-art__body">
                    <span className="bottle-art__plate">
                      <strong>{expression.code}</strong>
                      <em>DISTIL / 03</em>
                      <i>{expression.tag}</i>
                    </span>
                  </span>
                </div>
              </div>

              <div className="bottle-label__meta">
                <span>{expression.strength}</span>
                <span>{expression.extra}</span>
                <span>700 ML</span>
              </div>
            </div>
          </ImageReveal>

          <h3 className="bottle__title">{expression.name}</h3>
          <p className="bottle__style">{expression.style}</p>
          <p className="bottle__copy">{expression.line}</p>
        </article>
      ))}
    </div>
  );
}
