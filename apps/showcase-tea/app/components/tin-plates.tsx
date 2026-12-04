"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const tins = [
  {
    number: "01",
    estate: "CAIRN HILL",
    origin: "DARJEELING / 2,040 M",
    tasting: "Muscatel, green almond, a dry finish.",
    meta: "FIRST FLUSH / PICKED 14 APRIL",
    note: "Fifty grams of loose leaf. Picked on the third week of April and packed six days later.",
  },
  {
    number: "02",
    estate: "SHIRAKAWA",
    origin: "UJI, KYOTO / 120 M",
    tasting: "Savoury, sweet, long. Shaded for twenty-one days.",
    meta: "CEREMONIAL / SHADE-GROWN",
    note: "Thirty grams, sealed in a tin that blocks the light. Enough for fifteen bowls.",
  },
  {
    number: "03",
    estate: "KANDURATA",
    origin: "UVA, SRI LANKA / 1,650 M",
    tasting: "Citrus peel, black pepper, brisk and clean.",
    meta: "SECOND FLUSH / HAND-ROLLED",
    note: "A black tea we drink without milk. The leaf opens to a copper colour at three minutes.",
  },
];

/** Three tin labels built from type and rules, uncovered with a moving clip edge. */
export function TinPlates() {
  return (
    <div className="tins__wrap">
      <Parallax className="tins__ghost" distance={130} reverse>
        <span aria-hidden="true">12</span>
      </Parallax>

      <div className="tins__grid">
        {tins.map((tin, index) => (
          <article className="tin-plate" key={tin.number}>
            <ImageReveal
              className="tin-plate__reveal"
              direction={index === 1 ? "right" : "up"}
              duration={950}
              delay={index * 110}
            >
              <div className="tin">
                <div className="tin__lid">
                  <span>STEEP / 12</span>
                  <span>{tin.number}</span>
                </div>
                <div className="tin__face">
                  <span className="tin__estate">{tin.estate}</span>
                  <span className="tin__origin">{tin.origin}</span>
                  <span className="tin__rule" aria-hidden="true" />
                  <span className="tin__tasting">{tin.tasting}</span>
                  <span className="tin__meta">{tin.meta}</span>
                </div>
              </div>
            </ImageReveal>

            <div className="tin-plate__caption">
              <span>{tin.number} / {tin.estate}</span>
              <p>{tin.note}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
