"use client";

import { ScrollScrub } from "@higgsfield/motion";

const TICKS = [0, 90, 180, 270, 360];

export function Flip() {
  return (
    <section className="flip" id="flip">
      <ScrollScrub className="flip__track" start="top" end="bottom">
        {(progress) => {
          const degrees = progress * 360;
          const active = Math.min(4, Math.round(progress * 4));
          const face = progress < 0.5 ? "GRAPHIC / BLACK" : "UNDERSIDE / ORANGE";

          return (
            <div className="flip__inner">
              <div className="flip__head">
                <p className="eyebrow">02 / Kickflip, one rotation</p>
                <span className="flip__face">{face}</span>
              </div>

              <div className="flip__stage">
                <div
                  className="deck"
                  style={{ transform: `rotateX(${degrees}deg) rotateZ(-10deg)` }}
                >
                  <div className="deck__face deck__face--top">
                    <span className="deck__stripe deck__stripe--a" />
                    <span className="deck__stripe deck__stripe--b" />
                    <span className="deck__logo">CURB</span>
                    <span className="deck__square" />
                  </div>
                  <div className="deck__face deck__face--bottom">
                    <span className="deck__under-mark">C / 08</span>
                    <span className="deck__under-rule" />
                  </div>
                </div>
                <span className="flip__axis" aria-hidden="true" />
              </div>

              <div className="flip__readout">
                <div className="flip__angle">
                  <span className="flip__deg">
                    {String(Math.round(degrees)).padStart(3, "0")}
                    <i>°</i>
                  </span>
                  <span className="flip__caption">7-PLY MAPLE / 52 MM</span>
                </div>
                <ol className="flip__ticks">
                  {TICKS.map((tick, index) => (
                    <li className={index === active ? "is-active" : ""} key={tick}>
                      {String(tick).padStart(3, "0")}°
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flip__bar">
                <i style={{ width: `${progress * 100}%` }} />
              </div>
            </div>
          );
        }}
      </ScrollScrub>
    </section>
  );
}
