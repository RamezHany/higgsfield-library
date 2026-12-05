import type { ReactNode } from "react";

/** Original line drawings of the three rooms. No images or borrowed artwork. */

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="room-art">
      <svg viewBox="0 0 320 200" aria-hidden="true">
        <rect
          x="0.5"
          y="0.5"
          width="319"
          height="199"
          fill="var(--paper)"
          stroke="var(--rule)"
          strokeWidth="1"
        />
        {children}
      </svg>
      <span className="room-art__label">{label}</span>
    </div>
  );
}

export function FrontTableArt() {
  return (
    <Frame label="01 / FRONT TABLE — 09:00">
      {/* floor boards */}
      <g stroke="var(--rule)" strokeWidth="0.6" opacity="0.7">
        {[168, 176, 184, 192].map((y) => (
          <path key={y} d={`M8 ${y}H312`} />
        ))}
      </g>
      {/* table top in perspective */}
      <path
        d="M44 118L276 118L304 154L16 154Z"
        fill="var(--wash)"
        stroke="var(--ink)"
        strokeWidth="1.2"
      />
      <path d="M16 154V168M304 154V168" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M44 118L16 154M276 118L304 154" stroke="var(--ink)" strokeWidth="0.6" opacity="0.4" />
      {/* face-up books with drawn covers */}
      <g stroke="var(--ink)" strokeWidth="1">
        <path d="M58 106L118 106L128 128L68 128Z" fill="var(--paper-deep)" />
        <path d="M132 104L192 104L200 126L142 126Z" fill="var(--ink)" />
        <path d="M206 108L266 108L274 130L214 130Z" fill="var(--paper-deep)" />
      </g>
      <g stroke="var(--oxblood)" strokeWidth="1">
        <path d="M70 114H106M70 119H96" />
        <circle cx="162" cy="112" r="7" fill="none" />
        <path d="M218 116H254M218 121H246" />
      </g>
      <g stroke="var(--paper)" strokeWidth="0.8" opacity="0.85">
        <path d="M148 112H176M152 117H170" />
      </g>
      {/* handwritten recommendation cards */}
      <g>
        <rect
          x="74"
          y="136"
          width="60"
          height="14"
          fill="var(--paper)"
          stroke="var(--ink)"
          strokeWidth="0.8"
        />
        <path d="M79 141h48M79 145h32" stroke="var(--ink)" strokeWidth="0.6" opacity="0.6" />
        <rect
          x="160"
          y="136"
          width="60"
          height="14"
          fill="var(--paper)"
          stroke="var(--ink)"
          strokeWidth="0.8"
        />
        <path d="M165 141h48M165 145h36" stroke="var(--ink)" strokeWidth="0.6" opacity="0.6" />
      </g>
      {/* stack of backlist titles */}
      <g stroke="var(--ink)" strokeWidth="0.9">
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x="246"
            y={82 - i * 7}
            width="46"
            height="8"
            fill={i === 2 ? "var(--oxblood)" : "var(--paper-deep)"}
          />
        ))}
      </g>
      {/* desk lamp */}
      <g stroke="var(--ink)" strokeWidth="1.1" fill="none">
        <path d="M36 118V72" />
        <path d="M28 72h16l-4 10h-8z" fill="var(--oxblood)" stroke="var(--oxblood)" />
      </g>
      <text x="14" y="20" fill="var(--ink)" fontSize="10" fontFamily="var(--font-plex-mono)">
        NEW BOOKS / FACE UP
      </text>
    </Frame>
  );
}

export function LongRoomArt() {
  const spines = Array.from({ length: 22 }, (_, i) => 12 + ((i * 7) % 11));
  return (
    <Frame label="02 / LONG ROOM — SHELVES">
      {/* wall wash */}
      <rect x="28" y="38" width="264" height="112" fill="var(--paper-deep)" />
      <path d="M28 38H292V150H28Z" fill="none" stroke="var(--ink)" strokeWidth="1" />
      <g stroke="var(--ink)" strokeWidth="0.8">
        {[72, 106, 140].map((y) => (
          <path key={y} d={`M28 ${y}H292`} />
        ))}
      </g>
      {/* shelf lips */}
      <g fill="var(--wash)" stroke="var(--ink)" strokeWidth="0.6">
        <rect x="28" y="72" width="264" height="4" />
        <rect x="28" y="106" width="264" height="4" />
        <rect x="28" y="140" width="264" height="4" />
      </g>
      {[72, 106].map((y) => (
        <g key={y}>
          {spines.map((h, i) => (
            <rect
              key={i}
              x={34 + i * 11.6}
              y={y - h}
              width="9"
              height={h}
              fill={i % 7 === 3 ? "var(--oxblood)" : i % 5 === 0 ? "var(--ink)" : "var(--paper)"}
              stroke="var(--ink)"
              strokeWidth="0.6"
            />
          ))}
        </g>
      ))}
      {/* lower shelf partial spines */}
      <g>
        {Array.from({ length: 12 }, (_, i) => (
          <rect
            key={i}
            x={40 + i * 18}
            y={140 - (10 + (i % 4) * 3)}
            width="12"
            height={10 + (i % 4) * 3}
            fill={i % 4 === 0 ? "var(--oxblood)" : "var(--paper)"}
            stroke="var(--ink)"
            strokeWidth="0.5"
          />
        ))}
      </g>
      {/* low stool */}
      <g stroke="var(--ink)" strokeWidth="1.2" fill="none">
        <ellipse cx="164" cy="170" rx="26" ry="4" fill="var(--wash)" />
        <path d="M144 170V190M184 170V190" />
        <path d="M146 176H188" strokeWidth="0.8" />
      </g>
      <text x="14" y="20" fill="var(--ink)" fontSize="10" fontFamily="var(--font-plex-mono)">
        780 POETRY TITLES / 12 PRESSES
      </text>
    </Frame>
  );
}

export function BackRoomArt() {
  const chairs = [0, 1, 2, 3, 4, 5];
  return (
    <Frame label="03 / BACK ROOM — 19:00">
      {/* back wall with window panes */}
      <rect x="48" y="36" width="224" height="70" fill="var(--paper-deep)" stroke="var(--ink)" strokeWidth="1" />
      <g stroke="var(--ink)" strokeWidth="0.7" fill="none">
        <path d="M48 71H272M160 36V106" />
        <path d="M104 36V106M216 36V106" />
      </g>
      <g fill="var(--oxblood)" opacity="0.15">
        <rect x="52" y="40" width="48" height="28" />
        <rect x="164" y="40" width="48" height="28" />
      </g>
      {/* long table, no stage */}
      <path d="M86 120H234L252 138H68Z" fill="var(--wash)" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M68 138V156M252 138V156" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M100 124H220" stroke="var(--ink)" strokeWidth="0.5" opacity="0.4" />
      {/* open book on table */}
      <g stroke="var(--ink)" strokeWidth="0.9" fill="var(--paper)">
        <path d="M148 122L160 128L148 134Z" />
        <path d="M172 122L160 128L172 134Z" />
      </g>
      {/* chairs */}
      <g stroke="var(--ink)" strokeWidth="1" fill="none">
        {chairs.map((i) => (
          <g key={i} transform={`translate(${84 + i * 26} 158)`}>
            <path d="M0 0v-16h16v16" />
            <path d="M2 -16v-8h12v8" strokeWidth="0.8" />
            <path d="M0 0l-3 12M16 0l3 12" strokeWidth="0.8" />
          </g>
        ))}
      </g>
      {/* reading lamp over the table */}
      <g stroke="var(--oxblood)" strokeWidth="1.2" fill="none">
        <path d="M160 28V70" />
        <path d="M146 70h28l-6 12h-16z" fill="var(--oxblood)" />
      </g>
      <path d="M28 150H292" stroke="var(--ink)" strokeWidth="0.8" opacity="0.5" />
      <text x="14" y="20" fill="var(--ink)" fontSize="10" fontFamily="var(--font-plex-mono)">
        READING THURSDAY / WORKSHOP SATURDAY
      </text>
    </Frame>
  );
}

export function RoomArt({ kind }: { kind: "front" | "long" | "back" }) {
  if (kind === "front") return <FrontTableArt />;
  if (kind === "long") return <LongRoomArt />;
  return <BackRoomArt />;
}
