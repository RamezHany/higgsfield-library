"use client";

import { Reveal, TextReveal } from "@higgsfield/motion";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <nav className="hero__nav" aria-label="Primary">
          <span className="wordmark">PAW <span className="wordmark__slash">/</span> 03</span>
          <span className="hero__nav-meta">Walk · Feed · Rest</span>
          <a className="hero__nav-link" href="#line">
            The 2026 line <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <div className="hero__body">
          <div className="hero__copy">
            <p className="eyebrow">Supply for the everyday animal</p>
            <TextReveal
              as="h1"
              className="hero__title"
              text="A good walk deserves good equipment."
              split="words"
              stagger={70}
              duration={900}
            />
            <Reveal as="p" className="hero__lede" delay={420} duration={900}>
              Three collections. Forty-two sizes. One idea: the things a dog uses every day should be
              built to last, washed often, and simple to mend.
            </Reveal>
            <Reveal className="hero__actions" delay={560}>
              <a className="cta" href="#line">
                Explore the 2026 line <span aria-hidden="true">→</span>
              </a>
              <a className="textlink" href="#chapters">
                See the three chapters
              </a>
            </Reveal>
          </div>

          <Reveal className="hero__mark" variant="scale" delay={260} duration={1100}>
            <div className="paw" aria-hidden="true">
              <span className="paw__toe paw__toe--a" />
              <span className="paw__toe paw__toe--b" />
              <span className="paw__toe paw__toe--c" />
              <span className="paw__toe paw__toe--d" />
              <span className="paw__pad" />
              <span className="paw__tag">03</span>
            </div>
          </Reveal>
        </div>

        <div className="hero__foot">
          <span>Est. 2019 · Bristol, UK</span>
          <span>Scroll to walk the route ↓</span>
        </div>
      </div>
    </section>
  );
}
