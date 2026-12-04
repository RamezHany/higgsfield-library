"use client";

import { ScrollScrub } from "@higgsfield/motion";

const EVENTS = 12_480_663;

export function ThreatCounter() {
  return (
    <section className="counter" id="numbers" aria-labelledby="counter-title">
      <ScrollScrub className="counter__pin" start="enter" end="exit">
        {(progress) => {
          const counted = Math.round(EVENTS * progress);

          return (
            <div className="counter__inner shell">
              <div className="counter__head">
                <span className="eyebrow">03 / The volume</span>
                <span className="eyebrow">Scroll to count the year</span>
              </div>

              <h2 className="counter__title" id="counter-title">
                Signals reviewed. Quietly.
              </h2>

              <div className="counter__figure" aria-hidden="true">
                <span className="counter__slash">/</span>
                {counted.toLocaleString("en-US")}
              </div>
              <p className="hf-sr-only">
                {EVENTS.toLocaleString("en-US")} signals reviewed in 2025.
              </p>
              <p className="counter__caption">
                Signals reviewed in 2025 across client estates. The number moves
                with your scroll; the work does not stop at the end of it.
              </p>

              <div className="counter__track" aria-hidden="true">
                <span style={{ width: `${progress * 100}%` }} />
              </div>

              <div className="counter__grid">
                <div>
                  <span className="counter__value">02</span>
                  <span className="eyebrow">RESPONSE TEAMS</span>
                </div>
                <div>
                  <span className="counter__value">24/7</span>
                  <span className="eyebrow">MONITORING</span>
                </div>
                <div>
                  <span className="counter__value">90s</span>
                  <span className="eyebrow">FIRST TRIAGE</span>
                </div>
                <div>
                  <span className="counter__value">140</span>
                  <span className="eyebrow">COUNTRIES</span>
                </div>
              </div>
            </div>
          );
        }}
      </ScrollScrub>
    </section>
  );
}
