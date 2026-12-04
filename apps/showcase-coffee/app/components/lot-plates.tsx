"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const lots = [
  {
    index: "01",
    name: "KIENI",
    origin: "NYERI, KENYA",
    process: "WASHED / SL28, SL34",
    altitude: "1,800 M",
    date: "ROASTED 18.04",
    line: "BLACKCURRANT / CANE SUGAR",
    variant: "light",
  },
  {
    index: "02",
    name: "LA SOLEDAD",
    origin: "HUILA, COLOMBIA",
    process: "HONEY / CATURRA",
    altitude: "1,750 M",
    date: "ROASTED 21.04",
    line: "RED APPLE / CACAO NIB",
    variant: "dark",
  },
  {
    index: "03",
    name: "GUJI HALO",
    origin: "GUJI, ETHIOPIA",
    process: "NATURAL / 74110, 74112",
    altitude: "2,050 M",
    date: "ROASTED 24.04",
    line: "BLUEBERRY / DARK HONEY",
    variant: "rust",
  },
];

export function LotPlates() {
  return (
    <div className="lots__grid">
      {lots.map((lot) => (
        <article className="lot" key={lot.index}>
          <Parallax distance={48} className="lot__index">
            <span aria-hidden="true">{lot.index}</span>
          </Parallax>

          <ImageReveal direction="right" className="lot__reveal" duration={950}>
            <div className={`bag bag--${lot.variant}`}>
              <span className="bag__fold" aria-hidden="true" />
              <div className="bag__label">
                <span className="bag__brand">SLOW BURN</span>
                <span className="bag__name">{lot.name}</span>
                <span className="bag__origin">{lot.origin}</span>
                <span className="bag__process">{lot.process}</span>
                <span className="bag__band" aria-hidden="true" />
                <span className="bag__alt">{lot.altitude}</span>
                <span className="bag__date">{lot.date}</span>
              </div>
            </div>
          </ImageReveal>

          <p className="lot__line">{lot.line}</p>
        </article>
      ))}
    </div>
  );
}
