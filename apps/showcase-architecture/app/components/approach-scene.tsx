"use client";

import { PinnedSection, clamp, lerp } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const chapters = ["APPROACH", "THRESHOLD", "INTERIOR"];

/* Crisp white line drawings with dimensions — measured on the sheet. */
function ElevationPlane() {
  const courses = Array.from({ length: 13 }, (_, i) => 56 + i * 16);
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect x="2" y="2" width="396" height="296" fill="var(--ink)" stroke="var(--concrete)" strokeWidth="1.4" />
      <rect x="40" y="46" width="320" height="220" fill="var(--ink-2)" stroke="var(--concrete)" strokeWidth="1.6" />
      <g stroke="var(--concrete)" strokeWidth="0.7" opacity="0.55">
        {courses.map((y) => (
          <path key={y} d={`M40 ${y}H360`} />
        ))}
      </g>
      <path d="M28 46H372" stroke="var(--concrete)" strokeWidth="1.8" />
      <path d="M28 40V52M372 40V52" stroke="var(--concrete)" strokeWidth="1.2" />
      {[96, 240].map((x) => (
        <g key={x}>
          <path
            d={`M${x} 266V150a44 44 0 0 1 88 0v116Z`}
            fill="var(--ink)"
            stroke="var(--concrete)"
            strokeWidth="1.6"
          />
          <path d={`M${x + 44} 108V266`} stroke="var(--concrete)" strokeWidth="0.9" opacity="0.7" />
          <path d={`M${x} 196H${x + 88}`} stroke="var(--concrete)" strokeWidth="0.9" opacity="0.7" />
        </g>
      ))}
      <g stroke="var(--concrete)" strokeWidth="1">
        <path d="M40 282V288M360 282V288M40 285H360" />
        <path d="M40 285l7 -3v6zM360 285l-7 -3v6z" fill="var(--concrete)" />
      </g>
      <text x="200" y="281" textAnchor="middle" fill="var(--amber)" fontSize="10" fontFamily="var(--font-mono)">
        12.60 M
      </text>
      <text x="48" y="28" fill="var(--concrete)" fontSize="9" fontFamily="var(--font-mono)" opacity="0.85">
        ELEVATION — EXISTING WALL
      </text>
    </svg>
  );
}

function ThresholdPlane() {
  const hatch = Array.from({ length: 12 }, (_, i) => 56 + i * 14);
  return (
    <svg viewBox="0 0 300 320" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect x="2" y="2" width="296" height="316" fill="var(--ink)" stroke="var(--concrete)" strokeWidth="1.4" />
      <path d="M52 40H82V280H52Z" fill="var(--ink-2)" stroke="var(--concrete)" strokeWidth="1.6" />
      <path d="M218 40H248V280H218Z" fill="var(--ink-2)" stroke="var(--concrete)" strokeWidth="1.6" />
      <g stroke="var(--concrete)" strokeWidth="0.7" opacity="0.55">
        {hatch.map((y) => (
          <g key={y}>
            <path d={`M52 ${y}H82`} />
            <path d={`M218 ${y}H248`} />
          </g>
        ))}
      </g>
      <path d="M44 40H256V56H44Z" fill="var(--ink-2)" stroke="var(--amber)" strokeWidth="1.6" />
      <path d="M82 280L152 128" stroke="var(--concrete)" strokeWidth="2.2" />
      <path d="M86 274L150 136" stroke="var(--concrete)" strokeWidth="1" opacity="0.65" />
      <circle cx="152" cy="128" r="8" fill="none" stroke="var(--amber)" strokeWidth="1.6" />
      <path d="M150 280H218V292H150Z" fill="var(--amber)" />
      <path d="M40 280H260" stroke="var(--concrete)" strokeWidth="1.6" />
      <g stroke="var(--concrete)" strokeWidth="0.9" opacity="0.55">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={`M${44 + i * 14} 280l-9 10`} />
        ))}
      </g>
      <g stroke="var(--concrete)" strokeWidth="1">
        <path d="M28 56H38M28 280H38M33 56V280" />
        <path d="M33 56l-3 7h6zM33 280l-3 -7h6z" fill="var(--concrete)" />
      </g>
      <text
        x="24"
        y="170"
        textAnchor="middle"
        fill="var(--amber)"
        fontSize="10"
        fontFamily="var(--font-mono)"
        transform="rotate(-90 24 170)"
      >
        2.40 M
      </text>
      <text x="52" y="28" fill="var(--concrete)" fontSize="9" fontFamily="var(--font-mono)" opacity="0.85">
        THRESHOLD SECTION
      </text>
    </svg>
  );
}

function InteriorPlane() {
  const bays = [64, 128, 192];
  return (
    <svg viewBox="0 0 240 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect x="2" y="2" width="236" height="396" fill="var(--ink)" stroke="var(--concrete)" strokeWidth="1.4" />
      {bays.map((x) => (
        <g key={x}>
          <path d={`M${x - 6} 96V352`} stroke="var(--concrete)" strokeWidth="1.6" />
          <path d={`M${x + 6} 96V352`} stroke="var(--concrete)" strokeWidth="1.6" />
          <g stroke="var(--concrete)" strokeWidth="0.7" opacity="0.45">
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} d={`M${x - 6} ${104 + i * 15}H${x + 6}`} />
            ))}
          </g>
        </g>
      ))}
      {[96, 224, 352].map((y) => (
        <path
          key={y}
          d={`M28 ${y}H212V${y + 8}H28Z`}
          fill="var(--ink-2)"
          stroke="var(--concrete)"
          strokeWidth="1.3"
        />
      ))}
      <g stroke="var(--amber)" strokeWidth="1.3" fill="none">
        <path d="M40 96L104 28M200 96L136 28" />
        <path d="M104 28H136" />
        <path d="M60 76H180" />
      </g>
      <g stroke="var(--concrete)" strokeWidth="0.9" opacity="0.8">
        <path d="M28 40H212M28 40V368" />
        {bays.map((x) => (
          <path key={`t${x}`} d={`M${x} 36V44`} />
        ))}
      </g>
      <text x="120" y="34" textAnchor="middle" fill="var(--amber)" fontSize="10" fontFamily="var(--font-mono)">
        GRID B / 6.00 M
      </text>
      <text x="28" y="388" fill="var(--concrete)" fontSize="9" fontFamily="var(--font-mono)" opacity="0.85">
        INTERIOR BAY
      </text>
    </svg>
  );
}

/**
 * Three travelling section drawings pinned to the scroll. The planes move at
 * different speeds; the chapter rail swaps a single active label, so no two
 * headlines ever compete for the same space.
 */
export function ApproachScene() {
  return (
    <PinnedSection className="approach" stageClassName="approach__stage" length="100vh">
      {(progress) => {
        const p = clamp(progress);
        const active = p < 0.34 ? 0 : p < 0.7 ? 1 : 2;

        const farStyle: CSSProperties = {
          transform: `translate3d(${lerp(4, -6, p)}%, 0, 0) scale(${lerp(1, 1.04, p)})`,
        };
        const midStyle: CSSProperties = {
          transform: `translate3d(${lerp(14, -16, p)}%, ${lerp(2, -3, p)}%, 0) scale(${lerp(1, 1.08, p)})`,
        };
        const nearStyle: CSSProperties = {
          transform: `translate3d(${lerp(-8, 118, p)}%, 0, 0) scale(${lerp(1, 1.06, p)})`,
          opacity: p > 0.82 ? Math.max(0, 1 - (p - 0.82) / 0.18) : 1,
        };

        return (
          <div className="scene">
            <div className="scene__top">
              <span className="scene__eyebrow">AXIS / SECTION AA — MOVEMENT STUDY</span>
              <span className="scene__counter">{String(Math.round(p * 100)).padStart(3, "0")}</span>
            </div>

            <div className="scene__viewport" aria-hidden="true">
              <div className="scene__plane scene__plane--far" style={farStyle}>
                <ElevationPlane />
                <span className="scene__plane-tag">01 / EXISTING WALL — 1912</span>
              </div>
              <div className="scene__plane scene__plane--mid" style={midStyle}>
                <ThresholdPlane />
                <span className="scene__plane-tag">02 / NEW THRESHOLD — 2025</span>
              </div>
              <div className="scene__plane scene__plane--near" style={nearStyle}>
                <InteriorPlane />
                <span className="scene__plane-tag">03 / INTERIOR GRID</span>
              </div>
            </div>

            <div className="scene__bottom">
              <div className="scene__chapters" aria-live="polite">
                {chapters.map((chapter, index) => (
                  <span
                    key={chapter}
                    className={index === active ? "scene__chapter is-active" : "scene__chapter"}
                    aria-current={index === active ? "true" : undefined}
                  >
                    {`0${index + 1} / ${chapter}`}
                  </span>
                ))}
              </div>
              <div className="scene__progress" aria-hidden="true">
                <span style={{ width: `${p * 100}%` }} />
              </div>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
