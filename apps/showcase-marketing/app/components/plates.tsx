"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

export function Plates() {
  return (
    <section className="work" id="work">
      <Parallax className="work__ghost" distance={180} axis="y">
        <span aria-hidden="true">FIELDWORK</span>
      </Parallax>

      <div className="work__head">
        <span className="eyebrow">03 / The output</span>
        <h2>Systems you can hand off.</h2>
        <p>
          Every engagement ends in assets a team can use the next morning:
          rules, files, and timings — not a slide that needs interpreting.
        </p>
      </div>

      <div className="plates">
        <figure className="plate">
          <ImageReveal className="plate__reveal" direction="up" duration={900}>
            <div className="plate__canvas">
              <div className="art art--grid">
                <span className="art__label">Type specimen / Grotesk</span>
                <span className="art__glyph">Aa</span>
                <div className="art__cols" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </ImageReveal>
          <figcaption>01 — Identity grid / 8 columns, 4 weights</figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal className="plate__reveal" direction="up" duration={900} delay={120}>
            <div className="plate__canvas">
              <div className="art art--poster">
                <span className="art__label">Campaign / Sable Sports</span>
                <span className="poster__word">MOVE</span>
                <span className="poster__rule" aria-hidden="true" />
                <span className="poster__foot">Film / print / social — 240 cuts</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>02 — Launch platform / one line, many formats</figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal className="plate__reveal" direction="up" duration={900} delay={240}>
            <div className="plate__canvas">
              <div className="art art--motion">
                <span className="art__label">Motion kit / Northline Bank</span>
                <div className="frames" aria-hidden="true">
                  <div className="frame">
                    <span className="frame__block frame__block--a" />
                    <span>00:00</span>
                  </div>
                  <div className="frame">
                    <span className="frame__block frame__block--b" />
                    <span>00:12</span>
                  </div>
                  <div className="frame">
                    <span className="frame__block frame__block--c" />
                    <span>00:24</span>
                  </div>
                </div>
                <span className="art__caption">18 transitions / one timing scale</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>03 — Transition library / shipped as code</figcaption>
        </figure>
      </div>
    </section>
  );
}
