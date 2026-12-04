"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const plates = [
  {
    number: "01",
    title: "Site / Kade 14",
    meta: "1:500 / ROTTERDAM",
    caption: "Boundary, right of light, and the retained brick spine. Buildable area 612 m².",
    kind: "site",
  },
  {
    number: "02",
    title: "Section / Typical floor",
    meta: "1:100 / BUILDING B",
    caption: "2.9 m clear height, core against the party wall, cross ventilation through the living room.",
    kind: "section",
  },
  {
    number: "03",
    title: "Elevation / Street face",
    meta: "1:200 / WEST FACE",
    caption: "Six bays kept. Three new openings, each 2.1 m wide, cut only where the survey allows.",
    kind: "elevation",
  },
];

function PlateArt({ kind }: { kind: string }) {
  if (kind === "site") {
    return (
      <div className="art art--site" aria-hidden="true">
        <div className="art__plot">
          <span className="art__line art__line--vertical" style={{ left: "30%" }} />
          <span className="art__line art__line--vertical" style={{ left: "68%" }} />
          <span className="art__line art__line--horizontal" style={{ top: "48%" }} />
          <span className="art__solid" />
          <span className="art__label art__label--top">N ↑</span>
          <span className="art__label art__label--bottom">WATER / WEST</span>
        </div>
      </div>
    );
  }

  if (kind === "section") {
    return (
      <div className="art art--section" aria-hidden="true">
        <div className="art__section">
          {[0, 1, 2, 3].map((index) => (
            <span key={index} className="art__line art__line--horizontal" style={{ top: `${index * 30}%` }} />
          ))}
          <span className="art__core" />
          <span className="art__label art__label--top">+8.70</span>
          <span className="art__label art__label--bottom">±0.00</span>
        </div>
      </div>
    );
  }

  return (
    <div className="art art--elevation" aria-hidden="true">
      <div className="art__facade">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index} className="art__bay" />
        ))}
        <span className="art__line art__line--horizontal" style={{ top: "52%" }} />
        <span className="art__solid" />
        <span className="art__label art__label--bottom">STREET / 42.8 M</span>
      </div>
    </div>
  );
}

export function PlanPlates() {
  return (
    <div className="sheets__grid">
      {plates.map((plate) => (
        <article className="sheet" key={plate.number}>
          <div className="sheet__head">
            <span>PLATE {plate.number}</span>
            <span>{plate.meta}</span>
          </div>

          <ImageReveal className="sheet__reveal" direction="up" duration={950}>
            <div className="sheet__paper">
              <Parallax distance={56} className="sheet__ghost">
                <span aria-hidden="true">{plate.number}</span>
              </Parallax>
              <PlateArt kind={plate.kind} />
              <span className="sheet__stamp">SURVEY / 2025</span>
            </div>
          </ImageReveal>

          <div className="sheet__foot">
            <h3>{plate.title}</h3>
            <p>{plate.caption}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
