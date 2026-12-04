"use client";

import { Reveal, TextReveal } from "@higgsfield/motion";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bar">
        <span className="brand">
          JOIN<i className="brand__slash" aria-hidden="true">/</i>03
        </span>
        <span className="hero__meta">Furniture maker — Bristol, UK</span>
        <span className="hero__meta">Workshop est. 2014</span>
      </div>

      <div className="hero__body">
        <Reveal variant="fade" delay={60}>
          <p className="eyebrow">Collection 03 — solid ash</p>
        </Reveal>

        <TextReveal
          as="h1"
          className="hero__title"
          text="EVERY JOINT HAS A JOB."
          split="words"
          stagger={90}
          duration={780}
        />

        <Reveal variant="up" delay={520}>
          <p className="hero__sub">
            A chair cut from solid ash and held together with through
            mortise-and-tenon joints. No veneers, no visible fixings. Six weeks
            from order to delivery.
          </p>
        </Reveal>

        <Reveal variant="up" delay={660}>
          <a className="cta" href="#joint">
            See how it is joined <span aria-hidden="true">↓</span>
          </a>
        </Reveal>
      </div>

      <div className="hero__stage" aria-hidden="true">
        <span className="hero__ghost">03</span>
        <div className="hero-chair">
          <span className="hero-chair__back" />
          <span className="hero-chair__seat" />
          <span className="hero-chair__leg hero-chair__leg--front" />
          <span className="hero-chair__leg hero-chair__leg--rear" />
          <span className="hero-chair__stretcher" />
          <span className="hero-chair__pin" />
        </div>
        <span className="hero__dim">780 MM</span>
      </div>

      <div className="hero__foot">
        <span>01 / JOIN</span>
        <span>Scroll to advance</span>
        <span>03 — Made to order</span>
      </div>
    </section>
  );
}
