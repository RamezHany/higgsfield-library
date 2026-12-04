"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const PLATES = [
  {
    no: "01",
    name: "The Wrap Shirt",
    note: "Opens flat at the side. 190 gsm organic interlock, flatlocked seams, shoulder snaps.",
    art: "wrap",
    direction: "up" as const,
  },
  {
    no: "02",
    name: "The Footed Trouser",
    note: "Wider gusset, integrated feet, reinforced knees. Organic jersey, 2×2 rib at the ankle.",
    art: "trouser",
    direction: "left" as const,
  },
  {
    no: "03",
    name: "The Sleep Sack",
    note: "2.5 TOG organic cotton fill with a two-way zip for changes that cannot wait.",
    art: "sack",
    direction: "up" as const,
  },
  {
    no: "04",
    name: "The Folded Blanket",
    note: "One layer of organic cotton jersey, bound edge, 70 × 90 cm. It gets softer with every wash.",
    art: "blanket",
    direction: "right" as const,
  },
];

export function LayettePlates() {
  return (
    <section className="layette" id="layette">
      <div className="wrap">
        <div className="section-head section-head--split">
          <span className="eyebrow">02 / Layette plates</span>
          <h2 className="section-title">Four pieces, cut from one certified cloth.</h2>
        </div>

        <div className="layette__grid">
          {PLATES.map((plate, index) => (
            <Parallax
              className="layette__cell"
              key={plate.no}
              distance={index % 2 === 0 ? 80 : 120}
              reverse={index % 2 === 1}
            >
              <ImageReveal
                className="plate"
                direction={plate.direction}
                duration={1000}
                delay={(index % 2) * 110}
              >
                <figure className="plate__inner">
                  <div className={`plate__art plate__art--${plate.art}`} aria-hidden="true">
                    <span className="plate__index">{plate.no} / 04</span>
                    <span className="plate__shape" />
                    <span className="plate__seal" />
                  </div>
                  <figcaption className="plate__meta">
                    <h3>{plate.name}</h3>
                    <p>{plate.note}</p>
                  </figcaption>
                </figure>
              </ImageReveal>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}
