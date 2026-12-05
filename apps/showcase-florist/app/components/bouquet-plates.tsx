import { ImageReveal, Reveal } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { Flower, Stem } from "./flower";

type Tone = "paper" | "ink" | "accent" | "outline";

type Sprig = {
  left: string;
  height: string;
  rotate: number;
  size: string;
  tone: Tone;
  petals: number;
};

type Plate = {
  number: string;
  title: string;
  recipe: string;
  note: string;
  direction: "up" | "right";
  sprigs: Sprig[];
};

const plates: Plate[] = [
  {
    number: "01",
    title: "The table",
    recipe: "Ranunculus · hellebore · seeded eucalyptus",
    note: "Low, wide, and cut short enough to see across.",
    direction: "up",
    sprigs: [
      { left: "22%", height: "48%", rotate: -24, size: "30%", tone: "accent", petals: 7 },
      { left: "38%", height: "64%", rotate: -8, size: "27%", tone: "paper", petals: 5 },
      { left: "55%", height: "58%", rotate: 11, size: "25%", tone: "ink", petals: 6 },
      { left: "71%", height: "44%", rotate: 26, size: "23%", tone: "outline", petals: 8 },
    ],
  },
  {
    number: "02",
    title: "The doorway",
    recipe: "Tulip · aster · curly willow",
    note: "Tall enough to greet you before you are inside.",
    direction: "right",
    sprigs: [
      { left: "29%", height: "72%", rotate: -12, size: "22%", tone: "ink", petals: 6 },
      { left: "44%", height: "86%", rotate: -2, size: "25%", tone: "paper", petals: 6 },
      { left: "59%", height: "77%", rotate: 9, size: "21%", tone: "accent", petals: 5 },
      { left: "74%", height: "62%", rotate: 21, size: "19%", tone: "outline", petals: 8 },
    ],
  },
  {
    number: "03",
    title: "The hand",
    recipe: "Aster · ranunculus · ruscus",
    note: "Small, dense, and tied to carry in one hand.",
    direction: "up",
    sprigs: [
      { left: "30%", height: "50%", rotate: -20, size: "26%", tone: "outline", petals: 8 },
      { left: "45%", height: "66%", rotate: -5, size: "29%", tone: "accent", petals: 7 },
      { left: "60%", height: "55%", rotate: 14, size: "27%", tone: "paper", petals: 5 },
      { left: "72%", height: "42%", rotate: 28, size: "22%", tone: "ink", petals: 6 },
    ],
  },
];

function PlateScene({ plate }: { plate: Plate }) {
  return (
    <div className={`plate__scene plate__scene--${plate.number}`}>
      <span className="plate__index">PLATE {plate.number} / 03</span>
      <div className="plate__bouquet" aria-hidden="true">
        {plate.sprigs.map((sprig, index) => (
          <span
            className="plate__sprig"
            key={index}
            style={
              {
                "--left": sprig.left,
                "--height": sprig.height,
                "--rotate": `${sprig.rotate}deg`,
                "--size": sprig.size,
              } as CSSProperties
            }
          >
            <Stem bend={sprig.rotate / 3} leaves={index % 2 === 0} />
            <Flower tone={sprig.tone} petals={sprig.petals} />
          </span>
        ))}
        <span className="plate__wrap" />
      </div>
      <span className="plate__stamp">STEM / 05 · PORTLAND, OR</span>
    </div>
  );
}

export function BouquetPlates() {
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
          <Reveal as="div" className="plate__caption" variant="up" delay={index * 80} threshold={0.08}>
            <span className="plate__caption-title">
              {plate.number} — {plate.title}
            </span>
            <p>{plate.recipe}</p>
            <span className="plate__caption-note">{plate.note}</span>
          </Reveal>
        </article>
      ))}
    </div>
  );
}
