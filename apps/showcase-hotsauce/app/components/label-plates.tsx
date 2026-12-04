import { ImageReveal, Reveal } from "@higgsfield/motion";
import { SauceBottle } from "./css-visuals";

/** The eight shelf blends, drawn as a clean 4 x 2 grid of contained bottles. */
const blends = [
  { number: "01", name: "GARDEN", shu: "12,000", detail: "Carrot · yellow onion · cayenne" },
  { number: "02", name: "SMOKED", shu: "48,000", detail: "Chipotle · tomato · black vinegar" },
  { number: "03", name: "CITRUS", shu: "110,000", detail: "Habanero · orange zest · coriander" },
  { number: "04", name: "FERMENT", shu: "220,000", detail: "Red jalapeño · garlic · 14 days" },
  { number: "05", name: "GREEN", shu: "350,000", detail: "Serrano · tomatillo · lime leaf" },
  { number: "06", name: "BIRD", shu: "520,000", detail: "Bird's eye · ginger · rice vinegar" },
  { number: "07", name: "GHOST", shu: "700,000", detail: "Ghost pepper · black garlic" },
  { number: "08", name: "REAPER", shu: "1,000,000", detail: "Carolina reaper · no extracts" },
];

export function LabelPlates() {
  return (
    <div className="blends__grid">
      {blends.map((blend, index) => (
        <Reveal
          as="article"
          key={blend.number}
          className="blend"
          variant="up"
          delay={index * 60}
        >
          <div className="blend__top">
            <span>NO. {blend.number} / 08</span>
            <span>LOT {blend.number}</span>
          </div>

          <div className="blend__art">
            <ImageReveal
              className="blend__reveal"
              direction="up"
              duration={750}
              delay={index * 40}
            >
              <SauceBottle
                name={blend.name}
                shu={blend.shu}
                lot={`LOT ${blend.number}`}
              />
            </ImageReveal>
          </div>

          <div className="blend__info">
            <h3 className="blend__name">{blend.name}</h3>
            <p className="blend__detail">{blend.detail}</p>
            <span className="blend__shu">{blend.shu} SHU</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
