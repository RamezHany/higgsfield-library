"use client";

import { ScrollScrub } from "@higgsfield/motion";

const stations = [
  { no: "01", name: "Sled push", load: "12 m × 4", icon: "sled" },
  { no: "02", name: "Barbell reps", load: "12 reps", icon: "barbell" },
  { no: "03", name: "Kettlebell", load: "16 reps", icon: "kettlebell" },
  { no: "04", name: "Row", load: "250 m", icon: "rower" },
  { no: "05", name: "Rim raise", load: "10 reps", icon: "rim" },
  { no: "06", name: "Box step", load: "12 each", icon: "box" },
  { no: "07", name: "Carry", load: "20 m", icon: "carry" },
  { no: "08", name: "Finisher", load: "10 reps", icon: "clock" },
] as const;

const totalReps = 96;

/** Filled exercise pictograms — readable before and after the bay turns orange. */
function StationIcon({ kind }: { kind: (typeof stations)[number]["icon"] }) {
  const common = {
    viewBox: "0 0 48 48",
    className: "floor-svg",
    "aria-hidden": true,
  } as const;

  if (kind === "sled") {
    return (
      <svg {...common}>
        <rect className="icon-plate" x="2" y="2" width="44" height="44" rx="2" />
        <path className="icon-body" d="M10 30h26l-3.5 8H13.5z" />
        <path className="icon-body" d="M14 30v-6h11v6z" />
        <path className="icon-hot" d="M25 24l6-7h5v3h-3.5l-5 5.5z" />
        <rect className="icon-hot" x="9" y="37" width="4" height="5" />
        <rect className="icon-hot" x="35" y="37" width="4" height="5" />
      </svg>
    );
  }
  if (kind === "barbell") {
    return (
      <svg {...common}>
        <rect className="icon-plate" x="2" y="2" width="44" height="44" rx="2" />
        <rect className="icon-body" x="8" y="22" width="32" height="4" rx="1" />
        <rect className="icon-body" x="10" y="16" width="4" height="16" />
        <rect className="icon-body" x="15" y="17" width="3" height="14" />
        <rect className="icon-body" x="30" y="17" width="3" height="14" />
        <rect className="icon-body" x="34" y="16" width="4" height="16" />
        <path className="icon-hot" d="M22 8h4v8h-4z" />
      </svg>
    );
  }
  if (kind === "kettlebell") {
    return (
      <svg {...common}>
        <rect className="icon-plate" x="2" y="2" width="44" height="44" rx="2" />
        <path
          className="icon-body"
          d="M17 20c0-5 3.5-8 7-8s7 3 7 8v2h2.5c2 0 3.5 1.5 4 3.5l2 12c.6 3.5-1.8 6.5-5.4 6.5H15c-3.6 0-6-3-5.4-6.5l2-12c.5-2 2-3.5 4-3.5H17z"
        />
        <path className="icon-hot" d="M19 20a5 5 0 0 1 10 0v1H19z" />
      </svg>
    );
  }
  if (kind === "rower") {
    return (
      <svg {...common}>
        <rect className="icon-plate" x="2" y="2" width="44" height="44" rx="2" />
        <circle className="icon-body" cx="12" cy="30" r="7" />
        <circle className="icon-hot" cx="12" cy="30" r="2.5" />
        <rect className="icon-body" x="18" y="28" width="20" height="4" rx="1" />
        <path className="icon-hot" d="M22 28l5-9h8v3h-5.5l-4 6z" />
        <rect className="icon-body" x="34" y="19" width="3" height="8" />
      </svg>
    );
  }
  if (kind === "rim") {
    return (
      <svg {...common}>
        <rect className="icon-plate" x="2" y="2" width="44" height="44" rx="2" />
        <circle className="icon-body" cx="24" cy="26" r="12" />
        <circle className="icon-plate" cx="24" cy="26" r="7" />
        <rect className="icon-hot" x="17" y="8" width="3" height="8" />
        <rect className="icon-hot" x="28" y="8" width="3" height="8" />
        <rect className="icon-body" x="16" y="8" width="16" height="3" />
        <path className="icon-hot" d="M22 38h4v6h-4z" />
      </svg>
    );
  }
  if (kind === "box") {
    return (
      <svg {...common}>
        <rect className="icon-plate" x="2" y="2" width="44" height="44" rx="2" />
        <path className="icon-body" d="M8 38h32v-10H8z" />
        <path className="icon-body" d="M11 28V18h26v10z" />
        <path className="icon-hot" d="M20 18V8h16v10z" />
        <path className="icon-hot" d="M22 5h4v5h-4z" />
      </svg>
    );
  }
  if (kind === "carry") {
    return (
      <svg {...common}>
        <rect className="icon-plate" x="2" y="2" width="44" height="44" rx="2" />
        <rect className="icon-body" x="8" y="18" width="3" height="12" />
        <rect className="icon-body" x="13" y="18" width="3" height="12" />
        <rect className="icon-body" x="18" y="18" width="3" height="12" />
        <rect className="icon-body" x="8" y="18" width="13" height="3" />
        <rect className="icon-body" x="8" y="27" width="13" height="3" />
        <rect className="icon-body" x="27" y="18" width="3" height="12" />
        <rect className="icon-body" x="32" y="18" width="3" height="12" />
        <rect className="icon-body" x="37" y="18" width="3" height="12" />
        <rect className="icon-body" x="27" y="18" width="13" height="3" />
        <rect className="icon-body" x="27" y="27" width="13" height="3" />
        <rect className="icon-hot" x="20" y="22" width="8" height="3" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect className="icon-plate" x="2" y="2" width="44" height="44" rx="2" />
      <circle className="icon-body" cx="24" cy="26" r="13" />
      <circle className="icon-plate" cx="24" cy="26" r="9" />
      <path className="icon-hot" d="M24 26l7-8h3l-8 10h-2z" />
      <circle className="icon-hot" cx="24" cy="26" r="2.5" />
      <rect className="icon-body" x="20" y="5" width="8" height="4" />
    </svg>
  );
}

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
                            <span className="counter__icon">
                              <StationIcon kind={station.icon} />
                            </span>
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
