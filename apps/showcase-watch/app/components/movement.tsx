"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { BarrelArt, CaseArt, EscapementArt } from "./watch-illustrations";

const LAYERS = [
  {
    id: "01",
    name: "ESCAPEMENT",
    spec: "28,800 vph · 4 Hz · Swiss lever",
    note: "A free-sprung balance oscillates four times a second. The pallet fork releases the escape wheel one tooth at a time — the audible beat of the calibre.",
  },
  {
    id: "02",
    name: "BARREL",
    spec: "72 h · single barrel · 21,600 mm mainspring",
    note: "One mainspring, wound by the rotor, stores three days of running time. The barrel wall is polished to reduce friction across every turn of the wind.",
  },
  {
    id: "03",
    name: "CASE",
    spec: "39 mm · 11.2 mm · 316L steel · 100 m",
    note: "The case is milled from solid steel, then brushed in one direction. A screw-down crown and a flat gasket seal the movement to a depth of 100 metres.",
  },
] as const;

/**
 * Exclusive stage with hard cuts — never fade both layers to empty.
 * Soft edge only while the active layer remains on screen.
 */
function stageVisibility(scaled: number, index: number) {
  const active = Math.min(2, Math.floor(Math.min(scaled, 2.999)));
  if (index !== active) {
    return { opacity: 0, visibility: "hidden" as const, hold: 0 };
  }
  const local = scaled - active;
  const hold =
    local < 0.12 ? 0.7 + (local / 0.12) * 0.3 : local > 0.88 ? 0.7 + ((1 - local) / 0.12) * 0.3 : 1;
  return {
    opacity: hold,
    visibility: "visible" as const,
    hold,
  };
}

export function Movement() {
  return (
    <section className="movement" id="movement">
      <PinnedSection
        length="95vh"
        className="movement__pin"
        stageClassName="movement__stage"
      >
        {(progress) => {
          const p = Math.min(1, Math.max(0, progress));
          const scaled = p * LAYERS.length;
          const active = Math.min(
            LAYERS.length - 1,
            Math.floor(Math.min(scaled, LAYERS.length - 0.001)),
          );
          const countVal = Math.max(1, Math.round(p * 100));
          const counter = String(countVal).padStart(3, "0");
          const showCount = p > 0.015;
          const rotate = p * 48;
          const noteVis = stageVisibility(scaled, active);

          return (
            <div className="movement__inner" style={{ "--p": p } as CSSProperties}>
              <div className="movement__head">
                <span className="eyebrow">02 / 04 — Assembly study</span>
                <span className="movement__index">{LAYERS[active].id} / 03</span>
              </div>

              <div className="movement__body">
                <div className="movement__left">
                  <span
                    className="movement__count"
                    style={{
                      opacity: showCount ? 1 : 0,
                      visibility: showCount ? "visible" : "hidden",
                    }}
                    aria-hidden={!showCount}
                  >
                    {counter}
                  </span>
                  <span
                    className="movement__count-unit"
                    style={{ opacity: showCount ? 1 : 0 }}
                  >
                    / 100 — separation
                  </span>
                  <ol className="movement__list">
                    {LAYERS.map((layer, i) => {
                      const { opacity, visibility } = stageVisibility(scaled, i);
                      return (
                        <li
                          key={layer.id}
                          className={i === active ? "is-active" : undefined}
                          style={{ opacity, visibility } as CSSProperties}
                          aria-hidden={visibility === "hidden"}
                        >
                          <span className="movement__num">{layer.id}</span>
                          <span className="movement__name">{layer.name}</span>
                          <span className="movement__spec">{layer.spec}</span>
                        </li>
                      );
                    })}
                  </ol>
                  <div className="movement__track">
                    <span className="movement__track-fill" />
                  </div>
                </div>

                <div className="movement__scene">
                  {LAYERS.map((layer, i) => {
                    const { opacity, visibility, hold } = stageVisibility(scaled, i);
                    return (
                      <div
                        className={`movement__layer movement__layer--${i}`}
                        key={layer.id}
                        style={
                          {
                            opacity,
                            visibility,
                            transform: `translate3d(0, ${(1 - hold) * 10}px, 0)`,
                          } as CSSProperties
                        }
                        aria-hidden="true"
                      >
                        {i === 0 && <EscapementArt rotate={rotate} />}
                        {i === 1 && <BarrelArt rotate={rotate * 0.7} />}
                        {i === 2 && <CaseArt rotate={rotate * 1.2} />}
                        <span className="movement__layer-label">{layer.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="movement__foot">
                <p
                  className="movement__note"
                  style={
                    {
                      opacity: noteVis.opacity,
                      visibility: noteVis.visibility,
                    } as CSSProperties
                  }
                >
                  {LAYERS[active].note}
                </p>
                <p className="movement__foot-meta">Calibre M39 · 25 jewels · 39 mm</p>
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
