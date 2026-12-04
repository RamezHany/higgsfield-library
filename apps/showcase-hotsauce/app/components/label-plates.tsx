import { ImageReveal } from "@higgsfield/motion";

const plates = [
  {
    number: "01",
    name: "GARDEN",
    shu: "12,000 SHU",
    detail: "Carrot · yellow onion · cayenne",
    batch: "LOT 01",
  },
  {
    number: "04",
    name: "FERMENT",
    shu: "220,000 SHU",
    detail: "Red jalapeño · garlic · 14 days",
    batch: "LOT 04",
  },
  {
    number: "07",
    name: "GHOST",
    shu: "700,000 SHU",
    detail: "Ghost pepper · black garlic",
    batch: "LOT 07",
  },
  {
    number: "08",
    name: "REAPER",
    shu: "1,000,000 SHU",
    detail: "Carolina reaper · no extracts",
    batch: "LOT 08",
  },
];

/** Four bottle-label plates, uncovered by alternating clip edges. */
export function LabelPlates() {
  return (
    <div className="plates__grid">
      {plates.map((plate, index) => (
        <ImageReveal
          key={plate.number}
          className="plates__cell"
          direction={index % 2 === 0 ? "up" : "right"}
          mode="scroll"
        >
          <article className="plate">
            <div className="plate__top">
              <span className="plate__brand">HEAT / 8</span>
              <span>{plate.batch}</span>
            </div>
            <h3 className="plate__name">{plate.name}</h3>
            <span className="plate__rule" aria-hidden="true" />
            <p className="plate__detail">{plate.detail}</p>
            <span className="plate__shu">{plate.shu}</span>
            <span className="plate__foot">{plate.number} / 08 · BOTTLED BY HAND</span>
          </article>
        </ImageReveal>
      ))}
    </div>
  );
}
