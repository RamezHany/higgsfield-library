"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const cases = [
  {
    number: "01",
    discipline: "IDENTITY / 2024",
    title: "A language for the water.",
    caption: "Maritime research institute. One wordmark, two alphabets, 42 signage types, tested on a moving deck.",
    art: "mark",
    direction: "up" as const,
  },
  {
    number: "02",
    discipline: "EDITORIAL / 2023",
    title: "280 pages, one argument.",
    caption: "Annual index for a design foundation. Fourteen contributors, one running footer, no chapter openings.",
    art: "index",
    direction: "right" as const,
  },
  {
    number: "03",
    discipline: "ENVIRONMENT / 2025",
    title: "Eleven rooms, three languages.",
    caption: "Exhibition wayfinding in a former print hall. Drawn at full scale and checked on site over sixty days.",
    art: "route",
    direction: "up" as const,
  },
];

function PlateArt({ kind }: { kind: string }) {
  if (kind === "mark") {
    return (
      <div className="art art--mark">
        <span className="art__monogram">H/L</span>
        <span className="art__baseline" />
        <div className="art__chips" aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (kind === "index") {
    return (
      <div className="art art--index">
        <span className="art__number">280</span>
        <div className="art__lines" aria-hidden="true">
          {Array.from({ length: 10 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="art art--route">
      <div className="art__rooms" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} className={index === 7 ? "is-open" : undefined} />
        ))}
      </div>
      <span className="art__pointer" aria-hidden="true">
        →
      </span>
    </div>
  );
}

/** Case-study plates drawn with type, rules and solid blocks only. */
export function CasePlates() {
  return (
    <div className="cases__grid">
      {cases.map((item) => (
        <article className="case" key={item.number}>
          <div className="case__head">
            <span>CASE {item.number}</span>
            <span>{item.discipline}</span>
          </div>

          <ImageReveal className="case__window" direction={item.direction} duration={1000}>
            <div className="case__sheet">
              <Parallax distance={64} className="case__ghost">
                <span aria-hidden="true">{item.number}</span>
              </Parallax>
              <PlateArt kind={item.art} />
            </div>
          </ImageReveal>

          <div className="case__foot">
            <h3>{item.title}</h3>
            <p>{item.caption}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
