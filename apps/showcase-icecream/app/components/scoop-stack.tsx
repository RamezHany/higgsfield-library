"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { Cone } from "./cone";
import { Scoop, type ScoopFlavour } from "./scoop";

const flavours: {
  number: string;
  name: string;
  note: string;
  churn: string;
  flavour: ScoopFlavour;
}[] = [
  {
    number: "01",
    name: "MILK & SALT",
    note: "Cream, sea salt, nothing else. The one we judge every batch against.",
    churn: "06:00",
    flavour: "milk",
  },
  {
    number: "02",
    name: "RASPBERRY",
    note: "Sourdough-ripened fruit folded through the base at 18 per cent.",
    churn: "06:00",
    flavour: "raspberry",
  },
  {
    number: "03",
    name: "PISTACHIO",
    note: "Roasted in house, ground to a coarse paste, never a powder.",
    churn: "14:00",
    flavour: "pistachio",
  },
  {
    number: "04",
    name: "BUTTERMILK",
    note: "Cultured for a sharp, clean finish that cuts the fat.",
    churn: "14:00",
    flavour: "buttermilk",
  },
  {
    number: "05",
    name: "BITTER CHOCOLATE",
    note: "Seventy-two per cent cacao, ground cold and worked in by hand.",
    churn: "14:00",
    flavour: "chocolate",
  },
];

/** Five filled scoops drop onto the waffle cone as the pinned section progresses. */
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
          /* Hide outgoing flavour copy until the next scoop is decisively active. */
          const cross = Math.abs(fill - active);
          const readoutOpacity = cross > 0.42 ? 0 : 1 - cross / 0.42;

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
                <Cone className="stack__cone" clipId="stack-cone-clip" />
                {flavours.map((flavour, index) => {
                  const layer = Math.max(0, Math.min(1, fill - index + 1));
                  const style = {
                    bottom: `${7.2 + index * 2.6}rem`,
                    opacity: layer,
                    transform: `translate3d(-50%, ${(1 - layer) * 9}rem, 0) scale(${0.68 + 0.32 * layer})`,
                  } as CSSProperties;

                  return (
                    <Scoop
                      key={flavour.number}
                      flavour={flavour.flavour}
                      className="stack__layer"
                      style={style}
                    />
                  );
                })}
                <span className="stack__plate" />
              </div>

              <div
                className="stack__readout"
                key={current.number}
                style={{ opacity: readoutOpacity }}
              >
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
