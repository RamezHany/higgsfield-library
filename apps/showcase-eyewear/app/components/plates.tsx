"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

export function Plates() {
  return (
    <section className="temples" id="temples">
      <Parallax className="temples__ghost" distance={150} axis="y">
        <span aria-hidden="true">02</span>
      </Parallax>

      <div className="temples__head">
        <span className="eyebrow">05 / The temples</span>
        <h2>The part that does the work.</h2>
        <p>
          Three views of one temple: where it folds, what holds its shape, and
          where it meets the ear. The front gets the attention; the temple gets
          the hours.
        </p>
      </div>

      <div className="plates">
        <figure className="plate">
          <ImageReveal className="plate__reveal" direction="left" duration={900}>
            <div className="plate__canvas">
              <div className="art">
                <span className="art__label">Plate 01 / Outer face</span>
                <div className="temple" aria-hidden="true">
                  <span className="temple__hinge" />
                  <span className="temple__bar" />
                  <span className="temple__tip" />
                </div>
                <span className="art__caption">9 mm acetate / brass pin</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>01 — Hinge set into the front</figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal
            className="plate__reveal"
            direction="up"
            duration={900}
            delay={120}
          >
            <div className="plate__canvas">
              <div className="art">
                <span className="art__label">Plate 02 / Inside face</span>
                <div className="temple temple--inside" aria-hidden="true">
                  <span className="temple__bar" />
                  <span className="temple__wire" />
                  <span className="temple__pin" />
                </div>
                <span className="art__caption">Steel core / two adjustment points</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>02 — Core holds the 145 mm length</figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal
            className="plate__reveal"
            direction="right"
            duration={900}
            delay={240}
          >
            <div className="plate__canvas">
              <div className="art">
                <span className="art__label">Plate 03 / Tip</span>
                <div className="temple temple--tip" aria-hidden="true">
                  <span className="temple__bar" />
                  <span className="temple__tip" />
                  <span className="temple__notch" />
                </div>
                <span className="art__caption">Flat end / 22 g complete</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>03 — Finished against the ear</figcaption>
        </figure>
      </div>
    </section>
  );
}
