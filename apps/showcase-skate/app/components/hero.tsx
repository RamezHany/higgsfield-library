"use client";

import { Reveal, TextReveal } from "@higgsfield/motion";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bar">
        <span className="brand">CURB<i className="brand__dot" aria-hidden="true" /></span>
        <span className="hero__meta">Skateboards — Bristol, UK</span>
        <span className="hero__meta">Team of six / est. 2016</span>
      </div>

      <div className="hero__body">
        <Reveal variant="fade" delay={60}>
          <p className="eyebrow">Weekend series — deck 08</p>
        </Reveal>

        <TextReveal
          as="h1"
          className="hero__title"
          text="THE STREET IS THE COURSE."
          split="words"
          stagger={85}
          duration={760}
        />

        <Reveal variant="up" delay={520}>
          <p className="hero__sub">
            Seven-ply maple, 52 mm wheels, and a shape drawn around a ledge.
            Four runs a year, ridden by six people who spend their weekends
            outside.
          </p>
        </Reveal>

        <Reveal variant="up" delay={660}>
          <a className="cta" href="#flip">
            Watch the flip <span aria-hidden="true">↓</span>
          </a>
        </Reveal>
      </div>

      <div className="hero__graphic" aria-hidden="true">
        <span className="hero__ghost">CURB</span>
        <div className="hero__board">
          <span className="hero__board-face">
            <i className="hero__stripe" />
            <i className="hero__stripe hero__stripe--b" />
            <b>C</b>
          </span>
        </div>
        <span className="hero__dim">52 MM / 99A</span>
      </div>

      <div className="hero__foot">
        <span>01 / CURB</span>
        <span>Scroll to rotate</span>
        <span>08.0 × 31.5 IN</span>
      </div>
    </section>
  );
}
