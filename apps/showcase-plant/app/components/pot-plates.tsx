import { ImageReveal, Reveal } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { Leaf, type LeafTone } from "./leaf";

type Sprig = {
  tilt: number;
  length: string;
  size: string;
  tone: LeafTone;
};

type Plate = {
  number: string;
  title: string;
  plant: string;
  nursery: string;
  light: string;
  water: string;
  direction: "up" | "right";
  sprigs: Sprig[];
};

const plates: Plate[] = [
  {
    number: "01",
    title: "The sill",
    plant: "Pothos",
    nursery: "Fern Hollow",
    light: "North window",
    water: "Every 10 days",
    direction: "up",
    sprigs: [
      { tilt: -36, length: "52%", size: "clamp(36px, 4vw, 58px)", tone: "accent" },
      { tilt: -9, length: "70%", size: "clamp(38px, 4.4vw, 64px)", tone: "ink" },
      { tilt: 25, length: "58%", size: "clamp(34px, 3.8vw, 54px)", tone: "pale" },
    ],
  },
  {
    number: "02",
    title: "The floor",
    plant: "Ficus lyrata",
    nursery: "Yard Gate",
    light: "Two metres from glass",
    water: "Once a week",
    direction: "right",
    sprigs: [
      { tilt: -28, length: "78%", size: "clamp(40px, 4.6vw, 68px)", tone: "ink" },
      { tilt: 3, length: "92%", size: "clamp(44px, 5vw, 74px)", tone: "accent" },
      { tilt: 33, length: "74%", size: "clamp(38px, 4.4vw, 62px)", tone: "pale" },
    ],
  },
  {
    number: "03",
    title: "The desk",
    plant: "Sansevieria",
    nursery: "Quarry Green",
    light: "Low, steady light",
    water: "Every 14 days",
    direction: "up",
    sprigs: [
      { tilt: -22, length: "66%", size: "clamp(34px, 3.8vw, 54px)", tone: "pale" },
      { tilt: 2, length: "84%", size: "clamp(36px, 4.2vw, 60px)", tone: "accent" },
      { tilt: 27, length: "62%", size: "clamp(32px, 3.6vw, 50px)", tone: "ink" },
    ],
  },
];

function PlateScene({ plate }: { plate: Plate }) {
  return (
    <div className={`plate__scene plate__scene--${plate.number}`}>
      <span className="plate__index">PLATE {plate.number} / 03</span>
      <div className="plate__pot" aria-hidden="true">
        {plate.sprigs.map((sprig, index) => (
          <span
            className="plate__sprig"
            key={index}
            style={
              {
                "--tilt": `${sprig.tilt}deg`,
                "--counter": `${-sprig.tilt}deg`,
                "--length": sprig.length,
                "--size": sprig.size,
              } as CSSProperties
            }
          >
            <Leaf tone={sprig.tone} />
          </span>
        ))}
        <span className="plate__potbody" />
      </div>
      <span className="plate__stamp">LEAF / 02 · BRISTOL</span>
    </div>
  );
}

export function PotPlates() {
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
            <p>{plate.plant}</p>
            <span className="plate__caption-note">
              {plate.nursery} · {plate.light} · {plate.water}
            </span>
          </Reveal>
        </article>
      ))}
    </div>
  );
}
