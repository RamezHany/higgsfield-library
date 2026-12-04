"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { Scoop } from "./scoop";

const flavours = [
  {
    number: "01",
    name: "MILK & SALT",
    note: "Cream, sea salt, nothing else. The one we judge every batch against.",
    churn: "06:00",
    tone: "cream" as const,
  },
  {
    number: "02",
    name: "RASPBERRY",
    note: "Sourdough-ripened fruit folded through the base at 18 per cent.",
    churn: "06:00",
    tone: "accent" as const,
  },
  {
    number: "03",
    name: "PISTACHIO",
    note: "Roasted in house, ground to a coarse paste, never a powder.",
    churn: "14:00",
    tone: "paper" as const,
  },
  {
    number: "04",
    name: "BUTTERMILK",
    note: "Cultured for a sharp, clean finish that cuts the fat.",
    churn: "14:00",
    tone: "cream" as const,
  },
  {
    number: "05",
    name: "BITTER CHOCOLATE",
    note: "Seventy-two per cent cacao, ground cold and worked in by hand.",
    churn: "14:00",
    tone: "ink" as const,
  },
];

/** Five CSS scoops drop onto the cone as the pinned section progresses. */
export function ScoopStack() {
  return (
    <section className="stack" id="scoops" aria-labelledby="stack-title">
      <PinnedSection
        className="stack__pin"
        stageClassName="stack__stage"
        length="260vh"
      >
        {(progress) => {
          const fill = Math.min(4, progress * 4);
          const active = Math.min(4, Math.round(fill));
          const current = flavours[active];

          return (
            <div className="stack__grid">
              <div className="stack__head">
                <span className="eyebrow">02 / The scoop</span>
                <h2 id="stack-title">BUILD A SCOOP.</h2>
                <nav className="stack__rail" aria-label="Five flavours">
                  {flavours.map((flavour, index) => (
                    <span
                      key={flavour.number}
                      className={index === active ? "is-active" : undefined}
                    >
                      {flavour.number} {flavour.name}
                    </span>
                  ))}
                </nav>
              </div>

              <div className="stack__scene" aria-hidden="true">
                <span className="stack__cone" />
                {flavours.map((flavour, index) => {
                  const layer = Math.max(0, Math.min(1, fill - index + 1));
                  const style = {
                    bottom: `${38 + index * 44}px`,
                    opacity: layer,
                    transform: `translate3d(-50%, ${(1 - layer) * 150}px, 0) scale(${0.68 + 0.32 * layer})`,
                  } as CSSProperties;

                  return (
                    <Scoop
                      key={flavour.number}
                      tone={flavour.tone}
                      className="stack__layer"
                      style={style}
                    />
                  );
                })}
                <span className="stack__plate" />
              </div>

              <div className="stack__readout">
                <span className="stack__count">{current.number} / 05</span>
                <h3>{current.name}</h3>
                <p>{current.note}</p>
                <span className="stack__spec">
                  4% BUTTERFAT · CHURNED {current.churn}
                </span>
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
