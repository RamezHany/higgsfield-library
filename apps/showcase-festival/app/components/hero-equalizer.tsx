"use client";

import { ScrollScrub } from "@higgsfield/motion";

const BAR_COUNT = 44;
const TICKS = ["18:00", "20:00", "22:00", "00:00", "02:00", "04:00"];

/**
 * Full-width signal readout. Bar heights are a deterministic function of
 * scroll progress, so the rhythm advances with the page instead of looping
 * independently. No gradients, no canvas, no external assets.
 */
export function HeroEqualizer() {
  return (
    <ScrollScrub className="equalizer" start="enter" end="exit">
      {(progress) => (
        <>
          <div className="equalizer__head">
            <span className="eyebrow">Signal / 18:00 — 04:00</span>
            <span className="eyebrow">Scroll to modulate</span>
          </div>

          <div className="equalizer__chart" aria-hidden="true">
            <span className="equalizer__baseline" />
            {Array.from({ length: BAR_COUNT }, (_, i) => {
              const wave =
                Math.abs(Math.sin(i * 0.41 + progress * 9.5)) * 0.52 +
                Math.abs(Math.sin(i * 0.17 - progress * 5.5)) * 0.33 +
                0.15;
              const height = 10 + Math.min(90, wave * 90);
              return (
                <span
                  key={i}
                  className={`equalizer__bar${
                    i % 8 === 0 ? " equalizer__bar--cobalt" : ""
                  }`}
                  style={{ height: `${height}%` }}
                />
              );
            })}
            <span
              className="equalizer__playhead"
              style={{ left: `${progress * 100}%` }}
            />
          </div>

          <div className="equalizer__axis" aria-hidden="true">
            {TICKS.map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>
        </>
      )}
    </ScrollScrub>
  );
}
