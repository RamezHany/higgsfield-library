"use client";

import { PinnedSection } from "@higgsfield/motion";

const sides = [
  {
    key: "A",
    title: "Half Light",
    artist: "Noor & The Shift",
    note: "Four tracks from one live room take. No overdubs, no edits.",
    line: "The needle drops on the take they kept. Side A runs 4:12 to 5:02 and leaves the room audible between tracks.",
  },
  {
    key: "B",
    title: "Night Service",
    artist: "Noor & The Shift",
    note: "The same session played back at half speed and re-cut for the long side.",
    line: "Side B is the after-hours version: two long forms, mastered quieter, pressed further out toward the run-out groove.",
  },
] as const;

const ringInsets = [78, 66, 54, 42, 30, 19];

export function VinylChapter() {
  return (
    <section className="grooves" id="grooves" aria-label="The record, side A and side B">
      <PinnedSection
        className="grooves__pin"
        stageClassName="grooves__stage"
        length="220vh"
        start="top"
        end="bottom"
      >
        {(progress) => {
          const sideIndex = progress < 0.5 ? 0 : 1;
          const side = sides[sideIndex];
          const turns = progress * 1080;
          const arm = -13 + progress * 26;

          return (
            <div className="grooves__inner shell">
              <div className="grooves__head">
                <span className="eyebrow">02 / The object</span>
                <span className="eyebrow">180 g / 500 copies / no repress</span>
              </div>

              <div className="grooves__body">
                <div className="deck">
                  <div className="deck__platter">
                    <div
                      className="vinyl"
                      style={{ transform: `rotate(${turns}deg)` }}
                      role="img"
                      aria-label={`Vinyl record, side ${side.key}: ${side.title} by ${side.artist}`}
                    >
                      {ringInsets.map((inset, index) => (
                        <span
                          key={inset}
                          className="vinyl__ring"
                          aria-hidden="true"
                          style={{
                            inset: `${inset}%`,
                            transform: `rotate(${turns * (1 - index * 0.11)}deg)`,
                          }}
                        />
                      ))}
                      <div
                        className={`vinyl__label${
                          side.key === "B" ? " vinyl__label--b" : ""
                        }`}
                      >
                        <span className="vinyl__label-side">{side.key}</span>
                        <span className="vinyl__label-cat">SA—018</span>
                      </div>
                      <span className="vinyl__spindle" aria-hidden="true" />
                    </div>
                  </div>

                  <div
                    className="deck__arm"
                    style={{ transform: `rotate(${arm}deg)` }}
                    aria-hidden="true"
                  >
                    <span className="deck__arm-line" />
                    <span className="deck__arm-head" />
                  </div>
                  <span className="deck__pivot" aria-hidden="true" />
                </div>

                <div className="grooves__copy">
                  <h2>One disc. Two arguments.</h2>
                  <p className="grooves__intro">
                    Keep scrolling and the platter turns. At the halfway mark
                    the record flips; the label, the track and the room change
                    with it.
                  </p>

                  <div className="grooves__sides">
                    {sides.map((entry, index) => (
                      <div
                        key={entry.key}
                        className="grooves__side"
                        data-active={index === sideIndex}
                        data-key={entry.key}
                      >
                        <span className="grooves__side-key">SIDE {entry.key}</span>
                        <span className="grooves__side-track">{entry.title}</span>
                        <span className="grooves__side-note">{entry.note}</span>
                      </div>
                    ))}
                  </div>

                  <p className="grooves__line">{side.line}</p>

                  <div className="grooves__rail" aria-hidden="true">
                    <span style={{ width: `${progress * 100}%` }} />
                  </div>
                  <div className="grooves__readout">
                    <span className="eyebrow">Now playing / SIDE {side.key}</span>
                    <span className="eyebrow">
                      {String(Math.round(progress * 100)).padStart(2, "0")}%
                    </span>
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
