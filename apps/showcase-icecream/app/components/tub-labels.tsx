import { ImageReveal } from "@higgsfield/motion";

const tubs = [
  {
    number: "01",
    name: "MILK & SALT",
    detail: "Sea salt, no flavouring.",
    churn: "06:00",
  },
  {
    number: "02",
    name: "RASPBERRY",
    detail: "18% ripened fruit.",
    churn: "06:00",
  },
  {
    number: "03",
    name: "PISTACHIO",
    detail: "Roasted in house.",
    churn: "14:00",
  },
  {
    number: "04",
    name: "BUTTERMILK",
    detail: "Cultured, sharp finish.",
    churn: "14:00",
  },
  {
    number: "05",
    name: "BITTER CHOCOLATE",
    detail: "72% cacao, ground cold.",
    churn: "14:00",
  },
];

/** Five tub plates, each uncovered by a clipped edge as it scrolls into view. */
export function TubLabels() {
  return (
    <div className="tubs__grid">
      {tubs.map((tub, index) => (
        <ImageReveal
          key={tub.number}
          className="tubs__cell"
          direction="up"
          mode="scroll"
          delay={index * 70}
        >
          <article className="tub">
            <span className="tub__lid" aria-hidden="true" />
            <div className="tub__body">
              <div className="tub__label">
                <div className="tub__top">
                  <span className="tub__brand">COLD / 5</span>
                  <span>{tub.number} / 05</span>
                </div>
                <h3 className="tub__name">{tub.name}</h3>
                <p className="tub__detail">{tub.detail}</p>
                <span className="tub__spec">4% BUTTERFAT · {tub.churn}</span>
              </div>
            </div>
            <span className="tub__foot" aria-hidden="true" />
          </article>
        </ImageReveal>
      ))}
    </div>
  );
}
