"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const PRIMES = ["21", "28", "35", "50", "85"];

export function Plates() {
  return (
    <section className="plates" id="plates">
      <Parallax className="plates__ghost" distance={180} axis="y">
        <span aria-hidden="true">35</span>
      </Parallax>

      <div className="plates__head">
        <span className="eyebrow">04 / The make</span>
        <h2>Three plates from the bench.</h2>
        <p>
          The sensor stack, the prime set, and the body casting. These are the
          three decisions that decide what a frame from this camera looks like.
        </p>
      </div>

      <div className="plates__grid">
        <figure className="plate">
          <ImageReveal className="plate__reveal" direction="left" duration={900}>
            <div className="plate__canvas">
              <span className="plate__label">Plate 01 / Sensor stack</span>
              <div className="sensor" aria-hidden="true">
                <span className="sensor__cover" />
                <span className="sensor__filter" />
                <span className="sensor__array">
                  {Array.from({ length: 12 }, (_, cell) => (
                    <i key={cell} />
                  ))}
                </span>
                <span className="sensor__base" />
              </div>
              <span className="plate__caption">35 mm / 24 MP / 6000 × 4000</span>
            </div>
          </ImageReveal>
          <figcaption>01 — Cover glass, colour filter, then silicon</figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal
            className="plate__reveal"
            direction="up"
            duration={900}
            delay={120}
          >
            <div className="plate__canvas">
              <span className="plate__label">Plate 02 / Prime set</span>
              <div className="primes" aria-hidden="true">
                <span className="primes__mount" />
                <span className="primes__glass primes__glass--outer" />
                <span className="primes__glass primes__glass--inner" />
                <span className="primes__aperture" />
                <div className="primes__scale">
                  {PRIMES.map((prime) => (
                    <span key={prime}>{prime}</span>
                  ))}
                </div>
              </div>
              <span className="plate__caption">05 primes / one mount / f/1.4</span>
            </div>
          </ImageReveal>
          <figcaption>02 — Matched in pairs before fitting</figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal
            className="plate__reveal"
            direction="right"
            duration={900}
            delay={240}
          >
            <div className="plate__canvas">
              <span className="plate__label">Plate 03 / Body casting</span>
              <div className="casting" aria-hidden="true">
                <span className="casting__shell" />
                <span className="casting__top" />
                <span className="casting__bayonet" />
                <span className="casting__battery" />
                <span className="casting__grip" />
                <span className="casting__mark">620 G</span>
              </div>
              <span className="plate__caption">1.4 mm wall / battery in the grip</span>
            </div>
          </ImageReveal>
          <figcaption>03 — One casting, no internal brace</figcaption>
        </figure>
      </div>
    </section>
  );
}
