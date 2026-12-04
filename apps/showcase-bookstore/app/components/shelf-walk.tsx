"use client";

import { PinnedSection, clamp } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const shelves = [
  {
    number: "01",
    name: "FICTION",
    sub: "NEW & BACKLIST",
    detail:
      "Debuts beside the books we have sold since 2009. Every recommendation comes with a card, written by whoever read it first.",
    stat: "1,900",
    unit: "TITLES",
  },
  {
    number: "02",
    name: "POETRY",
    sub: "SMALL PRESSES",
    detail:
      "Short runs from independent presses, shelved by the feel of the paper. We read every sample that arrives through the door.",
    stat: "780",
    unit: "TITLES",
  },
  {
    number: "03",
    name: "NONFICTION",
    sub: "LONG FORM",
    detail:
      "History, science and the occasional very good manual. A good index is the fastest way to win an argument with us.",
    stat: "1,520",
    unit: "TITLES",
  },
];

/** Scroll walks a red marker across three CSS spines while the captions change. */
export function ShelfWalk() {
  return (
    <PinnedSection
      className="shelf-walk"
      stageClassName="shelf-walk__stage"
      length="200vh"
      start="top"
      end="bottom"
    >
      {(progress) => {
        const p = clamp(progress);
        const active = p >= 0.68 ? 2 : p >= 0.34 ? 1 : 0;
        const shelf = shelves[active];

        const markerStyle: CSSProperties = { left: `${(active + 0.5) * (100 / 3)}%` };
        const ghostStyle: CSSProperties = {
          transform: `translate3d(${(p - 0.5) * 6}vw, 0, 0)`,
        };
        const trackStyle: CSSProperties = { width: `${p * 100}%` };

        return (
          <div className="shelf-walk__inner">
            <div className="shelf-walk__head">
              <span className="eyebrow">MARGIN — THE SHELF</span>
              <span className="shelf-walk__counter">{shelf.number} / 03</span>
            </div>

            <div className="shelf-walk__body">
              <div className="shelf-walk__scene" aria-hidden="true">
                <span className="shelf-walk__ghost" style={ghostStyle}>
                  {shelf.number}
                </span>
                <div className="shelf">
                  <span className="shelf__marker" style={markerStyle} />
                  <div className="shelf__board">
                    {shelves.map((item, index) => (
                      <div
                        className={`spine spine--${index + 1}${index === active ? " is-active" : ""}`}
                        key={item.number}
                      >
                        <span className="spine__number">{item.number}</span>
                        <span className="spine__name">{item.name}</span>
                        <span className="spine__sub">{item.sub}</span>
                      </div>
                    ))}
                  </div>
                  <span className="shelf__plank" />
                </div>
              </div>

              <div className="shelf-walk__panel" key={shelf.number}>
                <span className="eyebrow">{shelf.number} / {shelf.sub}</span>
                <h3>{shelf.name}.</h3>
                <p>{shelf.detail}</p>
                <div className="shelf-walk__stat">
                  <strong>{shelf.stat}</strong>
                  <span>{shelf.unit}</span>
                </div>
              </div>
            </div>

            <div className="shelf-walk__foot">
              {shelves.map((item, index) => (
                <span className={index === active ? "is-active" : undefined} key={item.number}>
                  {item.number} {item.name}
                </span>
              ))}
            </div>
            <div className="shelf-walk__track" aria-hidden="true">
              <span style={trackStyle} />
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
