"use client";

import { clamp, easeOutCubic, ScrollScrub } from "@higgsfield/motion";

const STOPS = [
  { stop: "f/1.4", light: "1/1", state: "WIDE OPEN" },
  { stop: "f/2", light: "1/2", state: "ONE STOP DOWN" },
  { stop: "f/2.8", light: "1/4", state: "TWO STOPS DOWN" },
  { stop: "f/4", light: "1/8", state: "THREE STOPS DOWN" },
  { stop: "f/5.6", light: "1/16", state: "FOUR STOPS DOWN" },
  { stop: "f/8", light: "1/32", state: "FIVE STOPS DOWN" },
  { stop: "f/11", light: "1/64", state: "SIX STOPS DOWN" },
  { stop: "f/16", light: "1/128", state: "SEVEN STOPS DOWN" },
];

const BLADES = 8;
const TICKS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

/** One overlapping iris leaf, drawn as a ring wedge with an angled leading edge. */
function bladeClip(index: number, inner: number, twist: number) {
  const first = index * 45 + twist;
  const second = first + 56;
  const point = (radius: number, degrees: number) => {
    const radians = (degrees * Math.PI) / 180;
    return `${(50 + radius * Math.cos(radians)).toFixed(2)}% ${(
      50 +
      radius * Math.sin(radians)
    ).toFixed(2)}%`;
  };
  return `polygon(${point(inner, first)}, ${point(inner, second)}, ${point(
    52,
    second,
  )}, ${point(52, first)})`;
}

export function Aperture() {
  return (
    <section className="aperture" id="aperture">
      <ScrollScrub className="aperture__scrub" start="top" end="bottom">
        {(progress) => {
          const p = clamp(progress);
          const eased = easeOutCubic(p);
          const index = Math.min(STOPS.length - 1, Math.floor(p * STOPS.length));
          const current = STOPS[index] ?? STOPS[0];
          const opening = 43 - eased * 37;
          const twist = eased * 26;

          return (
            <div className="aperture__stage">
              <div className="aperture__head">
                <span className="eyebrow">02 / The aperture</span>
                <h2>Eight blades. One opening.</h2>
              </div>

              <div className="aperture__body">
                <div className="aperture__readout">
                  <span className="aperture__fstop">{current.stop}</span>
                  <span className="aperture__state">{current.state}</span>
                  <dl className="aperture__facts">
                    <div>
                      <dt>Light</dt>
                      <dd>{current.light} relative</dd>
                    </div>
                    <div>
                      <dt>Blades</dt>
                      <dd>08, straight edge</dd>
                    </div>
                    <div>
                      <dt>Drive</dt>
                      <dd>Stepping motor, 1/3 stop</dd>
                    </div>
                  </dl>
                  <p className="aperture__note">
                    The iris sits behind the mount on every prime. Stopping down
                    moves all eight leaves together, so the corner of the frame
                    falls away at the same rate as the centre.
                  </p>
                </div>

                <div className="iris" aria-hidden="true">
                  <div className="iris__ticks">
                    {TICKS.map((tick) => (
                      <span
                        key={tick}
                        style={{ transform: `translate(-50%, 0) rotate(${tick * 30}deg)` }}
                      />
                    ))}
                  </div>
                  <div className="iris__ring" />
                  <div className="iris__well">
                    <span className="iris__reticle iris__reticle--h" />
                    <span className="iris__reticle iris__reticle--v" />
                    {Array.from({ length: BLADES }, (_, blade) => (
                      <span
                        key={blade}
                        className={
                          blade % 2 === 0
                            ? "iris__blade iris__blade--light"
                            : "iris__blade iris__blade--dark"
                        }
                        style={{ clipPath: bladeClip(blade, opening, twist) }}
                      />
                    ))}
                  </div>
                  <span className="iris__caption">IRIS / REAR ELEMENT</span>
                </div>
              </div>

              <div className="aperture__foot">
                <div className="aperture__scale" aria-hidden="true">
                  {STOPS.map((step, stepIndex) => (
                    <span
                      key={step.stop}
                      className={stepIndex === index ? "is-current" : undefined}
                    >
                      {step.stop}
                    </span>
                  ))}
                </div>
                <div className="aperture__rail" aria-hidden="true">
                  <span style={{ width: `${p * 100}%` }} />
                </div>
              </div>
            </div>
          );
        }}
      </ScrollScrub>
    </section>
  );
}
