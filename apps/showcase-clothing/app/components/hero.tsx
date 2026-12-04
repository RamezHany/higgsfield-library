"use client";

import Link from "next/link";
import { Reveal, TextReveal } from "@higgsfield/motion";

export function Hero() {
  return (
    <>
      <header className="bar">
        <span className="bar__mark">
          FORM <i>&amp;</i> SEAM
        </span>
        <span className="bar__meta">Run 05 / AW26 / Bristol</span>
        <span className="bar__meta bar__meta--right">Cut to order</span>
      </header>

      <section className="hero">
        <div className="hero__main">
          <div className="hero__copy">
            <p className="eyebrow">Pattern cutting / small runs / traceable cloth</p>
            <h1 className="hero__title">
              <TextReveal as="span" text="PATTERN FIRST." stagger={55} duration={760} />
              <TextReveal as="span" text="NOTHING WASTED." stagger={55} duration={760} />
            </h1>
            <Reveal as="p" className="hero__sub" variant="up" delay={420}>
              We cut, sew and finish each garment in runs of 24 to 60 pieces. Every
              cloth is traceable to the mill that wove it.
            </Reveal>
          </div>
          <div className="hero__plate" aria-hidden="true">
            <span className="hero__plate-label">01 / 05</span>
          </div>
        </div>

        <div className="hero__foot">
          <Link className="cta" href="#process">
            See the process
          </Link>
          <span className="hero__foot-note">
            Patterns graded in-house / Labels numbered by hand
          </span>
        </div>
      </section>
    </>
  );
}
