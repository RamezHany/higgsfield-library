"use client";

import { ScrollScrub } from "@higgsfield/motion";
import type { CSSProperties } from "react";
import { SeatStamp } from "./art";

const departures = [
  { city: "Reykjavík", date: "06—11 FEB 2026", days: "06 days", seats: "08 seats", guide: "Sigrídur + Tom" },
  { city: "Lisbon", date: "17—21 APR 2026", days: "05 days", seats: "08 seats", guide: "Inês + Tom" },
  { city: "Kyoto", date: "09—15 NOV 2026", days: "07 days", seats: "08 seats", guide: "Aiko + Tom" },
];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function DepartureBoard() {
  return (
    <ScrollScrub className="departures__scrub" start="enter" end="exit">
      {(progress) => (
        <div className="departures__stage">
          <div className="departures__head">
            <span className="eyebrow">04 / Departures</span>
            <span className="departures__count">
              {String(Math.min(departures.length, 1 + Math.floor(progress * departures.length))).padStart(2, "0")} / 12 SHOWN
            </span>
          </div>

          <ul className="departures__list">
            {departures.map((departure, index) => {
              const start = index * 0.18;
              const local = clamp01((progress - start) / 0.22);
              const visible = progress >= start - 0.01;
              return (
                <li
                  className={visible ? "departure is-on" : "departure"}
                  key={departure.city}
                  style={
                    {
                      opacity: visible ? 1 : 0,
                      visibility: visible ? "visible" : "hidden",
                      transform: `translate3d(0, ${(1 - local) * 18}px, 0)`,
                    } as CSSProperties
                  }
                  aria-hidden={!visible}
                >
                  <span className="departure__number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="departure__city">{departure.city}</span>
                  <span className="departure__date">{departure.date}</span>
                  <span className="departure__days">{departure.days}</span>
                  <span className="departure__seats">
                    <SeatStamp className="departure__stamp" />
                    {departure.seats}
                  </span>
                  <span className="departure__guide">{departure.guide}</span>
                </li>
              );
            })}
          </ul>

          <div className="departures__foot">
            <span>Twelve trips in 2026 · eight seats on every one</span>
            <span>Full calendar issued in January</span>
          </div>
        </div>
      )}
    </ScrollScrub>
  );
}
