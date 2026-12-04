"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

export function Plates() {
  return (
    <section className="object" id="object">
      <Parallax className="object__ghost" distance={150} axis="y">
        <span aria-hidden="true">01</span>
      </Parallax>

      <div className="object__head">
        <span className="eyebrow">03 / The object</span>
        <h2>Drawn, then ground.</h2>
        <p>
          Three views of one pen: the side, the nib, and the path ink takes from
          the converter to the page.
        </p>
      </div>

      <div className="plates">
        <figure className="plate">
          <ImageReveal className="plate__reveal" direction="left" duration={900}>
            <div className="plate__canvas">
              <div className="art art--side">
                <span className="art__label">Plate 01 / Side elevation</span>
                <div className="pen" aria-hidden="true">
                  <span className="pen__nib" />
                  <span className="pen__grip" />
                  <span className="pen__barrel" />
                  <span className="pen__band" />
                  <span className="pen__cap" />
                  <span className="pen__clip" />
                </div>
                <span className="art__caption">138 mm capped / 149 mm posted</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>01 — Cast acrylic body, brass threads</figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal
            className="plate__reveal"
            direction="up"
            duration={900}
            delay={120}
          >
            <div className="plate__canvas">
              <div className="art art--nib">
                <span className="art__label">Plate 02 / Nib, top view</span>
                <div className="nib-figure" aria-hidden="true">
                  <span className="nib-figure__slit" />
                  <span className="nib-figure__hole" />
                  <span className="nib-figure__tip" />
                </div>
                <span className="art__caption">14k / fine / iridium point</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>02 — Twenty-one millimetres of writing face</figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal
            className="plate__reveal"
            direction="right"
            duration={900}
            delay={240}
          >
            <div className="plate__canvas">
              <div className="art art--flow">
                <span className="art__label">Plate 03 / Ink path</span>
                <div className="flow" aria-hidden="true">
                  <div className="flow__row">
                    <span>Reservoir</span>
                    <span className="flow__line flow__line--a">
                      <i />
                    </span>
                  </div>
                  <div className="flow__row">
                    <span>Feed</span>
                    <span className="flow__line flow__line--b">
                      <i />
                    </span>
                  </div>
                  <div className="flow__row">
                    <span>Tip</span>
                    <span className="flow__line flow__line--c">
                      <i />
                    </span>
                  </div>
                </div>
                <span className="art__caption">0.25 mm channel / 1.1 ml capacity</span>
              </div>
            </div>
          </ImageReveal>
          <figcaption>03 — Ebonite feed, tuned by hand</figcaption>
        </figure>
      </div>
    </section>
  );
}
