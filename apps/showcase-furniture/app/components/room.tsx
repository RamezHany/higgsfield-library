"use client";

import type { CSSProperties } from "react";
import { PinnedSection } from "@higgsfield/motion";

const PHASES = [
  { num: "01", label: "Select", note: "One board lot, matched grain" },
  { num: "02", label: "Cut", note: "12 mm tenon, 8° shoulder" },
  { num: "03", label: "Fit", note: "Drawbored, walnut pin" },
] as const;

function arrive(progress: number, from: number, to: number) {
  return Math.min(1, Math.max(0, (progress - from) / (to - from)));
}

/** Original exploded joinery drawing: workbench, tools, mortise post,
 *  shouldered tenon, drawbore pin, dimension lines and callouts. */
export function WorkedJoint({ progress }: { progress: number }) {
  /* Board is already on the bench at progress 0 — first frame must not read empty. */
  const board = 1;
  const cut = arrive(progress, 0.12, 0.4);
  const fit = arrive(progress, 0.3, 0.58);
  const pin = arrive(progress, 0.62, 0.88);

  return (
    <svg
      className="room-drawing"
      viewBox="0 0 900 560"
      role="img"
      aria-label="Exploded drawing of a mortise and tenon joint being selected, cut and fitted on a workbench"
      style={{ "--p": progress } as CSSProperties}
    >
      <defs>
        <pattern
          id="joint-hatch"
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="9" stroke="var(--ink)" strokeWidth="1.2" />
        </pattern>
        <pattern
          id="joint-dots"
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="3" cy="3" r="2" fill="var(--oak)" opacity="0.55" />
        </pattern>
      </defs>

      {/* Wall grid and bench */}
      <g className="room-drawing__wall">
        {Array.from({ length: 14 }, (_, i) => (
          <line key={`v${i}`} x1={60 + i * 60} y1="40" x2={60 + i * 60} y2="400" stroke="var(--rule)" strokeWidth="1" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`h${i}`} x1="40" y1={70 + i * 60} x2="860" y2={70 + i * 60} stroke="var(--rule)" strokeWidth="1" />
        ))}
      </g>
      <rect x="40" y="400" width="820" height="6" fill="var(--ink)" />
      <g stroke="var(--ink)" strokeWidth="1.3" fill="none">
        {Array.from({ length: 40 }, (_, i) => (
          <line key={i} x1={40 + i * 21} y1="406" x2={28 + i * 21} y2="422" />
        ))}
      </g>

      {/* Tools: panel saw, chisel, mallet */}
      <g className="room-drawing__tools" stroke="var(--ink)" strokeWidth="2" fill="none">
        <path d="M64 386 L176 386 L166 336 L74 336 Z" />
        <path d="M176 386 L204 412 L192 424 L166 398 Z" fill="var(--walnut)" />
        <line x1="78" y1="352" x2="170" y2="352" strokeWidth="1" />
        <line x1="82" y1="368" x2="168" y2="368" strokeWidth="1" />
        <path d="M232 386 L268 386 L264 330 L248 330 Z" />
        <path d="M248 330 L252 308 L260 308 L264 330" fill="var(--walnut)" />
        <rect x="300" y="372" width="76" height="24" fill="var(--walnut)" />
        <path d="M334 372 L334 308 L346 308 L346 372" fill="var(--oak-soft)" />
      </g>

      {/* Selected board: mortised post, arriving first */}
      <g
        style={{
          opacity: board,
          transform: `translateY(${(1 - board) * 24}px)`,
        }}
      >
        <rect x="210" y="128" width="150" height="268" fill="url(#joint-hatch)" stroke="var(--ink)" strokeWidth="2" />
        <rect x="300" y="196" width="56" height="112" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
        {[156, 176, 196, 220, 244, 268, 288, 312, 336, 360, 380].map((y) => (
          <line key={y} x1="216" y1={y} x2="292" y2={y} stroke="var(--oak)" strokeWidth="1.2" opacity="0.7" />
        ))}
        <text className="drawing-label" x="216" y="112">
          01 / SELECT — ONE BOARD LOT
        </text>
      </g>

      {/* Cut member: shouldered tenon arriving second */}
      <g
        style={{
          opacity: cut,
          transform: `translate(${(1 - cut) * 42}px, ${(1 - cut) * 10}px)`,
        }}
      >
        <rect x="470" y="226" width="230" height="84" fill="url(#joint-dots)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M356 244 L470 244 L470 292 L356 292 Z" fill="var(--oak-soft)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M356 244 L368 256 M356 292 L368 280" fill="none" stroke="var(--walnut)" strokeWidth="2" />
        {[246, 262, 278, 294].map((y) => (
          <line key={y} x1="378" y1={y} x2="464" y2={y} stroke="var(--oak)" strokeWidth="1.3" />
        ))}
        <text className="drawing-label" x="470" y="212">
          02 / CUT — 12 MM TENON
        </text>
      </g>

      {/* Assembly axis and dimension lines */}
      <g
        style={{
          opacity: fit,
          transform: `translateY(${(1 - fit) * 12}px)`,
        }}
      >
        <line x1="276" y1="268" x2="472" y2="268" stroke="var(--walnut)" strokeWidth="1.6" strokeDasharray="8 7" />
        <line x1="356" y1="224" x2="468" y2="224" stroke="var(--walnut)" strokeWidth="1.4" />
        <line x1="356" y1="218" x2="356" y2="230" stroke="var(--walnut)" strokeWidth="1.4" />
        <line x1="468" y1="218" x2="468" y2="230" stroke="var(--walnut)" strokeWidth="1.4" />
        <text className="drawing-dim" x="412" y="216" textAnchor="middle">
          12 MM
        </text>
        <path d="M470 226 L488 244" fill="none" stroke="var(--walnut)" strokeWidth="1.4" />
        <text className="drawing-dim" x="494" y="252">
          8°
        </text>
        <text className="drawing-label" x="484" y="332">
          03 / FIT — DRY ASSEMBLY
        </text>
      </g>

      {/* Drawbore pin driven last */}
      <g
        style={{
          opacity: pin,
          transform: `translateX(${(1 - pin) * -30}px)`,
        }}
      >
        <rect x="320" y="212" width="16" height="104" fill="var(--walnut)" stroke="var(--ink)" strokeWidth="1.5" />
        <circle cx="328" cy="264" r="4" fill="var(--paper)" />
        <line x1="344" y1="264" x2="404" y2="264" stroke="var(--walnut)" strokeWidth="1.3" strokeDasharray="4 5" />
        <text className="drawing-dim" x="410" y="270">
          6 MM
        </text>
      </g>

      {/* Callouts with leader lines */}
      <g className="room-drawing__callouts" stroke="var(--ink)" strokeWidth="1.2" fill="none">
        <path d="M210 132 L166 132" />
        <path d="M356 246 L392 212" />
        <path d="M336 212 L336 180" />
      </g>
      <g className="drawing-walnut">
        <text className="drawing-label" x="560" y="392">
          MORTISE / THROUGH · TENON / 12 MM · PIN / WALNUT
        </text>
      </g>
    </svg>
  );
}

export function Room() {
  return (
    <PinnedSection className="room" stageClassName="room__stage" length="180vh">
      {(progress) => {
        const phase = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;

        return (
          <div className="room__inner">
            <div className="room__head">
              <p className="eyebrow">02 / The joint, in layers</p>
              <span className="room__count">
                {String(phase + 1).padStart(2, "0")} / 03
              </span>
            </div>

            <div className="room__scene">
              <WorkedJoint progress={progress} />
            </div>

            <div className="room__rail">
              {PHASES.map((item, index) => (
                <div
                  className={`room__phase${index === phase ? " is-active" : ""}`}
                  key={item.num}
                  aria-current={index === phase ? "step" : undefined}
                >
                  <span className="room__phase-num">{item.num}</span>
                  <span className="room__phase-label">{item.label}</span>
                  <span className="room__phase-note">{item.note}</span>
                </div>
              ))}
            </div>

            <div className="room__foot">
              <span>Mortise &amp; tenon — 12 mm — 8° shoulder</span>
              <div className="room__progress">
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
