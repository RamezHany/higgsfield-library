"use client";

import { PinnedSection, useReducedMotion } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const layers = [
  { number: "01", name: "BAND", note: "4 mm recycled gold, forged round." },
  { number: "02", name: "PRONGS", note: "Four tapered claws, raised by hand." },
  { number: "03", name: "GALLERY", note: "Open rail, polished from underneath." },
  { number: "04", name: "STONE", note: "0.82ct solitaire, set in four points." },
] as const;

const cues = [0.08, 0.34, 0.6, 0.84];

/** A pinned study that builds the ring in four scroll-driven layers. */
export function RingAssembly() {
  const reduced = useReducedMotion();

  return (
    <PinnedSection className="assembly" stageClassName="assembly__stage" length="180vh">
      {(progress) => {
        const p = reduced ? 1 : clamp01(progress);
        const active = p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3;

        const layerStyle = (cue: number): CSSProperties => {
          const local = reduced ? 1 : clamp01((p - cue + 0.08) / 0.22);
          return {
            opacity: local,
            transform: `translate3d(0, ${(1 - local) * 28}px, 0) scale(${0.96 + local * 0.04})`,
          };
        };

        return (
          <div className="assembly__grid">
            <aside className="assembly__rail">
              <p className="kicker">02 / THE SETTING</p>
              <h2 className="assembly__title">Built in four moves.</h2>
              <p className="assembly__copy">
                The setting is assembled, not cast as one block. Each layer is finished before the
                next is added, so the stone sits on the smallest amount of metal that will hold it.
              </p>
              <ol className="assembly__list">
                {layers.map((layer, index) => (
                  <li
                    className="assembly__list-item"
                    key={layer.number}
                    data-active={index === active ? "true" : "false"}
                  >
                    <span className="assembly__list-index">{layer.number}</span>
                    <span className="assembly__list-name">{layer.name}</span>
                    <span className="assembly__list-note">{layer.note}</span>
                  </li>
                ))}
              </ol>
            </aside>

            <div className="assembly__scene">
              <span className="assembly__frame" aria-hidden="true" />
              <div className="ring" aria-hidden="true">
                <div className="ring__layer" style={layerStyle(cues[0])}>
                  <span className="ring__band" />
                </div>
                <div className="ring__layer" style={layerStyle(cues[1])}>
                  <span className="ring__prongs">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="ring__layer" style={layerStyle(cues[2])}>
                  <span className="ring__gallery">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="ring__layer" style={layerStyle(cues[3])}>
                  <span className="ring__stone">
                    <i className="ring__facet ring__facet--a" />
                    <i className="ring__facet ring__facet--b" />
                    <i className="ring__facet ring__facet--c" />
                    <i className="ring__table" />
                  </span>
                </div>
              </div>
              <p className="assembly__scene-note">
                LAYER {String(active + 1).padStart(2, "0")} / 04
              </p>
            </div>

            <div className="assembly__metric">
              <span className="assembly__metric-value">
                0.82<small>CT</small>
              </span>
              <span className="kicker">SOLITAIRE / G / VS1</span>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
