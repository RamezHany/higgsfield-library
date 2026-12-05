"use client";

import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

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

      <div className="drivers__band" aria-hidden="true">
        <span>9 mm DYNAMIC</span>
        <span>MATCHED PAIRS</span>
        <span>SEALED REAR</span>
        <span>40 H BATTERY</span>
        <span>250 G COMPLETE</span>
      </div>

      <div className="plates">
        <figure className="plate">
          <ImageReveal className="plate__reveal" direction="left" duration={900}>
            <div className="plate__canvas">
              <div className="art">
                <span className="art__label">Plate 01 / Cone, front view</span>
                <svg className="art-svg" viewBox="0 0 200 200" aria-hidden="true">
                  <circle className="art-svg__rim" cx="100" cy="100" r="78" />
                  <circle className="art-svg__rim-mid" cx="100" cy="100" r="58" />
                  <circle className="art-svg__rim-inner" cx="100" cy="100" r="36" />
                  <circle className="art-svg__dome" cx="100" cy="100" r="14" />
                  <circle className="art-svg__core" cx="100" cy="100" r="5" />
                  {Array.from({ length: 12 }, (_, i) => {
                    const a = (Math.PI * 2 * i) / 12;
                    return (
                      <line
                        key={i}
                        className="art-svg__spoke"
                        x1={100 + Math.cos(a) * 18}
                        y1={100 + Math.sin(a) * 18}
                        x2={100 + Math.cos(a) * 52}
                        y2={100 + Math.sin(a) * 52}
                      />
                    );
                  })}
                </svg>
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
                <svg className="art-svg" viewBox="20 26 160 148" aria-hidden="true">
                  <path className="art-svg__shell" d="M 30 36 H 170 V 164 H 30 Z" />
                  <path className="art-svg__shell-wall" d="M 30 36 H 170 V 52 H 46 V 148 H 170 V 164 H 30 Z" />
                  <rect className="art-svg__damper" x="52" y="70" width="96" height="36" />
                  <circle className="art-svg__dome" cx="100" cy="88" r="12" />
                  <rect className="art-svg__pad-block" x="52" y="128" width="96" height="20" />
                  <text className="art-svg__anno" x="56" y="64">SHELL</text>
                  <text className="art-svg__anno" x="56" y="94">DAMPER</text>
                  <text className="art-svg__anno" x="56" y="142">PAD</text>
                </svg>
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
                <svg className="art-svg" viewBox="16 32 172 166" aria-hidden="true">
                  <path className="art-svg__band-line" d="M 24 48 H 176" fill="none" strokeWidth="10" strokeLinecap="round" />
                  <path className="art-svg__yoke-line" d="M 100 48 L 100 88 L 128 118" fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                  <circle className="art-svg__pivot" cx="128" cy="118" r="12" />
                  <circle className="art-svg__core" cx="128" cy="118" r="4" />
                  <path className="art-svg__cup-side" d="M 128 130 L 168 148 L 168 178 L 112 168 Z" />
                  <rect className="art-svg__pad-block" x="108" y="150" width="28" height="36" rx="4" />
                </svg>
                <span className="art__caption">250 g complete / 40 h battery</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>03 — Holds alignment through the long session</figcaption>
        </figure>
      </div>

      <Reveal as="div" className="drivers__note" variant="up">
        <p>
          Each driver is measured at 1 kHz before fitment. Cups that miss the
          pair tolerance by more than 1.5 dB are rejected. The hinge is machined
          as one piece with the yoke so the cup never drifts off the ear axis.
        </p>
      </Reveal>
    </section>
  );
}
