"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

export function Plates() {
  return (
    <section className="drivers" id="drivers">
      <Parallax className="drivers__ghost" distance={160} axis="y">
        <span aria-hidden="true">9</span>
      </Parallax>

      <div className="drivers__head">
        <span className="eyebrow">04 / The driver</span>
        <h2>Small cone. Long hours.</h2>
        <p>
          Three views of the parts you never see: the 9 mm cone, the cup it sits
          in, and the hinge that keeps both aligned to your ear.
        </p>
      </div>

      <div className="plates">
        <figure className="plate">
          <ImageReveal className="plate__reveal" direction="left" duration={900}>
            <div className="plate__canvas">
              <div className="art">
                <span className="art__label">Plate 01 / Cone, front view</span>
                <div className="driver" aria-hidden="true">
                  <span className="driver__ring driver__ring--outer" />
                  <span className="driver__ring driver__ring--inner" />
                  <span className="driver__dome" />
                </div>
                <span className="art__caption">9 mm / matched in pairs</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>01 — Aluminium rim, no decorative cap</figcaption>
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
                <span className="art__label">Plate 02 / Cup, section</span>
                <div className="cup-section" aria-hidden="true">
                  <span className="cup-section__shell" />
                  <span className="cup-section__damper" />
                  <span className="cup-section__driver" />
                  <span className="cup-section__pad" />
                </div>
                <span className="art__caption">1.2 mm wall / sealed rear</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>02 — One seam, no internal paint</figcaption>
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
                <span className="art__label">Plate 03 / Hinge, side view</span>
                <div className="hinge" aria-hidden="true">
                  <span className="hinge__band" />
                  <span className="hinge__pivot" />
                  <span className="hinge__cup" />
                  <span className="hinge__notch" />
                </div>
                <span className="art__caption">250 g complete / 40 h battery</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>03 — Holds alignment through the long session</figcaption>
        </figure>
      </div>
    </section>
  );
}
