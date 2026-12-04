"use client";

import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

const GRAIN_LINES = ["14%", "28%", "43%", "58%", "72%", "86%"];

export function Plates() {
  return (
    <section className="craft" id="joint">
      <Parallax className="craft__ghost" distance={220} axis="y" reverse>
        <span aria-hidden="true">03</span>
      </Parallax>

      <div className="craft__head">
        <p className="eyebrow">03 / Joinery</p>
        <Reveal variant="clip">
          <h2>THE JOINT DOES THE WORK.</h2>
        </Reveal>
        <p className="craft__intro">
          A through tenon is cut to 12 mm with an 8° shoulder, fitted dry, then
          locked with a walnut pin. The joint carries the load; the glue only
          holds the fit.
        </p>
      </div>

      <Parallax className="craft__dim craft__dim--h" distance={120} axis="x">
        <span>
          <i>420 MM</i>
        </span>
      </Parallax>
      <Parallax className="craft__dim craft__dim--v" distance={90} axis="y" reverse>
        <span>
          <i>780 MM</i>
        </span>
      </Parallax>

      <div className="plates">
        <figure className="plate">
          <ImageReveal direction="up" className="plate__reveal" duration={900}>
            <div className="plate__art">
              <div className="tenon">
                <div className="tenon__block">
                  <span className="tenon__slot" />
                  <span className="tenon__grain tenon__grain--a" />
                  <span className="tenon__grain tenon__grain--b" />
                </div>
                <div className="tenon__tongue">
                  <span className="tenon__pin" />
                </div>
                <span className="tenon__measure">12 MM</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>
            <b>01 / Section</b>
            Through mortise and tenon
          </figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal direction="up" className="plate__reveal" delay={120} duration={900}>
            <div className="plate__art">
              <div className="grain">
                <div className="grain__board">
                  {GRAIN_LINES.map((top) => (
                    <span className="grain__line" style={{ top }} key={top} />
                  ))}
                </div>
                <span className="grain__label">LONGITUDINAL / FAS</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>
            <b>02 / Material</b>
            Solid ash, one board lot
          </figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal direction="up" className="plate__reveal" delay={240} duration={900}>
            <div className="plate__art">
              <div className="wedge">
                <div className="wedge__body">
                  <span className="wedge__kerf" />
                  <span className="wedge__peg" />
                </div>
                <span className="wedge__label">WALNUT PIN / 6 MM</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>
            <b>03 / Lock</b>
            Drawbored and pinned
          </figcaption>
        </figure>
      </div>

      <p className="craft__note">Collection 03 — six-week lead time — made to order</p>
    </section>
  );
}
