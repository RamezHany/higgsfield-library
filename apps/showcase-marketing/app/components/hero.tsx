"use client";

import { Reveal, TextReveal } from "@higgsfield/motion";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__top">
        <span className="mark">
          FIELDWORK<i className="mark__square" aria-hidden="true" />
        </span>
        <span className="hero__meta">Brand systems / campaigns / motion</span>
        <span className="hero__meta">Six studios — 12 markets</span>
      </div>

      <div className="hero__body">
        <Reveal variant="fade" delay={80}>
          <p className="eyebrow">Independent brand practice — est. 2014</p>
        </Reveal>

        <TextReveal
          as="h1"
          className="hero__title"
          text="BRANDS BUILT TO MOVE."
          split="words"
          stagger={90}
          duration={780}
        />

        <Reveal variant="up" delay={420}>
          <p className="hero__sub">
            We build identity systems, launch campaigns, and the motion rules
            that hold them together across twelve markets.
          </p>
        </Reveal>

        <Reveal variant="up" delay={560}>
          <a className="cta" href="#work">
            See the work <span aria-hidden="true">↓</span>
          </a>
        </Reveal>
      </div>

      <div className="hero__foot">
        <span>01 / FIELDWORK</span>
        <span>Scroll to advance</span>
      </div>
    </section>
  );
}
