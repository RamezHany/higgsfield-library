"use client";

import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

function PackPlate() {
  return (
    <div className="gear gear--pack" aria-hidden="true">
      <span className="gear__pack-body" />
      <span className="gear__pack-lid" />
      <span className="gear__strap gear__strap--left" />
      <span className="gear__strap gear__strap--right" />
      <span className="gear__buckle" />
      <span className="gear__label">40 L</span>
    </div>
  );
}

function ShelterPlate() {
  return (
    <div className="gear gear--shelter" aria-hidden="true">
      <span className="gear__fly" />
      <span className="gear__door" />
      <span className="gear__guy" />
      <span className="gear__label">2-PERSON</span>
    </div>
  );
}

function RepairPlate() {
  return (
    <div className="gear gear--repair" aria-hidden="true">
      <span className="gear__roll" />
      <span className="gear__roll-band" />
      <span className="gear__needle" />
      <span className="gear__patch" />
      <span className="gear__label">REPAIR ROLL</span>
    </div>
  );
}

export function Plates() {
  return (
    <section className="story" id="story">
      <Parallax distance={180} className="story__ghost">
        <span aria-hidden="true">FIELD</span>
      </Parallax>

      <div className="story__head">
        <p className="eyebrow">03 / 05 — Three plates from the kit</p>
        <Reveal variant="clip">
          <h2>
            MADE TO
            <br />
            BE KEPT.
          </h2>
        </Reveal>
        <p className="story__intro">
          A pack that carries its weight high, a shelter you can pitch alone,
          and a repair roll that turns a torn panel into a ten-minute job. Twelve
          pieces, each with a reason to be in the bag.
        </p>
      </div>

      <div className="plates">
        <figure className="plate">
          <ImageReveal direction="up" duration={1000} className="plate__reveal">
            <div className="plate__canvas">
              <PackPlate />
            </div>
          </ImageReveal>
          <figcaption>
            <span>Plate 01 — Pack</span>
            <span>40 L · 1,280 g</span>
          </figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal direction="right" duration={1000} delay={120} className="plate__reveal">
            <div className="plate__canvas">
              <ShelterPlate />
            </div>
          </ImageReveal>
          <figcaption>
            <span>Plate 02 — Shelter</span>
            <span>Two-person · 1,420 g</span>
          </figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal direction="down" duration={1000} delay={240} className="plate__reveal">
            <div className="plate__canvas">
              <RepairPlate />
            </div>
          </ImageReveal>
          <figcaption>
            <span>Plate 03 — Repair roll</span>
            <span>Patches · cord · spare buckle</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
