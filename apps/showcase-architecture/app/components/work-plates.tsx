"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const plates = [
  {
    number: "01",
    title: "East elevation",
    meta: "1:200 / CLOTH HALL",
    caption: "South bay, intact brick piers. New roof lights sit behind the parapet.",
    kind: "elevation",
  },
  {
    number: "02",
    title: "Daylight study",
    meta: "09:00—17:00 / BASIN 7",
    caption: "Measured 14 March: direct light reaches the workfloor from 10:20 to 14:40.",
    kind: "daylight",
  },
  {
    number: "03",
    title: "Existing fabric",
    meta: "SURVEY / TIN WORKS",
    caption: "Load-bearing fabric marked in orange; everything else is later infill.",
    kind: "survey",
  },
];

function Drawing({ kind }: { kind: string }) {
  if (kind === "elevation") {
    return (
      <div className="draw draw--elevation">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index} />
        ))}
        <span className="draw__datum" />
        <span className="draw__mark" />
      </div>
    );
  }

  if (kind === "daylight") {
    const hours = [22, 30, 44, 62, 78, 88, 72, 54, 36, 20];
    return (
      <div className="draw draw--daylight">
        {hours.map((height, index) => (
          <span
            key={index}
            className={index === 5 ? "draw__bar is-peak" : "draw__bar"}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="draw draw--survey">
      {Array.from({ length: 12 }, (_, index) => (
        <span key={index} className={index === 7 ? "draw__cell is-kept" : "draw__cell"} />
      ))}
    </div>
  );
}

export function WorkPlates() {
  return (
    <div className="plates__grid">
      {plates.map((plate) => (
        <article className="plate" key={plate.number}>
          <div className="plate__head">
            <span>PLATE {plate.number}</span>
            <span>{plate.meta}</span>
          </div>

          <ImageReveal direction="up" className="plate__image" duration={1000}>
            <div className="plate__paper">
              <Parallax distance={70} className="plate__ghost">
                <span aria-hidden="true">{plate.number}</span>
              </Parallax>
              <Drawing kind={plate.kind} />
            </div>
          </ImageReveal>

          <div className="plate__foot">
            <h3>{plate.title}</h3>
            <p>{plate.caption}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
