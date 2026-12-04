"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const covers = [
  {
    number: "01",
    title: "THE LONG FIELD",
    author: "A. MARLOWE",
    descriptor: "ESSAYS FROM THE EDGE OF THE CITY",
    format: "PAPERBACK / 224 PP / £12",
    note: "Fourteen essays written on the walk home. We have sold this one since the first week and still hand-sell it by the second chapter.",
    art: "field",
  },
  {
    number: "02",
    title: "NIGHT SHIFT",
    author: "R. OKONKWO",
    descriptor: "POEMS",
    format: "HARDBACK / 96 PP / £16",
    note: "A pressing run of five hundred, sewn by hand. The poet reads here on Thursday 19:00, with half the room given to new voices.",
    art: "night",
  },
  {
    number: "03",
    title: "INDEX OF SMALL THINGS",
    author: "H. VALE",
    descriptor: "A CATALOGUE OF ORDINARY OBJECTS",
    format: "CLOTH / 312 PP / £24",
    note: "A book about drawer handles, bus tickets and other things nobody catalogues. It changes how you walk through a kitchen.",
    art: "index",
  },
];

const directions = ["up", "right", "left"] as const;

/** Three covers drawn with type, borders and flat fills, revealed one at a time. */
export function CoverPlates() {
  return (
    <div className="covers__wrap">
      <Parallax className="covers__ghost" distance={120}>
        <span aria-hidden="true">M</span>
      </Parallax>

      <div className="covers__grid">
        {covers.map((cover, index) => (
          <article className="cover-plate" key={cover.number}>
            <ImageReveal
              className="cover-plate__reveal"
              direction={directions[index]}
              duration={900}
              delay={index * 100}
            >
              <div className={`cover cover--${cover.art}`}>
                <div className="cover__top">
                  <span>MARGIN / {cover.number}</span>
                  <span>EDITION</span>
                </div>

                {cover.art === "field" && (
                  <div className="cover__body cover__body--field" aria-hidden="true">
                    <span className="cover__square" />
                    <span className="cover__rule" />
                    <span className="cover__title">{cover.title}</span>
                    <span className="cover__descriptor">{cover.descriptor}</span>
                  </div>
                )}

                {cover.art === "night" && (
                  <div className="cover__body cover__body--night" aria-hidden="true">
                    <span className="cover__monogram">NS</span>
                    <span className="cover__bar" />
                    <span className="cover__title">{cover.title}</span>
                    <span className="cover__descriptor">{cover.descriptor}</span>
                  </div>
                )}

                {cover.art === "index" && (
                  <div className="cover__body cover__body--index" aria-hidden="true">
                    <span className="cover__gridmark">
                      {Array.from({ length: 16 }, (_, cell) => (
                        <i className={cell === 6 ? "is-red" : undefined} key={cell} />
                      ))}
                    </span>
                    <span className="cover__title">{cover.title}</span>
                    <span className="cover__descriptor">{cover.descriptor}</span>
                  </div>
                )}

                <div className="cover__foot">
                  <span>{cover.author}</span>
                  <span>{cover.format}</span>
                </div>
              </div>
            </ImageReveal>

            <div className="cover-plate__caption">
              <span>{cover.number} / ON THE TABLE</span>
              <p>{cover.note}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
