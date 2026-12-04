"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";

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

export function Movement() {
  return (
    <section className="movement" id="movement">
      <PinnedSection
        length="260vh"
        className="movement__pin"
        stageClassName="movement__stage"
      >
        {(progress) => {
          const p = Math.min(1, Math.max(0, progress));
          const scaled = p * LAYERS.length;
          const active = Math.min(LAYERS.length - 1, Math.floor(scaled));
          const counter = String(Math.round(p * 100)).padStart(3, "0");

          return (
            <div className="movement__inner" style={{ "--p": p } as CSSProperties}>
              <div className="movement__head">
                <span className="eyebrow">02 / 04 — Assembly study</span>
                <span className="movement__index">{LAYERS[active].id} / 03</span>
              </div>

              <div className="movement__body">
                <div className="movement__left">
                  <span className="movement__count">{counter}</span>
                  <span className="movement__count-unit">/ 100 — separation</span>
                  <ol className="movement__list">
                    {LAYERS.map((layer, i) => {
                      const distance = Math.abs(scaled - (i + 0.5));
                      const opacity = Math.max(0, 1 - distance * 1.15);
                      return (
                        <li
                          key={layer.id}
                          className={i === active ? "is-active" : undefined}
                          style={
                            {
                              opacity,
                              transform: `translateY(${(scaled - (i + 0.5)) * -8}px)`,
                            } as CSSProperties
                          }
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
                    const distance = Math.abs(scaled - (i + 0.5));
                    const opacity = Math.max(0, 1 - distance * 1.35);
                    return (
                      <div
                        className={`movement__layer movement__layer--${i}`}
                        key={layer.id}
                        style={
                          {
                            opacity,
                            transform: `translate3d(0, ${(scaled - (i + 0.5)) * 34}px, 0) scale(${1 - distance * 0.04})`,
                          } as CSSProperties
                        }
                        aria-hidden="true"
                      >
                        {i === 0 && (
                          <div className="escape">
                            <span className="escape__wheel" />
                            <span className="escape__wheel-inner" />
                            <span className="escape__fork" />
                            <span className="escape__balance" />
                            <span className="escape__balance-bar" />
                            <span className="escape__jewel" />
                          </div>
                        )}
                        {i === 1 && (
                          <div className="barrel">
                            <span className="barrel__ring" />
                            <span className="barrel__coil" />
                            <span className="barrel__coil barrel__coil--mid" />
                            <span className="barrel__arbor" />
                            <span className="barrel__tooth barrel__tooth--a" />
                            <span className="barrel__tooth barrel__tooth--b" />
                          </div>
                        )}
                        {i === 2 && (
                          <div className="case-art">
                            <span className="case-art__lug case-art__lug--a" />
                            <span className="case-art__lug case-art__lug--b" />
                            <span className="case-art__body" />
                            <span className="case-art__bezel" />
                            <span className="case-art__crown" />
                            <span className="case-art__dial" />
                            <span className="case-art__hand" />
                          </div>
                        )}
                        <span className="movement__layer-label">{layer.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="movement__foot">
                <p className="movement__note">{LAYERS[active].note}</p>
                <p className="movement__foot-meta">Calibre M39 · 25 jewels · 39 mm</p>
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
