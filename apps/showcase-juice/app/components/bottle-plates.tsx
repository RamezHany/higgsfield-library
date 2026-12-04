import { ImageReveal, Reveal } from "@higgsfield/motion";
import { Produce } from "./css-produce";

type Tone = "orange" | "paper" | "ink";

type Bottle = {
  number: string;
  name: string;
  kind: "citrus" | "ginger" | "green";
  subtitle: string;
  note: string;
  tone: Tone;
  direction: "up" | "left" | "right";
};

const bottles: Bottle[] = [
  {
    number: "01",
    name: "CITRUS",
    kind: "citrus",
    subtitle: "ORANGE · LEMON · GINGER",
    note: "The one we reach for before the coffee is ready.",
    tone: "orange",
    direction: "up",
  },
  {
    number: "02",
    name: "GINGER",
    kind: "ginger",
    subtitle: "APPLE · GINGER · LEMON",
    note: "A slow heat that stays after the bottle is empty.",
    tone: "paper",
    direction: "left",
  },
  {
    number: "03",
    name: "GREEN",
    kind: "green",
    subtitle: "APPLE · CUCUMBER · LIME",
    note: "The least sweet thing we make, on purpose.",
    tone: "ink",
    direction: "right",
  },
];

export function BottlePlates() {
  return (
    <div className="bottles">
      {bottles.map((bottle, index) => (
        <article className="bottle-plate" key={bottle.number}>
          <ImageReveal
            className="bottle-plate__window"
            direction={bottle.direction}
            duration={1000}
            delay={index * 80}
          >
            <div className={`bottle-plate__scene bottle-plate__scene--${bottle.number}`}>
              <span className="bottle-plate__index">LABEL {bottle.number} / 03</span>
              <Produce kind={bottle.kind} className="bottle-plate__produce" />
              <div className={`bottle bottle--${bottle.tone}`}>
                <span className="bottle__cap" />
                <span className="bottle__neck" />
                <div className="bottle__body">
                  <div className="bottle__label">
                    <span className="bottle__no">PULP / {bottle.number}</span>
                    <strong>{bottle.name}</strong>
                    <span className="bottle__subtitle">{bottle.subtitle}</span>
                    <span className="bottle__bar">100% FRUIT · 300 ML</span>
                  </div>
                </div>
              </div>
              <span className="bottle-plate__stamp">BOTTLED WITHIN THE HOUR</span>
            </div>
          </ImageReveal>
          <Reveal as="div" className="bottle-plate__caption" variant="up" delay={index * 90}>
            <span className="bottle-plate__title">
              {bottle.number} — {bottle.name}
            </span>
            <p>{bottle.subtitle}</p>
            <span>{bottle.note}</span>
          </Reveal>
        </article>
      ))}
    </div>
  );
}
