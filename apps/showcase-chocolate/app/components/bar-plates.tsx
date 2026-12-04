import { ImageReveal, Reveal } from "@higgsfield/motion";
import { Bar } from "./bar";

type Art = "snap" | "conche" | "wrap";

type Plate = {
  number: string;
  title: string;
  copy: string;
  meta: string;
  art: Art;
  direction: "up" | "right";
};

const plates: Plate[] = [
  {
    number: "01",
    title: "The snap",
    copy: "Twelve scored pieces to a bar. Break one and the rest keeps its line.",
    meta: "70% HUILA · 12 PIECES",
    art: "snap",
    direction: "up",
  },
  {
    number: "02",
    title: "The conche",
    copy: "Nine days of slow stirring at low warmth. The sharp edges go; the fruit stays.",
    meta: "9 DAYS · CONTINUOUS STIRRING",
    art: "conche",
    direction: "right",
  },
  {
    number: "03",
    title: "The wrap",
    copy: "Twelve bars to a batch, folded and labelled by hand. When they are gone, we make the next batch.",
    meta: "12 BARS · BATCH NO. 70",
    art: "wrap",
    direction: "up",
  },
];

function PlateScene({ plate }: { plate: Plate }) {
  return (
    <div className={`plate__scene plate__scene--${plate.art}`}>
      <span className="plate__index">PLATE {plate.number} / 03</span>
      <div className="plate__art" aria-hidden="true">
        {plate.art === "snap" && (
          <span className="art__snap">
            <Bar />
          </span>
        )}
        {plate.art === "conche" && (
          <span className="art__conche">
            <span className="art__conche-arm" />
            <span className="art__conche-core" />
          </span>
        )}
        {plate.art === "wrap" && (
          <span className="art__wrap">
            <span className="art__wrap-band" />
            <span className="art__wrap-type">70 / HUILA</span>
          </span>
        )}
      </div>
      <span className="plate__stamp">CACAO / 70 · HUILA</span>
    </div>
  );
}

export function BarPlates() {
  return (
    <div className="plates">
      {plates.map((plate, index) => (
        <article className="plate" key={plate.number}>
          <ImageReveal
            className="plate__window"
            direction={plate.direction}
            duration={1050}
            delay={index * 90}
          >
            <PlateScene plate={plate} />
          </ImageReveal>
          <Reveal as="div" className="plate__caption" variant="up" delay={index * 80}>
            <span className="plate__caption-title">
              {plate.number} — {plate.title}
            </span>
            <p>{plate.copy}</p>
            <span className="plate__caption-note">{plate.meta}</span>
          </Reveal>
        </article>
      ))}
    </div>
  );
}
