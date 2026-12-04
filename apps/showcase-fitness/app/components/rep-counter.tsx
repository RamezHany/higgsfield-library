"use client";

import { ScrollScrub } from "@higgsfield/motion";

const stations = [
  { no: "01", name: "Sled push", load: "12 m × 4" },
  { no: "02", name: "Barbell reps", load: "12 reps" },
  { no: "03", name: "Kettlebell", load: "16 reps" },
  { no: "04", name: "Row", load: "250 m" },
  { no: "05", name: "Rim raise", load: "10 reps" },
  { no: "06", name: "Box step", load: "12 each" },
  { no: "07", name: "Carry", load: "20 m" },
  { no: "08", name: "Finisher", load: "10 reps" },
] as const;

const totalReps = 96;

export function RepCounter() {
  return (
    <section className="counter" id="reps" aria-label="The rep count">
      <ScrollScrub className="counter__scroll" start="top" end="bottom">
        {(progress) => {
          const reps = Math.round(progress * totalReps);
          const active = Math.min(
            stations.length - 1,
            Math.floor(progress * stations.length),
          );

          return (
            <div className="counter__inner shell">
              <div className="counter__head">
                <div>
                  <span className="eyebrow">02 / The count</span>
                  <h2>Eight stations. Ninety-six reps.</h2>
                </div>
                <p>
                  The board counts the work as you scroll. Each station fills in
                  turn; nothing moves until the station before it is done. That
                  is the whole session in one line.
                </p>
              </div>

              <div className="counter__body">
                <div
                  className="counter__figure"
                  role="img"
                  aria-label={`${reps} of ${totalReps} reps completed`}
                >
                  <span className="counter__digits">
                    {String(reps).padStart(3, "0")}
                  </span>
                  <span className="counter__unit">REPS / 096</span>
                </div>

                <div className="counter__path">
                  <div className="counter__spine" aria-hidden="true">
                    <span style={{ width: `${progress * 100}%` }} />
                  </div>

                  <div className="counter__stations">
                    {stations.map((station, index) => {
                      const fill = Math.max(
                        0,
                        Math.min(1, progress * stations.length - index),
                      );

                      return (
                        <div
                          key={station.no}
                          className={`counter__station${
                            fill > 0 ? " is-on" : ""
                          }`}
                        >
                          <div className="counter__bar" aria-hidden="true">
                            <span
                              className="counter__bar-fill"
                              style={{ height: `${fill * 100}%` }}
                            />
                          </div>
                          <span className="counter__no">{station.no}</span>
                          <span className="counter__name">{station.name}</span>
                          <span className="counter__load">{station.load}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div
                    className="counter__marker"
                    style={{ left: `${progress * 100}%` }}
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="counter__foot">
                <span className="eyebrow">
                  {String(active + 1).padStart(2, "0")} / 08 · {stations[active].name}
                </span>
                <span className="eyebrow">Reps are counted out loud</span>
              </div>
            </div>
          );
        }}
      </ScrollScrub>
    </section>
  );
}
