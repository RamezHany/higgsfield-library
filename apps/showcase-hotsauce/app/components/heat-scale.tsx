"use client";

import { ScrollScrub } from "@higgsfield/motion";

const levels = [
  {
    step: 0,
    name: "ZERO",
    shu: 0,
    note: "The base before any chilli goes in. We keep a jar on the bench to calibrate the other eight.",
  },
  {
    step: 1,
    name: "GARDEN",
    shu: 12000,
    note: "Carrot, yellow onion and a little cayenne. Made for the table, not the challenge.",
  },
  {
    step: 2,
    name: "SMOKED",
    shu: 48000,
    note: "Chipotle and tomato, finished with black vinegar. The one that goes on eggs.",
  },
  {
    step: 3,
    name: "CITRUS",
    shu: 110000,
    note: "Habanero, orange zest and coriander seed. Sharp before it is hot.",
  },
  {
    step: 4,
    name: "FERMENT",
    shu: 220000,
    note: "Red jalapeño and garlic, left for fourteen days. Our most ordered bottle.",
  },
  {
    step: 5,
    name: "GREEN",
    shu: 350000,
    note: "Serrano and tomatillo, with lime leaf added after the ferment.",
  },
  {
    step: 6,
    name: "BIRD",
    shu: 520000,
    note: "Bird's eye chilli, ginger and rice vinegar. Thin enough to pour from a spoon.",
  },
  {
    step: 7,
    name: "GHOST",
    shu: 700000,
    note: "Ghost pepper and black garlic. One drop changes the whole plate.",
  },
  {
    step: 8,
    name: "REAPER",
    shu: 1000000,
    note: "Carolina reaper. No sugar, no extracts, no apologies. Sold in fifty-millilitre bottles.",
  },
];

/** Scrubs a nine-stop CSS scale (0–8) and a live Scoville readout. */
export function HeatScale() {
  return (
    <section className="heat" id="heat" aria-labelledby="heat-title">
      <ScrollScrub className="heat__scrub" start="top" end="bottom">
        {(progress) => {
          const step = Math.min(8, Math.round(progress * 8));
          const level = levels[step];
          const height = `${(progress * 100).toFixed(2)}%`;

          return (
            <div className="heat__grid">
              <div className="heat__head">
                <span className="eyebrow">02 / The scale</span>
                <h2 id="heat-title">EIGHT STEPS.</h2>
                <p>
                  Every blend is sent to a lab after bottling. The number on the label is
                  what came back, not what we guessed.
                </p>
              </div>

              <div className="heat__scale" aria-hidden="true">
                <div className="heat__track">
                  <span className="heat__fill" style={{ height }} />
                  <span className="heat__cursor" style={{ bottom: height }} />
                </div>
                <ol className="heat__ticks">
                  {levels.map((item, index) => (
                    <li key={item.step} className={index === step ? "is-active" : undefined}>
                      <span>{String(item.step).padStart(2, "0")}</span>
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="heat__readout">
                <span className="heat__label">SCOVILLE / LAB-MEASURED</span>
                <span className="heat__number">{level.shu.toLocaleString("en-US")}</span>
                <span className="heat__unit">SHU</span>
                <div className="heat__current">
                  <span className="heat__current-title">
                    {String(step).padStart(2, "0")} / 08 · {level.name}
                  </span>
                  <p>{level.note}</p>
                </div>
              </div>
            </div>
          );
        }}
      </ScrollScrub>
    </section>
  );
}
