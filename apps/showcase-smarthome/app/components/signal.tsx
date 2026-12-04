"use client";

import { clamp, easeOutCubic, ScrollScrub } from "@higgsfield/motion";

const DEVICES = [
  { label: "BRIDGE", room: "STUDY" },
  { label: "LAMP", room: "KITCHEN" },
  { label: "LAMP", room: "LIVING" },
  { label: "LAMP", room: "HALL" },
  { label: "LAMP", room: "BEDROOM" },
  { label: "SENSOR", room: "ENTRY" },
  { label: "SENSOR", room: "LIVING" },
  { label: "SENSOR", room: "BEDROOM" },
  { label: "LOCK", room: "FRONT" },
  { label: "LOCK", room: "BACK" },
  { label: "STAT", room: "HALL" },
  { label: "PLUG", room: "STUDY" },
];

export function Signal() {
  return (
    <section className="signal" id="signal">
      <ScrollScrub className="signal__scrub" start="top" end="bottom">
        {(progress) => {
          const p = clamp(progress);
          const linked = Math.min(DEVICES.length, Math.floor(p * (DEVICES.length + 1)));
          const percent = Math.round((linked / DEVICES.length) * 100);

          return (
            <div className="signal__stage">
              <div className="signal__head">
                <span className="eyebrow">04 / Local control</span>
                <h2>The mesh stays in the house.</h2>
              </div>

              <div className="signal__body">
                <div className="signal__mesh" aria-hidden="true">
                  {DEVICES.map((device, index) => (
                    <div
                      key={`${device.label}-${device.room}`}
                      className={index < linked ? "signal__node is-linked" : "signal__node"}
                      style={{ opacity: 0.35 + easeOutCubic(clamp(p * 14 - index)) * 0.65 }}
                    >
                      <i />
                      <span>{device.label}</span>
                      <small>{device.room}</small>
                    </div>
                  ))}
                </div>

                <div className="signal__readout">
                  <span className="signal__count">
                    {String(linked).padStart(2, "0")}
                    <small> / 12</small>
                  </span>
                  <span className="signal__state">
                    {linked === DEVICES.length ? "MESH COMPLETE" : "JOINING MESH"}
                  </span>
                  <dl className="signal__facts">
                    <div>
                      <dt>Protocol</dt>
                      <dd>Thread, 2.4 GHz</dd>
                    </div>
                    <div>
                      <dt>Hub</dt>
                      <dd>Local, in the study</dd>
                    </div>
                    <div>
                      <dt>Account</dt>
                      <dd>None required</dd>
                    </div>
                  </dl>
                  <p>
                    A scene is a list of device commands stored on the hub. If
                    the internet drops, the house keeps the hour.
                  </p>
                </div>
              </div>

              <div className="signal__foot">
                <span>{percent}% OF NODES LINKED</span>
                <div className="signal__rail" aria-hidden="true">
                  <span style={{ width: `${p * 100}%` }} />
                </div>
              </div>
            </div>
          );
        }}
      </ScrollScrub>
    </section>
  );
}
