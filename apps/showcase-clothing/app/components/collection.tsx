"use client";

import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

const pieces = [
  {
    no: "01",
    name: "Work jacket",
    cloth: "12.5 oz dry canvas / Portugal",
    cut: "Boxy body, dropped shoulder",
    shape: "jacket",
  },
  {
    no: "02",
    name: "Field trouser",
    cloth: "9 oz twill / Japan",
    cut: "Straight leg, high rise",
    shape: "trouser",
  },
  {
    no: "03",
    name: "Utility shirt",
    cloth: "6.5 oz poplin / Lancashire",
    cut: "Two pockets, one pleat",
    shape: "shirt",
  },
];

export function Collection() {
  return (
    <section className="collection" id="collection">
      <div className="collection__head">
        <Reveal as="h2" className="collection__title" variant="left">
          Three pieces.
          <br />
          One cloth story.
        </Reveal>
        <Reveal as="p" className="collection__intro" variant="up" delay={140}>
          Cut 04 is built for repair. Seams stay accessible, labels come off without
          tearing, and spare buttons ship with every piece.
        </Reveal>
      </div>

      <div className="collection__field">
        <Parallax distance={170} className="collection__ghost">
          <span aria-hidden="true">SEAM</span>
        </Parallax>
        <div className="collection__grid">
          {pieces.map((piece, index) => (
            <article className="plate" key={piece.no}>
              <ImageReveal
                direction="up"
                duration={950}
                delay={index * 130}
                className="plate__image"
              >
                <div className="plate__canvas">
                  <span className={`garment garment--${piece.shape}`} aria-hidden="true" />
                  <span className="plate__corner" aria-hidden="true" />
                  <span className="plate__size">No. {piece.no}</span>
                </div>
              </ImageReveal>
              <div className="plate__body">
                <h3 className="plate__name">{piece.name}</h3>
                <p className="plate__cloth">{piece.cloth}</p>
                <p className="plate__cut">{piece.cut}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
