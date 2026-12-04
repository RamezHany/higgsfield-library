"use client";

import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

const PLIES = [0, 1, 2, 3, 4, 5, 6];

export function Plates() {
  return (
    <section className="build" id="build">
      <Parallax className="build__ghost" distance={200} axis="y" reverse>
        <span aria-hidden="true">52</span>
      </Parallax>

      <div className="build__head">
        <p className="eyebrow">04 / Construction</p>
        <Reveal variant="clip">
          <h2>NOTHING DECORATIVE.</h2>
        </Reveal>
        <p className="build__intro">
          Seven sheets of maple, one piece of shape. The graphic is printed on
          the top; the strength is in the stack underneath it.
        </p>
      </div>

      <div className="plates">
        <figure className="plate">
          <ImageReveal direction="right" className="plate__reveal" duration={900}>
            <div className="plate__art">
              <div className="ply">
                <div className="ply__stack">
                  {PLIES.map((ply) => (
                    <span
                      className={`ply__sheet${ply === 3 ? " ply__sheet--core" : ""}`}
                      key={ply}
                    />
                  ))}
                </div>
                <span className="drawing__tag">07 SHEETS / 8.0 × 31.5 IN</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>
            <b>01 / Section</b>
            Seven-ply maple
          </figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal direction="up" className="plate__reveal" delay={120} duration={900}>
            <div className="plate__art">
              <div className="wheel">
                <span className="wheel__ring" />
                <span className="wheel__core" />
                <span className="drawing__tag">52 MM / 99A</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>
            <b>02 / Contact</b>
            Hard and small, on purpose
          </figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal direction="left" className="plate__reveal" delay={240} duration={900}>
            <div className="plate__art">
              <div className="concave">
                <div className="concave__deck">
                  <span className="concave__line concave__line--a" />
                  <span className="concave__line concave__line--b" />
                  <span className="concave__line concave__line--c" />
                </div>
                <span className="drawing__tag">14 MM CONCAVE</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>
            <b>03 / Plan</b>
            Medium kick, short nose
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
