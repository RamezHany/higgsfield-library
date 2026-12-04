"use client";

/**
 * Original vector artwork. Every line here is drawn by hand in SVG geometry:
 * no images, gradients, filters or borrowed assets are used.
 */

type VisualProps = { className?: string };

export function Chili({ className }: VisualProps) {
  return (
    <svg
      aria-hidden="true"
      className={["ill", "ill--chili", className].filter(Boolean).join(" ")}
      viewBox="0 0 120 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M57 39C55 27 61 16 74 11C81 8 89 9 95 13"
        stroke="var(--cream)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M58 34C45 39 40 54 39 70C38 98 57 143 99 181C92 143 84 111 83 83C82 62 76 43 66 34C63 31 60 31 58 34Z"
        fill="var(--accent)"
        stroke="var(--cream)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M60 40C56 60 58 88 68 116C76 138 86 158 95 174"
        stroke="var(--cream)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M58 34C45 39 40 54 39 70"
        stroke="var(--ink)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="50" cy="83" r="1.7" fill="var(--cream)" opacity="0.8" />
      <circle cx="59" cy="107" r="1.5" fill="var(--cream)" opacity="0.8" />
      <circle cx="71" cy="137" r="1.4" fill="var(--cream)" opacity="0.8" />
      <circle cx="53" cy="66" r="1.2" fill="var(--cream)" opacity="0.8" />
      <path
        d="M74 11C69 17 66 24 66 32"
        stroke="var(--cream)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FermentJar({ className }: VisualProps) {
  return (
    <svg
      aria-hidden="true"
      className={["ill", "ill--jar", className].filter(Boolean).join(" ")}
      viewBox="0 0 220 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M44 30H176V50H44V30Z"
        fill="var(--paper)"
        stroke="var(--cream)"
        strokeWidth="2"
      />
      {[56, 68, 80, 92, 104, 116, 128, 140, 152, 164].map((x) => (
        <path key={x} d={`M${x} 32V48`} stroke="var(--cream)" strokeWidth="1" opacity="0.5" />
      ))}
      <path
        d="M52 50H168C168 62 184 66 184 90V232C184 246 174 254 158 254H62C46 254 36 246 36 232V90C36 66 52 62 52 50Z"
        stroke="var(--cream)"
        strokeWidth="2.5"
      />
      <path
        d="M39 132C70 126 92 139 120 133C146 127 163 136 181 130V231C181 244 172 251 158 251H62C48 251 39 244 39 231V132Z"
        fill="var(--accent)"
      />
      <path d="M39 132C70 126 92 139 120 133C146 127 163 136 181 130" stroke="var(--cream)" strokeWidth="1.6" />
      {[
        [64, 194, 7],
        [93, 220, 5],
        [130, 181, 8],
        [153, 215, 5],
        [110, 153, 4],
        [74, 162, 4],
      ].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} stroke="var(--cream)" strokeWidth="1.4" opacity="0.9" />
      ))}
      <rect x="62" y="158" width="96" height="56" fill="var(--ink)" stroke="var(--cream)" strokeWidth="1.6" />
      <text
        x="110"
        y="180"
        textAnchor="middle"
        fill="var(--cream)"
        fontSize="17"
        letterSpacing="2"
        style={{ fontFamily: "var(--font-display)" }}
      >
        HEAT / 8
      </text>
      <path d="M72 188H148" stroke="var(--cream)" strokeWidth="1" />
      <text
        x="110"
        y="204"
        textAnchor="middle"
        fill="var(--accent)"
        fontSize="12"
        letterSpacing="2"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        DAY 14
      </text>
      <path d="M28 50H20M28 254H20M20 50V254" stroke="var(--cream)" strokeWidth="1" opacity="0.6" />
      <text
        x="14"
        y="154"
        fill="var(--cream)"
        fontSize="10"
        letterSpacing="1"
        opacity="0.7"
        style={{ fontFamily: "var(--font-mono)" }}
        transform="rotate(-90 14 154)"
      >
        14 DAYS
      </text>
    </svg>
  );
}

export type BottleProps = VisualProps & {
  name?: string;
  shu?: string;
  lot?: string;
};

/** A single labelled bottle. Used in the chapter and once in every blend card. */
export function SauceBottle({
  className,
  name = "REAPER",
  shu = "1,000,000",
  lot = "LOT 08",
}: BottleProps) {
  return (
    <svg
      aria-hidden="true"
      className={["ill", "ill--bottle", className].filter(Boolean).join(" ")}
      viewBox="0 0 160 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M60 10H100V38H60V10Z" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2" />
      {[66, 72, 78, 84, 90, 96].map((x) => (
        <path key={x} d={`M${x} 13V35`} stroke="var(--ink)" strokeWidth="1.4" opacity="0.6" />
      ))}
      <path d="M62 38H98V70H62V38Z" fill="var(--accent)" stroke="var(--cream)" strokeWidth="2" />
      <path d="M60 66H100" stroke="var(--cream)" strokeWidth="2" />
      <path
        d="M62 68H98C98 84 130 88 134 112C138 134 138 270 138 292C138 306 128 312 112 312H48C32 312 22 306 22 292C22 270 22 134 26 112C30 88 62 84 62 68Z"
        fill="var(--accent)"
        stroke="var(--cream)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M35 122C31 156 30 244 31 288" stroke="var(--cream)" strokeWidth="1.6" opacity="0.65" />
      <path d="M126 120C130 156 131 244 130 288" stroke="var(--ink)" strokeWidth="1.6" opacity="0.45" />
      <rect x="30" y="148" width="100" height="112" fill="var(--ink)" stroke="var(--cream)" strokeWidth="1.8" />
      <text
        x="80"
        y="172"
        textAnchor="middle"
        fill="var(--cream)"
        fontSize="21"
        letterSpacing="1"
        style={{ fontFamily: "var(--font-display)" }}
      >
        HEAT / 8
      </text>
      <path d="M40 180H120" stroke="var(--cream)" strokeWidth="1.2" />
      <text
        x="80"
        y="199"
        textAnchor="middle"
        fill="var(--cream)"
        fontSize="12"
        letterSpacing="2"
        style={{ fontFamily: "var(--font-mono)", fontWeight: 700 }}
      >
        {name}
      </text>
      <text
        x="80"
        y="224"
        textAnchor="middle"
        fill="var(--accent)"
        fontSize="19"
        letterSpacing="0.5"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {shu}
      </text>
      <text
        x="80"
        y="240"
        textAnchor="middle"
        fill="var(--cream)"
        fontSize="9"
        letterSpacing="2"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        SCOVILLE / LAB MEASURED
      </text>
      <path d="M40 246H120" stroke="var(--cream)" strokeWidth="1" opacity="0.7" />
      <text
        x="80"
        y="255"
        textAnchor="middle"
        fill="var(--cream)"
        fontSize="9"
        letterSpacing="1.5"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {lot} · 50 ML · NO EXTRACTS
      </text>
      <path d="M22 292H138" stroke="var(--cream)" strokeWidth="1" opacity="0.55" />
    </svg>
  );
}
