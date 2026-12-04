"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

export function Plates() {
  return (
    <section className="plates" id="devices">
      <Parallax className="plates__ghost" distance={170} axis="y">
        <span aria-hidden="true">03</span>
      </Parallax>

      <div className="plates__head">
        <span className="eyebrow">03 / The devices</span>
        <h2>Three plates from the house.</h2>
        <p>
          A thermostat, a lamp, and a lock. Each one keeps its own schedule if
          the hub is away, and each one answers on the same local mesh.
        </p>
      </div>

      <div className="plates__grid">
        <figure className="plate">
          <ImageReveal className="plate__reveal" direction="left" duration={900}>
            <div className="plate__canvas">
              <span className="plate__label">Plate 01 / Thermostat</span>
              <div className="device device--stat" aria-hidden="true">
                <span className="stat__face">
                  <span className="stat__dial" />
                  <span className="stat__value">21°</span>
                  <span className="stat__ticks">
                    {Array.from({ length: 12 }, (_, tick) => (
                      <i
                        key={tick}
                        style={{
                          transform: `translate(-50%, 0) rotate(${tick * 30}deg)`,
                        }}
                      />
                    ))}
                  </span>
                </span>
              </div>
              <span className="plate__caption">DEV 01 / HALL / 21°C</span>
            </div>
          </ImageReveal>
          <figcaption>01 — Holds its schedule without the hub</figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal
            className="plate__reveal"
            direction="up"
            duration={900}
            delay={120}
          >
            <div className="plate__canvas">
              <span className="plate__label">Plate 02 / Lamp</span>
              <div className="device device--lamp" aria-hidden="true">
                <span className="lamp__shade" />
                <span className="lamp__stem" />
                <span className="lamp__base" />
                <span className="lamp__beam lamp__beam--one" />
                <span className="lamp__beam lamp__beam--two" />
              </div>
              <span className="plate__caption">DEV 02–05 / FOUR ROOMS</span>
            </div>
          </ImageReveal>
          <figcaption>02 — Four lamps, one dimming curve each</figcaption>
        </figure>

        <figure className="plate">
          <ImageReveal
            className="plate__reveal"
            direction="right"
            duration={900}
            delay={240}
          >
            <div className="plate__canvas">
              <span className="plate__label">Plate 03 / Lock</span>
              <div className="device device--lock" aria-hidden="true">
                <span className="lock__face">
                  <span className="lock__keypad">
                    {Array.from({ length: 9 }, (_, key) => (
                      <i key={key} />
                    ))}
                  </span>
                  <span className="lock__status" />
                </span>
                <span className="lock__edge" />
              </div>
              <span className="plate__caption">DEV 10–11 / FRONT &amp; BACK</span>
            </div>
          </ImageReveal>
          <figcaption>03 — Two locks, key kept on the device</figcaption>
        </figure>
      </div>
    </section>
  );
}
