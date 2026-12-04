"use client";

import { Reveal, TextReveal } from "@higgsfield/motion";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__top">
        <span className="mark">
          FRAME <i className="mark__slash" aria-hidden="true">/</i> 02
        </span>
        <span className="hero__meta">Eyewear — collection 02</span>
        <span className="hero__meta">Cut in runs of 600</span>
      </div>

      <div className="hero__body">
        <div className="hero__copy">
          <Reveal variant="fade" delay={60}>
            <p className="eyebrow">Object 02 / Acetate eyewear</p>
          </Reveal>

          <TextReveal
            as="h1"
            className="hero__title"
            text="BUILT AROUND THE EYE."
            split="words"
            stagger={90}
            duration={820}
          />

          <Reveal variant="up" delay={420}>
            <p className="hero__sub">
              A front cut from 9 mm acetate block, ground to 42 mm lenses, and
              finished at 22 grams. Nothing is added to make it look like more.
            </p>
          </Reveal>

          <Reveal variant="up" delay={560}>
            <a className="cta" href="#angles">
              See it from three sides <span aria-hidden="true">↓</span>
            </a>
          </Reveal>
        </div>

        <div className="hero__graphic" aria-hidden="true">
          <div className="frame-face">
            <span className="frame-face__lens frame-face__lens--left" />
            <span className="frame-face__lens frame-face__lens--right" />
            <span className="frame-face__bridge" />
            <span className="frame-face__arm frame-face__arm--left" />
            <span className="frame-face__arm frame-face__arm--right" />
          </div>
          <span className="hero__graphic-label">Fig. 01 — Front elevation</span>
        </div>
      </div>

      <div className="hero__foot">
        <span>01 / FRAME</span>
        <span>Scroll to turn the frame</span>
      </div>
    </section>
  );
}
