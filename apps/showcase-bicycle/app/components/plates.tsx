"use client";

import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";
import { tubePolygon } from "./bike-art";

function JointPlate() {
  return (
    <div className="plate-art plate-art--joint" aria-hidden="true">
      <span className="plate-art__tube" style={{ clipPath: tubePolygon(12, 86, 52, 30, 4) }} />
      <span className="plate-art__tube" style={{ clipPath: tubePolygon(52, 30, 90, 62, 4) }} />
      <span className="plate-art__weld" />
      <span className="plate-art__caption">TIG weld · 6061-T6</span>
    </div>
  );
}

function CockpitPlate() {
  return (
    <div className="plate-art plate-art--cockpit" aria-hidden="true">
      <span className="plate-art__tube" style={{ clipPath: tubePolygon(34, 72, 64, 40, 3) }} />
      <span className="plate-art__tube" style={{ clipPath: tubePolygon(18, 32, 74, 32, 3.4) }} />
      <span className="plate-art__tube" style={{ clipPath: tubePolygon(18, 32, 26, 78, 3) }} />
      <span className="plate-art__tube" style={{ clipPath: tubePolygon(74, 32, 68, 78, 3) }} />
      <span className="plate-art__tape" />
      <span className="plate-art__caption">31.8 mm bar · 90 mm stem</span>
    </div>
  );
}

function TrailPlate() {
  return (
    <div className="plate-art plate-art--trail" aria-hidden="true">
      {[20, 38, 56, 74, 92].map((top) => (
        <span className="plate-art__contour" key={top} style={{ top: `${top}%` }} />
      ))}
      <span className="plate-art__path" />
      <span className="plate-art__caption">32 mm tyres · 11 kg complete</span>
    </div>
  );
}

export function Plates() {
  return (
    <section className="story" id="story">
      <Parallax distance={200} className="story__ghost">
        <span aria-hidden="true">SPOKE</span>
      </Parallax>

      <div className="story__head">
        <p className="eyebrow">04 / 05 — The machine, in three plates</p>
        <Reveal variant="clip">
          <h2>
            NOTHING
            <br />
            ADDED.
          </h2>
        </Reveal>
        <p className="story__intro">
          Three details tell the whole story: a joint that will outlast the
          frame, a cockpit that puts your hands where the steering happens, and
          a tyre that keeps the road legible at speed.
        </p>
      </div>

      <div className="plates">
        <figure className="plate">
          <ImageReveal direction="up" duration={1000} className="plate__reveal">
            <div className="plate__canvas">
              <JointPlate />
            </div>
          </ImageReveal>
          <figcaption>
            <span>Plate 01 — Joint</span>
            <span>6061-T6 · hand finished</span>
          </figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal direction="right" duration={1000} delay={120} className="plate__reveal">
            <div className="plate__canvas">
              <CockpitPlate />
            </div>
          </ImageReveal>
          <figcaption>
            <span>Plate 02 — Cockpit</span>
            <span>31.8 mm · 90 mm stem</span>
          </figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal direction="up" duration={1000} delay={240} className="plate__reveal">
            <div className="plate__canvas">
              <TrailPlate />
            </div>
          </ImageReveal>
          <figcaption>
            <span>Plate 03 — Trail</span>
            <span>700c · 32 mm tyres</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
