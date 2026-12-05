"use client";

import type { CSSProperties } from "react";
import { PinnedSection } from "@higgsfield/motion";
import { Sprockets } from "./film-strip";

const SHOTS = [
  {
    id: "slate",
    number: "01",
    title: "SLATE",
    label: "BEFORE THE CAMERA",
    note: "The day starts with a written frame: scene, take, lens and the reason this shot exists. Everyone on the crew reads the same slate.",
    readout: "SC 04 / TK 01 / 40MM",
  },
  {
    id: "take",
    number: "02",
    title: "TAKE",
    label: "ON THE CLOCK",
    note: "We shoot at 24 fps and keep the camera rolling through the pause. The best performance usually arrives after the first take ends.",
    readout: "24 FPS / SYNCHRONISED",
  },
  {
    id: "cut",
    number: "03",
    title: "CUT",
    label: "AFTER THE CAMERA",
    note: "The edit keeps what holds up without music. Timecode, sound and picture stay locked from the first assembly to the final master.",
    readout: "01:24:07:12 / LOCKED",
  },
] as const;

function timecode(progress: number) {
  const frames = Math.floor(progress * 24 * 12);
  const seconds = Math.floor(frames / 24);
  return `00:00:${String(seconds).padStart(2, "0")}:${String(frames % 24).padStart(2, "0")}`;
}

function SlateArt({ local }: { local: number }) {
  return (
    <div
      className="clap"
      style={{ "--clap": `${(-24 + local * 24).toFixed(1)}deg` } as CSSProperties}
    >
      <div className="clap__stick" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="clap__board">
        <div className="clap__perf" aria-hidden="true">
          <Sprockets count={16} />
        </div>
        <div className="clap__rows">
          <div className="clap__row">
            <span>PROD.</span>
            <strong>FRAME / 24</strong>
          </div>
          <div className="clap__row">
            <span>SCENE</span>
            <strong>04 / TAKE 01</strong>
          </div>
          <div className="clap__row">
            <span>DATE</span>
            <strong>2026 / SLATE</strong>
          </div>
        </div>
        <span className="clap__number">24</span>
        <div className="clap__perf clap__perf--end" aria-hidden="true">
          <Sprockets count={16} />
        </div>
        <span className="clap__stock">STOCK 24 / 24 FPS / 2.39:1</span>
      </div>
    </div>
  );
}

function TakeArt({ progress, local }: { progress: number; local: number }) {
  return (
    <div className="viewfinder">
      <div className="viewfinder__perf" aria-hidden="true">
        <Sprockets count={18} />
      </div>
      <div className="viewfinder__perf viewfinder__perf--bottom" aria-hidden="true">
        <Sprockets count={18} />
      </div>
      <span className="viewfinder__corner viewfinder__corner--tl" />
      <span className="viewfinder__corner viewfinder__corner--tr" />
      <span className="viewfinder__corner viewfinder__corner--bl" />
      <span className="viewfinder__corner viewfinder__corner--br" />
      <span className="viewfinder__reticle" />
      <span className="viewfinder__rec">
        <span />
        REC
      </span>
      <span className="viewfinder__sweep" style={{ top: `${local * 100}%` }} />
      <div className="viewfinder__bars" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} style={{ height: `${20 + ((index * 7) % 70)}%` }} />
        ))}
      </div>
      <span className="viewfinder__time">{timecode(progress)}</span>
      <span className="viewfinder__focal">40MM / T2.0</span>
    </div>
  );
}

function CutArt({ progress }: { progress: number }) {
  return (
    <div className="cutboard">
      <div className="cutboard__perf" aria-hidden="true">
        <Sprockets count={20} />
      </div>
      <div className="cutboard__strip" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => (
          <span className={index % 3 === 0 ? "is-cut" : ""} key={index} />
        ))}
      </div>
      <div className="cutboard__line" style={{ left: `${progress * 100}%` }} />
      <div className="cutboard__frame">
        <span className="cutboard__mark" />
        <span className="cutboard__time">{timecode(progress)}</span>
        <span className="cutboard__label">SETUP 04 / TAKE 01</span>
      </div>
      <div className="cutboard__tracks" aria-hidden="true">
        <span className="cutboard__track cutboard__track--picture" />
        <span className="cutboard__track cutboard__track--sound" />
      </div>
      <div className="cutboard__perf cutboard__perf--bottom" aria-hidden="true">
        <Sprockets count={20} />
      </div>
    </div>
  );
}

/* Outgoing copy reaches 0 before the next fades in. */
const FADE_IN = 0.12;
const HOLD_END = 0.88;
const FADE_OUT = 0.12;

function textOpacity(progress: number, index: number, count: number) {
  const u = progress * count;
  const t = u - index;
  if (t < 0 || t > 1) return 0;
  const fadeIn = index === 0 ? 0 : FADE_IN;
  if (t < fadeIn) return t / fadeIn;
  if (index === count - 1) return 1;
  if (t <= HOLD_END) return 1;
  if (t >= 1) return 0;
  return 1 - (t - HOLD_END) / FADE_OUT;
}

export function ShotSequence() {
  return (
    <section className="shots" id="sequence" aria-labelledby="shot-title">
      <PinnedSection
        className="shots__pin"
        stageClassName="shots__stage"
        length="200vh"
      >
        {(progress) => {
          const step = Math.min(2, Math.floor(progress * 3));
          const local = Math.min(1, progress * 3 - step);

          return (
            <div className="shots__inner shell">
              <div className="shots__head">
                <span className="eyebrow">02 / One shot, three states</span>
                <span className="eyebrow">Scroll to move from slate to cut</span>
              </div>

              <div className="shots__body">
                <div className="shots__scene">
                  {SHOTS.map((item, index) => {
                    const opacity = textOpacity(progress, index, SHOTS.length);
                    const active = index === step;
                    return (
                      <div
                        className="shots__scene-layer"
                        data-active={active}
                        key={item.id}
                        style={{ opacity } as CSSProperties}
                        aria-hidden={opacity === 0}
                      >
                        <div className="shots__art-in">
                          {index === 0 ? <SlateArt local={index === step ? local : 1} /> : null}
                          {index === 1 ? (
                            <TakeArt progress={progress} local={index === step ? local : 0.5} />
                          ) : null}
                          {index === 2 ? <CutArt progress={progress} /> : null}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="shots__copy">
                  {SHOTS.map((item, index) => {
                    const opacity = textOpacity(progress, index, SHOTS.length);
                    const active = opacity > 0.5;
                    return (
                      <div
                        className="shots__copy-layer"
                        data-active={active}
                        key={item.id}
                        style={{
                          opacity,
                          pointerEvents: opacity > 0 ? "auto" : "none",
                        }}
                        aria-hidden={opacity === 0}
                      >
                        <span className="eyebrow shots__eyebrow">
                          {item.number} / {item.label}
                        </span>
                        <h2 id={active ? "shot-title" : undefined}>{item.title}</h2>
                        <p>{item.note}</p>
                        <span className="shots__readout">{item.readout}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="shots__rail">
                {SHOTS.map((item, index) => {
                  const filled = Math.max(
                    0,
                    Math.min(1, progress * 3 - index),
                  );
                  return (
                    <div
                      className={`shots__step${index === step ? " is-active" : ""}${index < step ? " is-done" : ""}`}
                      key={item.id}
                    >
                      <span>{item.number}</span>
                      <span>{item.title}</span>
                      <span className="shots__step-track">
                        <span style={{ width: `${filled * 100}%` }} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
