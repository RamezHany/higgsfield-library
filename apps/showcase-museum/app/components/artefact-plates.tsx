"use client";

import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

export function ArtefactPlates() {
  return (
    <section className="plates" id="plates" aria-label="Catalogue plates">
      <div className="plates__head">
        <Parallax distance={130} className="plates__ghost" style={{ position: "absolute" }}>
          <span aria-hidden="true">220</span>
        </Parallax>
        <div>
          <span className="label">02 / Catalogue plates</span>
          <Reveal as="h2" className="section-title">
            Three objects, drawn in type.
          </Reveal>
        </div>
        <Reveal as="p" className="plates__intro" variant="up" delay={120}>
          A plate is a way of looking twice. Each one reduces an object to a
          number, a word and a handful of rules — enough to recognise it, not
          enough to finish it.
        </Reveal>
      </div>

      <div className="plates__grid">
        <figure className="plate">
          <ImageReveal
            className="plate__window"
            direction="up"
            mode="scroll"
            start="enter"
            end="center"
          >
            <div className="plate__art plate__art--form" aria-hidden="true">
              <span className="plate__glyph">04</span>
              <span className="plate__rule plate__rule--top" />
              <span className="plate__rule plate__rule--mid" />
              <span className="plate__stack">STACK</span>
              <span className="plate__micro">PLYWOOD / 1956</span>
              <span className="plate__measure" />
            </div>
          </ImageReveal>
          <figcaption className="plate__caption">
            <span>Plate I / Form</span>
            <span>Chair no. 04 · accession 1956.04</span>
          </figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal
            className="plate__window"
            direction="right"
            mode="scroll"
            start="enter"
            end="center"
          >
            <div className="plate__art plate__art--sign" aria-hidden="true">
              <span className="plate__glyph plate__glyph--serif">Aa</span>
              <span className="plate__rule plate__rule--top" />
              <span className="plate__rule plate__rule--mid" />
              <span className="plate__columns">
                <i />
                <i />
                <i />
              </span>
              <span className="plate__micro">SCREENPRINT / 1968</span>
            </div>
          </ImageReveal>
          <figcaption className="plate__caption">
            <span>Plate II / Sign</span>
            <span>Alphabet poster · accession 1968.09</span>
          </figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal
            className="plate__window"
            direction="up"
            mode="scroll"
            start="enter"
            end="center"
          >
            <div className="plate__art plate__art--system" aria-hidden="true">
              <span className="plate__glyph">12</span>
              <span className="plate__rule plate__rule--top" />
              <span className="plate__modules">
                {Array.from({ length: 12 }, (_, cell) => (
                  <i key={cell} className={cell === 4 ? "is-accent" : undefined} />
                ))}
              </span>
              <span className="plate__micro">PACKAGING KIT / 1974</span>
            </div>
          </ImageReveal>
          <figcaption className="plate__caption">
            <span>Plate III / System</span>
            <span>Modular kit · accession 1974.12</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
