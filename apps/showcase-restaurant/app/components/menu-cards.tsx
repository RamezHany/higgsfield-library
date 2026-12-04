"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const cards = [
  {
    number: "00",
    kicker: "At the counter",
    title: "Rye & Pear",
    detail: "Rye, poached pear, smoked salt. Served standing before the room sits down.",
    kind: "glass",
  },
  {
    number: "01—03",
    kicker: "First / three cold courses",
    title: "Cold Start",
    detail: "Oyster and green apple; beetroot with horseradish; seaweed butter on sourdough.",
    kind: "dots",
  },
  {
    number: "04—08",
    kicker: "Main / five hot courses",
    title: "Heat & Earth",
    detail: "Aged duck, turnip, black garlic. Turbot, brown butter. Aged cheese, quince.",
    kind: "bars",
  },
  {
    number: "09",
    kicker: "The last course",
    title: "Buckwheat & Cherry",
    detail: "Buckwheat, cultured cream, sour cherry. Nothing follows it but the door.",
    kind: "rings",
  },
];

function CardArt({ kind }: { kind: string }) {
  if (kind === "glass") {
    return (
      <div className="card__art card__art--glass" aria-hidden="true">
        <span className="card__rim" />
        <span className="card__glass" />
        <span className="card__stem" />
        <span className="card__fruit" />
      </div>
    );
  }

  if (kind === "dots") {
    return (
      <div className="card__art card__art--dots" aria-hidden="true">
        <span className="card__ring" />
        <span className="card__dot card__dot--one" />
        <span className="card__dot card__dot--two" />
        <span className="card__dot card__dot--three is-accent" />
      </div>
    );
  }

  if (kind === "bars") {
    return (
      <div className="card__art card__art--bars" aria-hidden="true">
        <span className="card__ring" />
        <span className="card__bar card__bar--one" />
        <span className="card__bar card__bar--two" />
        <span className="card__bar card__bar--three is-accent" />
      </div>
    );
  }

  return (
    <div className="card__art card__art--rings" aria-hidden="true">
      <span className="card__ring" />
      <span className="card__ring card__ring--inner" />
      <span className="card__dot card__dot--one is-accent" />
      <span className="card__dot card__dot--two" />
      <span className="card__dot card__dot--three" />
    </div>
  );
}

export function MenuCards() {
  return (
    <div className="menu__grid">
      {cards.map((card, index) => (
        <article className="card" key={card.number}>
          <div className="card__head">
            <span>{card.kicker}</span>
            <span>{card.number}</span>
          </div>

          <ImageReveal
            className="card__reveal"
            direction={index % 2 === 0 ? "up" : "right"}
            duration={950}
          >
            <div className="card__paper">
              <Parallax distance={62} className="card__ghost">
                <span aria-hidden="true">{card.number}</span>
              </Parallax>
              <CardArt kind={card.kind} />
              <span className="card__stamp">NINE / SEASONAL</span>
            </div>
          </ImageReveal>

          <div className="card__foot">
            <h3>{card.title}</h3>
            <p>{card.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
