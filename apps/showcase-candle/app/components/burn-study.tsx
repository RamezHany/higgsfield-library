"use client";

import { ScrollScrub, clamp } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const ticks = Array.from({ length: 45 }, (_, index) => index);

function elapsedLabel(hours: number): string {
  if (hours === 0) return "FIRST LIGHT";
  if (hours >= 45) return "LAST LIGHT";
  return "BURNING";
}

/** Scroll is the flame: a 220 g jar burns down from first light to hour 45. */
export function BurnStudy() {
  return (
    <ScrollScrub className="burn" start="top" end="bottom">
      {(progress) => {
        const p = clamp(progress);
        const hours = Math.round(p * 45);
        const wax = Math.round(168 - p * 126);
        const stretch = 1.08 + Math.sin(p * 19) * 0.07 - p * 0.18;
        const lean = Math.sin(p * 13) * 3.2;
        const size = 0.94 + Math.sin(p * 27) * 0.04 - p * 0.12;

        const waxStyle = { height: `${wax}px` } as CSSProperties;
        const surfaceStyle = { bottom: `${wax}px` } as CSSProperties;
        const flameStyle = {
          bottom: `${wax + 24}px`,
          "--flame-stretch": stretch,
          "--flame-lean": `${lean}deg`,
          "--flame-size": size,
        } as CSSProperties;
        const barStyle = { width: `${p * 100}%` } as CSSProperties;

        return (
          <div className="burn__frame">
            <div className="burn__head">
              <span className="eyebrow">WICK / 06 — BURN STUDY</span>
              <span>
                {elapsedLabel(hours)} — {String(hours).padStart(2, "0")} / 45 H
              </span>
            </div>

            <div className="burn__scene">
              <div className="burn__candle" aria-hidden="true">
                <div className="candle-vessel">
                  <span className="candle-vessel__wax" style={waxStyle} />
                  <span className="candle-vessel__surface" style={surfaceStyle} />
                  <span className="candle-vessel__wick" style={surfaceStyle} />
                  <span className="flame" style={flameStyle}>
                    <span className="flame__body" />
                    <span className="flame__core" />
                  </span>
                </div>
                <span className="burn__caption">220 G / SOY BLEND / 06</span>
              </div>

              <div className="burn__readout">
                <span className="burn__label">Hours burned</span>
                <div className="burn__hours">
                  {String(hours).padStart(2, "0")}
                  <small>HRS</small>
                </div>
                <div className="burn__ticks" aria-hidden="true">
                  {ticks.map((tick) => (
                    <i className={tick < hours ? "is-lit" : undefined} key={tick} />
                  ))}
                </div>
                <p className="burn__note">
                  The pool reaches the edge by hour four. From there the wax burns evenly
                  to the base — no tunnelling, no wasted scent.
                </p>
              </div>
            </div>

            <div className="burn__foot">
              <span>Trim to 5 mm / draft-free room</span>
              <span>{Math.round(p * 100)}%</span>
            </div>
            <div className="burn__track" aria-hidden="true">
              <span style={barStyle} />
            </div>
          </div>
        );
      }}
    </ScrollScrub>
  );
}
