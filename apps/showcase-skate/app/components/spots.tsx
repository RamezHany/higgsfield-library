"use client";

import { PinnedSection } from "@higgsfield/motion";

const SPOTS = [
  {
    num: "01",
    name: "LEDGE",
    kind: "Grind",
    detail: "18 cm coping, four metres long. Boardslide in, 50-50 out.",
    spec: "COPING / 18 CM",
  },
  {
    num: "02",
    name: "STAIR",
    kind: "Drop",
    detail: "Six steps, 1.2 m down. Jump it, land it, walk back up.",
    spec: "DROP / 1.2 M",
  },
  {
    num: "03",
    name: "BOWL",
    kind: "Transition",
    detail: "2.4 m deep with a 9 ft transition. Carry speed out of the line.",
    spec: "DEPTH / 2.4 M",
  },
];

export function Spots() {
  return (
    <PinnedSection className="spots" stageClassName="spots__stage" length="260vh">
      {(progress) => {
        const index = Math.min(2, Math.floor(progress * 3));
        const spot = SPOTS[index];

        return (
          <div className="spots__inner">
            <div className="spots__head">
              <p className="eyebrow">03 / Three places we skate</p>
              <span className="spots__counter">
                {spot.num} / 03
              </span>
            </div>

            <div
              className="spots__rail"
              style={{ transform: `translateX(-${progress * 200}%)` }}
            >
              {SPOTS.map((item) => (
                <div className="spots__panel" key={item.num}>
                  <div className="spot-art">
                    {item.num === "01" && (
                      <div className="spot-art__inner spot-art--ledge">
                        <span className="ledge__top" />
                        <span className="ledge__leg ledge__leg--a" />
                        <span className="ledge__leg ledge__leg--b" />
                        <span className="spot-art__tag">18 CM / 4 M</span>
                      </div>
                    )}
                    {item.num === "02" && (
                      <div className="spot-art__inner spot-art--stair">
                        {[1, 2, 3, 4, 5, 6].map((step) => (
                          <span
                            className="stair__step"
                            key={step}
                            style={{ height: `${step * 11}%` }}
                          />
                        ))}
                        <span className="spot-art__tag">06 STEPS / 1.2 M</span>
                      </div>
                    )}
                    {item.num === "03" && (
                      <div className="spot-art__inner spot-art--bowl">
                        <span className="bowl__rim" />
                        <span className="bowl__curve" />
                        <span className="spot-art__tag">2.4 M / 9 FT</span>
                      </div>
                    )}
                  </div>

                  <div className="spot-copy">
                    <span className="spot-copy__kind">{item.kind} — spot {item.num}</span>
                    <h2>{item.name}</h2>
                    <p>{item.detail}</p>
                    <span className="spot-copy__spec">{item.spec}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="spots__foot">
              <span className="spots__mark">CURB / 08</span>
              <div className="spots__progress">
                <i style={{ width: `${progress * 100}%` }} />
              </div>
              <span>{Math.round(progress * 100)}%</span>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
