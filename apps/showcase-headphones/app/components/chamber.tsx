"use client";

import { clamp, easeOutCubic, PinnedSection } from "@higgsfield/motion";

const LAYERS = [
  {
    number: "01",
    title: "SHELL",
    tag: "1.2 mm aluminium",
    headline: "A folded aluminium shell carries the driver without bracing.",
    fact: "One seam, no internal paint, and no resonant brace inside the cup.",
  },
  {
    number: "02",
    title: "DAMPER",
    tag: "Sealed chamber",
    headline: "A sealed rear chamber keeps the 9 mm driver in control.",
    fact: "There is no port. Decay is 14 ms at 1 kHz, measured at the pad.",
  },
  {
    number: "03",
    title: "PAD",
    tag: "18 mm foam",
    headline: "The pad seals at the temple and leaves the ear unpressed.",
    fact: "Flat leather face over memory foam, replaceable without tools.",
  },
];

export function Chamber() {
  return (
    <PinnedSection
      className="chamber"
      stageClassName="chamber__stage"
      length="200vh"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = Math.min(LAYERS.length - 1, Math.floor(p * LAYERS.length));
        const local = clamp(p * LAYERS.length - active);
        const current = LAYERS[active] ?? LAYERS[0];
        const percent = String(Math.round(p * 100)).padStart(3, "0");

        return (
          <div className="chamber__inner">
            <div className="chamber__head">
              <span>03 / Chamber layers</span>
              <span>Scroll to open — {percent}%</span>
            </div>

            <div className="chamber__main">
              <div className="chamber__number">
                <span className="chamber__big">{current.number}</span>
                <span className="chamber__of">/ 03</span>
              </div>

              <div className="chamber__steps">
                <div className="chamber__stack" aria-hidden="true">
                  {LAYERS.map((layer, index) => (
                    <div
                      key={layer.number}
                      className={index === active ? "chamber__layer is-active" : "chamber__layer"}
                    >
                      <span>{layer.number}</span>
                      <span>{layer.title}</span>
                      <span>{layer.tag}</span>
                    </div>
                  ))}
                </div>

                <div className="chamber__track" aria-hidden="true">
                  <span className="chamber__fill" style={{ width: `${easeOutCubic(p) * 100}%` }} />
                </div>
              </div>
            </div>

            <div
              className="chamber__detail"
              key={current.number}
              style={{ opacity: 0.4 + local * 0.6 }}
            >
              <h2>{current.headline}</h2>
              <p>{current.fact}</p>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
