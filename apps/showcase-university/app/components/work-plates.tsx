"use client";

import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

export function WorkPlates() {
  return (
    <section className="work" id="work" aria-label="Work from the terms">
      <div className="work__head">
        <Parallax distance={110} className="work__ghost" style={{ position: "absolute" }}>
          <span aria-hidden="true">2026</span>
        </Parallax>
        <div>
          <span className="label">03 / Work</span>
          <Reveal as="h2" className="section-title">
            A year, in three documents.
          </Reveal>
        </div>
        <Reveal as="p" className="work__intro" variant="up" delay={120}>
          A grid sheet, a live brief and a thesis cover. Each is a record of a
          decision made in public — the same work the mentors argued about.
        </Reveal>
      </div>

      <div className="work__grid">
        <figure className="sheet">
          <ImageReveal
            className="sheet__window"
            direction="up"
            mode="scroll"
            start="enter"
            end="center"
          >
            <div className="sheet__art sheet__art--grid" aria-hidden="true">
              <span className="sheet__tag">FOUNDATIONS / G—04</span>
              <span className="sheet__specimen">Aa</span>
              <span className="sheet__rule sheet__rule--top" />
              <span className="sheet__rule sheet__rule--bottom" />
              <span className="sheet__columns">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="sheet__footer">TYPE / GRID / MATTER</span>
            </div>
          </ImageReveal>
          <figcaption className="sheet__caption">
            <span>Sheet 01</span>
            <span>Grid study · Term one, week 04</span>
          </figcaption>
        </figure>

        <figure className="sheet">
          <ImageReveal
            className="sheet__window"
            direction="right"
            mode="scroll"
            start="enter"
            end="center"
          >
            <div className="sheet__art sheet__art--brief" aria-hidden="true">
              <span className="sheet__tag">STUDIO / BRIEF 07</span>
              <span className="sheet__large">07</span>
              <span className="sheet__rule sheet__rule--top" />
              <span className="sheet__rows">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="sheet__footer">CRITIQUE / THURSDAY 16:00</span>
            </div>
          </ImageReveal>
          <figcaption className="sheet__caption">
            <span>Sheet 02</span>
            <span>Live brief · Term two, week 19</span>
          </figcaption>
        </figure>

        <figure className="sheet">
          <ImageReveal
            className="sheet__window"
            direction="up"
            mode="scroll"
            start="enter"
            end="center"
          >
            <div className="sheet__art sheet__art--thesis" aria-hidden="true">
              <span className="sheet__tag">THESIS / T—03</span>
              <span className="sheet__index">INDEX</span>
              <span className="sheet__rule sheet__rule--top" />
              <span className="sheet__rule sheet__rule--vertical" />
              <span className="sheet__rows sheet__rows--short">
                <i />
                <i />
                <i />
              </span>
              <span className="sheet__footer">36 WEEKS / ONE QUESTION</span>
            </div>
          </ImageReveal>
          <figcaption className="sheet__caption">
            <span>Sheet 03</span>
            <span>Thesis cover · Term three, week 36</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
