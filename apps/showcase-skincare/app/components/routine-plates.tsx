"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const products = [
  {
    index: "01",
    type: "SERUM",
    title: "The treatment.",
    copy:
      "Four drops of 10% niacinamide with panthenol, pressed into damp skin. Sixty seconds to absorb before anything else touches it.",
    meta: ["30 ML", "10% NIACINAMIDE", "BATCH 04-A"],
    art: "serum",
  },
  {
    index: "02",
    type: "CREAM",
    title: "The seal.",
    copy:
      "A pea-sized layer of 5% panthenol cream. It holds water in the skin without a film. Morning and night, after the serum.",
    meta: ["50 ML", "5% PANTHENOL", "BATCH 04-B"],
    art: "cream",
  },
  {
    index: "03",
    type: "MASK",
    title: "The reset.",
    copy:
      "A ten-minute layer of 2% beta-glucan twice a week. Recommended for the days when skin looks tight or has had too much sun.",
    meta: ["75 ML", "2% BETA-GLUCAN", "BATCH 04-C"],
    art: "mask",
  },
];

/** Three CSS-only product plates, uncovered as they enter the viewport. */
export function RoutinePlates() {
  return (
    <div className="plates">
      {products.map((product, index) => {
        const direction: "up" | "left" = index === 2 ? "left" : "up";

        return (
          <article className="plate" key={product.index}>
            <Parallax className="plate__drift" distance={60} reverse={index === 1}>
              <span aria-hidden="true">{product.index}</span>
            </Parallax>

            <ImageReveal
              className="plate__reveal"
              direction={direction}
              duration={900}
              delay={index * 100}
            >
              <div className={`plate__card plate__card--${product.art}`}>
                <div className="plate__top">
                  <span>
                    {product.index} / {product.type}
                  </span>
                  <span>SKIN / 04</span>
                </div>

                <div className="plate__art" aria-hidden="true">
                  {product.art === "serum" && (
                    <div className="vessel vessel--serum">
                      <span className="vessel__cap" />
                      <span className="vessel__neck" />
                      <span className="vessel__body">
                        <span className="vessel__label">
                          04
                          <br />
                          SERUM
                        </span>
                      </span>
                    </div>
                  )}

                  {product.art === "cream" && (
                    <div className="vessel vessel--cream">
                      <span className="vessel__lid" />
                      <span className="vessel__jar">
                        <span className="vessel__label">
                          04
                          <br />
                          CREAM
                        </span>
                      </span>
                    </div>
                  )}

                  {product.art === "mask" && (
                    <div className="vessel vessel--mask">
                      <span className="vessel__seal" />
                      <span className="vessel__sachet">
                        <span className="vessel__label">
                          04
                          <br />
                          MASK
                        </span>
                      </span>
                    </div>
                  )}
                </div>

                <div className="plate__meta">
                  {product.meta.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </ImageReveal>

            <h3 className="plate__title">{product.title}</h3>
            <p className="plate__copy">{product.copy}</p>
          </article>
        );
      })}
    </div>
  );
}
