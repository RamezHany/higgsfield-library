"use client";

import { PinnedSection } from "@higgsfield/motion";
import { BayDiagram } from "./bay-diagram";

const bays = [
  {
    key: "MAIN",
    no: "01",
    volume: "16 L",
    title: "The main bay opens flat.",
    detail:
      "A full-height clamshell, not a hole with a lid. Pack a jacket, a ration pack, and a camera body in the morning; see all of it with one glance at noon.",
    facts: ["Full-length #8 zip", "Two compressed panels", "Flat base, no sag"],
  },
  {
    key: "LAPTOP",
    no: "02",
    volume: "18 L",
    title: "The sleeve floats.",
    detail:
      "An 18-litre padded sleeve hangs 18 mm above the base. Set the pack down hard and the laptop never touches the floor. The zip stops short of the corners.",
    facts: ["16-inch fit", "18 mm suspended base", "Dual-side access"],
  },
  {
    key: "POCKET",
    no: "03",
    volume: "2 L",
    title: "Small things stay put.",
    detail:
      "The front pocket is a tool board: six slots, one key loop, and a cobalt pull you can find by feel. Nothing slides to the bottom when the bag is upright.",
    facts: ["Six organizer slots", "Key loop + coin sleeve", "Cobalt zip pull"],
  },
] as const;

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

export function CompartmentStudy() {
  return (
    <section className="bays" id="bays" aria-label="The three compartments">
      <PinnedSection
        className="bays__pin"
        stageClassName="bays__stage"
        length="120vh"
        start="top"
        end="bottom"
      >
        {(progress) => {
          const opens = [
            clamp01(0.4 + progress / 0.32),
            clamp01((progress - 0.31) / 0.34),
            clamp01((progress - 0.65) / 0.35),
          ];
          const count = bays.length;
          const scaled = progress * count;
          const active = Math.min(count - 1, Math.floor(scaled));
          const bay = bays[active];
          const percent = Math.round(progress * 100);
          const t = scaled - active;
          const hold =
            active === 0 && t < 0.1
              ? 1
              : t < 0.12
                ? t / 0.12
                : active === count - 1 || t <= 0.88
                  ? 1
                  : 1 - (t - 0.88) / 0.12;

          return (
            <div className="bays__inner shell">
              <div className="bays__head">
                <span className="eyebrow">02 / The system</span>
                <span className="eyebrow">Main · Laptop · Pocket</span>
              </div>

              <div className="bays__body">
                <div className="bays__scene" aria-hidden="true">
                  <div className="bays__scene-top">
                    <span>SECTION / 04</span>
                    <span>OPEN SEQUENCE</span>
                  </div>

                  <div className="bay-stack">
                    {bays.map((entry, index) => (
                      <div
                        key={entry.key}
                        className={`bay bay--${index + 1}`}
                        data-active={index === active}
                      >
                        <div
                          className="bay__inside"
                          style={{
                            /* Art always readable — never empty outlined boxes. */
                            opacity: 0.55 + opens[index] * 0.45,
                            transform: `translate3d(0, ${(1 - opens[index]) * 6}px, 0)`,
                          }}
                        >
                          <BayDiagram kind={index} />
                        </div>

                        <div
                          className="bay__flap"
                          style={{
                            transform: `translate3d(0, ${-opens[index] * 110}%, 0)`,
                            opacity: 1 - opens[index] * 0.85,
                          }}
                        >
                          <span className="bay__zip" />
                        </div>

                        <div className="bay__name">
                          <span>
                            {entry.no} / {entry.key}
                          </span>
                          <span>{entry.volume}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bays__scene-foot">
                    <span>1680 D SHELL</span>
                    <span>3 COMPARTMENTS</span>
                  </div>
                </div>

                <div
                  className="bays__readout"
                  key={bay.no}
                  style={{
                    opacity: hold,
                    visibility: hold > 0.02 ? "visible" : "hidden",
                    transform: `translate3d(0, ${(1 - hold) * 12}px, 0)`,
                  }}
                >
                  <span className="bays__step">
                    {bay.no} / 03 · {bay.key}
                  </span>
                  <h2>{bay.title}</h2>
                  <p>{bay.detail}</p>
                  <ul className="bays__facts">
                    {bay.facts.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>

                  <div className="bays__meter">
                    <div className="bays__meter-bar" aria-hidden="true">
                      <span style={{ width: `${progress * 100}%` }} />
                    </div>
                    <div className="bays__meter-foot">
                      <span>OPEN / {String(percent).padStart(3, "0")}%</span>
                      <span>04 CARRY MODES</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
