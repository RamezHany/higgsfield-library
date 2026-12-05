/**
 * Original vector art for TABLE / NINE. Every frame on the page is drawn here
 * with plain SVG geometry: circles, paths, strokes, dots and repeated texture
 * lines. Nothing is imported from an image library or borrowed from a source.
 */

const C = {
  ink: "#14110f",
  surface: "#1c1815",
  cream: "#f0e7d7",
  muted: "#b2a697",
  rule: "#5a5046",
  wine: "#8e2a22",
  wineLight: "#d36a58",
};

function DotRing({
  cx,
  cy,
  r,
  count,
  size = 2,
  color = C.rule,
}: {
  cx: number;
  cy: number;
  r: number;
  count: number;
  size?: number;
  color?: string;
}) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={cx + Math.cos(a) * r}
            cy={cy + Math.sin(a) * r}
            r={size}
            fill={color}
          />
        );
      })}
    </g>
  );
}

function Hatch({
  x,
  y,
  width,
  height,
  gap = 7,
  color = C.rule,
  strokeWidth = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  gap?: number;
  color?: string;
  strokeWidth?: number;
  opacity?: number;
}) {
  const lines = Math.floor((width + height) / gap);
  return (
    <g opacity={opacity}>
      {Array.from({ length: lines }, (_, i) => (
        <line
          key={i}
          x1={x + i * gap}
          y1={y}
          x2={x + i * gap - height}
          y2={y + height}
          stroke={color}
          strokeWidth={strokeWidth}
        />
      ))}
    </g>
  );
}

function PlateBase({ radius = 236 }: { radius?: number }) {
  return (
    <g>
      <circle cx={300} cy={300} r={radius} fill={C.surface} stroke={C.cream} strokeWidth={2} />
      <circle cx={300} cy={300} r={radius - 13} fill="none" stroke={C.rule} strokeWidth={1} />
      <circle
        cx={300}
        cy={300}
        r={radius - 28}
        fill="none"
        stroke={C.muted}
        strokeWidth={1}
        strokeDasharray="2 9"
        opacity={0.7}
      />
      <circle cx={300} cy={300} r={radius - 44} fill="none" stroke={C.rule} strokeWidth={1} />
      <DotRing cx={300} cy={300} r={radius - 20} count={48} size={1.5} color={C.rule} />
      <DotRing cx={300} cy={300} r={radius - 35} count={9} size={4} color={C.wineLight} />
    </g>
  );
}

function CourseComposition({ kind }: { kind: string }) {
  if (kind === "cocktail") {
    return (
      <g>
        <path
          d="M232 168 L368 168 L344 258 Q300 288 256 258 Z"
          fill="none"
          stroke={C.cream}
          strokeWidth={2}
        />
        <path d="M300 286 L300 396" stroke={C.cream} strokeWidth={2} />
        <ellipse cx={300} cy={398} rx={44} ry={7} fill="none" stroke={C.cream} strokeWidth={2} />
        <path d="M243 206 Q300 224 357 206 L348 250 Q300 274 252 250 Z" fill={C.wine} opacity={0.85} />
        <g opacity={0.5}>
          <Hatch x={252} y={210} width={100} height={38} gap={8} color={C.cream} strokeWidth={1} />
        </g>
        <circle cx={332} cy={200} r={23} fill="none" stroke={C.cream} strokeWidth={2} />
        <path d="M332 177 L332 223 M309 200 L355 200" stroke={C.cream} strokeWidth={1} />
        <DotRing cx={332} cy={200} r={13} count={9} size={1.6} color={C.cream} />
        <path d="M246 178 L220 152 L238 146" fill="none" stroke={C.cream} strokeWidth={1.5} />
        <DotRing cx={300} cy={420} r={54} count={18} size={2} color={C.rule} />
      </g>
    );
  }

  if (kind === "oyster") {
    return (
      <g>
        {[
          { x: 228, y: 272, rot: -16 },
          { x: 318, y: 244, rot: 12 },
          { x: 286, y: 344, rot: -6 },
        ].map((o, i) => (
          <g key={i} transform={`rotate(${o.rot} ${o.x} ${o.y})`}>
            <ellipse cx={o.x} cy={o.y} rx={44} ry={29} fill={C.surface} stroke={C.cream} strokeWidth={2} />
            <ellipse cx={o.x} cy={o.y + 2} rx={34} ry={21} fill="none" stroke={C.muted} strokeWidth={1} />
            <path d={`M${o.x - 24} ${o.y} Q${o.x} ${o.y + 16} ${o.x + 24} ${o.y}`} fill="none" stroke={C.cream} strokeWidth={1} />
            <DotRing cx={o.x} cy={o.y} r={13} count={7} size={2} color={C.wineLight} />
          </g>
        ))}
        <path d="M392 268 A46 46 0 0 1 392 360 L368 314 Z" fill="none" stroke={C.cream} strokeWidth={2} />
        <path d="M392 268 L368 314 M392 360 L368 314" stroke={C.rule} strokeWidth={1} />
        <DotRing cx={380} cy={314} r={10} count={6} size={1.6} color={C.cream} />
        <path d="M196 214 L212 196 M204 226 L226 208 M188 232 L206 220" stroke={C.cream} strokeWidth={1.5} />
      </g>
    );
  }

  if (kind === "beet") {
    return (
      <g>
        {[
          { x: 250, y: 262, r: 48 },
          { x: 350, y: 292, r: 42 },
          { x: 282, y: 366, r: 38 },
        ].map((b, i) => (
          <g key={i}>
            <circle cx={b.x} cy={b.y} r={b.r} fill={C.wine} opacity={0.9} />
            <circle cx={b.x} cy={b.y} r={b.r} fill="none" stroke={C.cream} strokeWidth={2} />
            <circle cx={b.x} cy={b.y} r={b.r - 10} fill="none" stroke={C.cream} strokeWidth={1} opacity={0.6} />
            <DotRing cx={b.x} cy={b.y} r={b.r - 19} count={12} size={1.6} color={C.cream} />
          </g>
        ))}
        <path d="M388 218 Q420 228 414 258 Q384 266 374 244 Z" fill={C.surface} stroke={C.cream} strokeWidth={2} />
        <DotRing cx={396} cy={242} r={12} count={8} size={1.8} color={C.cream} />
        <path d="M198 340 Q182 304 206 282 Q222 306 214 336" fill="none" stroke={C.cream} strokeWidth={1.5} />
        <path d="M202 336 L202 382 M188 356 L216 346" stroke={C.cream} strokeWidth={1} />
      </g>
    );
  }

  if (kind === "bread") {
    return (
      <g>
        <path
          d="M202 250 Q300 214 398 250 L386 352 Q300 388 214 352 Z"
          fill={C.surface}
          stroke={C.cream}
          strokeWidth={2}
        />
        <path d="M218 262 Q300 232 382 262 L374 340 Q300 370 226 340 Z" fill="none" stroke={C.rule} strokeWidth={1.5} />
        <DotRing cx={300} cy={300} r={52} count={22} size={2.2} color={C.muted} />
        <DotRing cx={300} cy={300} r={26} count={11} size={2} color={C.rule} />
        <path d="M348 214 Q386 224 380 258 Q350 268 336 240 Z" fill={C.wine} stroke={C.cream} strokeWidth={2} />
        <Hatch x={348} y={222} width={34} height={30} gap={6} color={C.cream} strokeWidth={1} opacity={0.7} />
        <DotRing cx={264} cy={382} r={20} count={7} size={2.4} color={C.cream} />
        <path d="M188 218 L214 204 M196 232 L226 218 M206 244 L234 232" stroke={C.cream} strokeWidth={1.2} />
      </g>
    );
  }

  if (kind === "duck") {
    return (
      <g>
        {[
          { x: 244, y: 268, rot: -12 },
          { x: 300, y: 292, rot: 4 },
          { x: 354, y: 318, rot: 18 },
        ].map((s, i) => (
          <g key={i} transform={`rotate(${s.rot} ${s.x} ${s.y})`}>
            <ellipse cx={s.x} cy={s.y} rx={45} ry={27} fill={C.wine} opacity={0.88} />
            <ellipse cx={s.x} cy={s.y} rx={45} ry={27} fill="none" stroke={C.cream} strokeWidth={2} />
            <Hatch x={s.x - 38} y={s.y - 20} width={76} height={40} gap={9} color={C.cream} strokeWidth={1} opacity={0.55} />
          </g>
        ))}
        {[
          { x: 238, y: 364 },
          { x: 292, y: 378 },
          { x: 348, y: 366 },
        ].map((t, i) => (
          <g key={i}>
            <circle cx={t.x} cy={t.y} r={19} fill={C.surface} stroke={C.cream} strokeWidth={2} />
            <DotRing cx={t.x} cy={t.y} r={11} count={8} size={1.4} color={C.muted} />
          </g>
        ))}
        <path d="M390 228 Q414 246 398 274 Q378 260 390 228 Z" fill={C.surface} stroke={C.cream} strokeWidth={1.5} />
        <path d="M198 246 Q188 280 210 306 M206 250 Q214 284 196 310" fill="none" stroke={C.cream} strokeWidth={1.2} />
      </g>
    );
  }

  if (kind === "fish") {
    return (
      <g>
        <path
          d="M198 286 Q300 232 402 286 Q368 350 300 356 Q232 350 198 286 Z"
          fill={C.surface}
          stroke={C.cream}
          strokeWidth={2}
        />
        <path d="M212 292 Q300 250 388 292" fill="none" stroke={C.muted} strokeWidth={1} />
        <Hatch x={240} y={272} width={120} height={58} gap={10} color={C.cream} strokeWidth={1} opacity={0.65} />
        <ellipse cx={300} cy={378} rx={72} ry={22} fill={C.wine} opacity={0.75} />
        <ellipse cx={300} cy={378} rx={72} ry={22} fill="none" stroke={C.cream} strokeWidth={1.5} />
        <DotRing cx={300} cy={378} r={13} count={7} size={2} color={C.cream} />
        <DotRing cx={300} cy={378} r={42} count={12} size={2.4} color={C.cream} />
        <path d="M380 330 A34 34 0 0 1 380 386" fill="none" stroke={C.cream} strokeWidth={2} />
        <path d="M380 330 L358 358 M380 386 L358 358" stroke={C.rule} strokeWidth={1} />
      </g>
    );
  }

  if (kind === "celeriac") {
    return (
      <g>
        {[
          { x: 252, y: 268, r: 54 },
          { x: 356, y: 300, r: 46 },
          { x: 282, y: 372, r: 40 },
        ].map((c, i) => (
          <g key={i}>
            <circle cx={c.x} cy={c.y} r={c.r} fill={C.surface} stroke={C.cream} strokeWidth={2} />
            <circle cx={c.x} cy={c.y} r={c.r - 9} fill="none" stroke={C.rule} strokeWidth={1} />
            {Array.from({ length: 12 }, (_, j) => {
              const a = (j / 12) * Math.PI * 2;
              return (
                <line
                  key={j}
                  x1={c.x + Math.cos(a) * 12}
                  y1={c.y + Math.sin(a) * 12}
                  x2={c.x + Math.cos(a) * (c.r - 12)}
                  y2={c.y + Math.sin(a) * (c.r - 12)}
                  stroke={C.muted}
                  strokeWidth={1}
                />
              );
            })}
            <circle cx={c.x} cy={c.y} r={7} fill={C.wine} />
          </g>
        ))}
        <DotRing cx={386} cy={390} r={26} count={18} size={2} color={C.muted} />
        {[
          { x: 204, y: 360 },
          { x: 226, y: 386 },
        ].map((n, i) => (
          <ellipse key={i} cx={n.x} cy={n.y} rx={13} ry={9} fill={C.wine} stroke={C.cream} strokeWidth={1.5} transform={`rotate(-28 ${n.x} ${n.y})`} />
        ))}
      </g>
    );
  }

  if (kind === "cheese") {
    return (
      <g>
        <path d="M214 348 L214 252 L322 228 L322 322 Z" fill={C.surface} stroke={C.cream} strokeWidth={2} />
        <path d="M322 228 L392 262 L392 348 L322 322 Z" fill={C.wine} opacity={0.8} stroke={C.cream} strokeWidth={2} />
        <path d="M214 348 L322 322 L392 348 L286 374 Z" fill={C.surface} stroke={C.cream} strokeWidth={2} />
        <DotRing cx={264} cy={288} r={11} count={6} size={3} color={C.rule} />
        <DotRing cx={350} cy={300} r={10} count={5} size={3} color={C.cream} />
        <circle cx={244} cy={330} r={6} fill={C.rule} />
        <path d="M224 218 Q300 196 376 218" fill="none" stroke={C.cream} strokeWidth={1.5} />
        <path d="M232 210 L232 226 M262 204 L262 220 M292 200 L292 216 M322 202 L322 218 M352 208 L352 224" stroke={C.muted} strokeWidth={1} />
        {[
          { x: 342, y: 380 },
          { x: 378, y: 390 },
        ].map((q, i) => (
          <path
            key={i}
            d={`M${q.x - 26} ${q.y} A26 26 0 0 1 ${q.x + 26} ${q.y} L${q.x} ${q.y + 26} Z`}
            fill="none"
            stroke={C.cream}
            strokeWidth={1.5}
          />
        ))}
      </g>
    );
  }

  if (kind === "leek") {
    return (
      <g>
        {[
          { x: 250, y: 300, rot: -18 },
          { x: 336, y: 296, rot: 14 },
        ].map((l, i) => (
          <g key={i} transform={`rotate(${l.rot} ${l.x} ${l.y})`}>
            <path
              d={`M${l.x - 14} ${l.y - 82} L${l.x + 14} ${l.y - 82} L${l.x + 26} ${l.y + 74} Q${l.x} ${l.y + 92} ${l.x - 26} ${l.y + 74} Z`}
              fill={C.surface}
              stroke={C.cream}
              strokeWidth={2}
            />
            <Hatch x={l.x - 22} y={l.y - 60} width={44} height={120} gap={11} color={C.wineLight} strokeWidth={2} opacity={0.85} />
            <path d={`M${l.x - 12} ${l.y - 62} L${l.x - 20} ${l.y + 64} M${l.x + 12} ${l.y - 62} L${l.x + 20} ${l.y + 64}`} stroke={C.muted} strokeWidth={1} />
          </g>
        ))}
        <circle cx={300} cy={382} r={30} fill={C.wineLight} opacity={0.9} />
        <circle cx={300} cy={382} r={30} fill="none" stroke={C.cream} strokeWidth={2} />
        <DotRing cx={300} cy={382} r={18} count={10} size={1.8} color={C.cream} />
        <DotRing cx={396} cy={350} r={22} count={11} size={2} color={C.muted} />
      </g>
    );
  }

  return (
    <g>
      <path d="M198 376 Q204 278 300 258 Q396 278 402 376 Z" fill={C.surface} stroke={C.cream} strokeWidth={2} />
      <Hatch x={224} y={288} width={152} height={80} gap={8} color={C.muted} strokeWidth={1} opacity={0.75} />
      <path
        d="M258 340 Q282 292 304 320 Q326 288 348 332 Q332 372 300 374 Q270 370 258 340 Z"
        fill={C.cream}
        opacity={0.92}
      />
      <path d="M282 324 Q300 306 318 330 M290 344 Q306 328 324 348" fill="none" stroke={C.rule} strokeWidth={1.5} />
      {[
        { x: 224, y: 332 },
        { x: 380, y: 322 },
        { x: 352, y: 386 },
      ].map((ch, i) => (
        <g key={i}>
          <circle cx={ch.x} cy={ch.y} r={16} fill={C.wine} stroke={C.cream} strokeWidth={1.5} />
          <path d={`M${ch.x} ${ch.y - 16} Q${ch.x + 14} ${ch.y - 38} ${ch.x + 26} ${ch.y - 30}`} fill="none" stroke={C.cream} strokeWidth={1.5} />
        </g>
      ))}
      <DotRing cx={300} cy={412} r={46} count={20} size={2} color={C.cream} />
    </g>
  );
}

export function CourseArt({ kind, className }: { kind: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="40 40 520 520"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Drawn course plate"
    >
      <PlateBase radius={252} />
      <CourseComposition kind={kind} />
    </svg>
  );
}

function MiniPlate({ kind, x, y, scale }: { kind: string; x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-300 -300)`}>
      <PlateBase radius={220} />
      <CourseComposition kind={kind} />
    </g>
  );
}

function FrameMarks() {
  return (
    <g stroke={C.rule} strokeWidth={1} fill="none">
      <rect x={12} y={12} width={296} height={356} />
      <path d="M12 40 L40 40 M12 340 L40 340 M280 12 L280 40 M280 340 L280 368" />
      <path d="M20 190 L28 190 M156 20 L156 28 M292 190 L300 190 M156 352 L156 360" />
      <DotRing cx={160} cy={190} r={128} count={28} size={1.2} color={C.rule} />
    </g>
  );
}

export function MovementArt({ kind, className }: { kind: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 380"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Drawn movement plate"
    >
      <FrameMarks />
      {kind === "cocktail" && <MiniPlate kind="cocktail" x={160} y={190} scale={0.42} />}
      {kind === "cold" && (
        <g>
          <MiniPlate kind="oyster" x={160} y={82} scale={0.19} />
          <MiniPlate kind="beet" x={92} y={228} scale={0.19} />
          <MiniPlate kind="bread" x={228} y={228} scale={0.19} />
        </g>
      )}
      {kind === "heat" && (
        <g>
          <MiniPlate kind="duck" x={96} y={108} scale={0.17} />
          <MiniPlate kind="fish" x={224} y={118} scale={0.17} />
          <MiniPlate kind="celeriac" x={160} y={188} scale={0.17} />
          <MiniPlate kind="cheese" x={108} y={278} scale={0.17} />
          <MiniPlate kind="leek" x={220} y={286} scale={0.17} />
        </g>
      )}
      {kind === "sweet" && <MiniPlate kind="cherry" x={160} y={190} scale={0.42} />}
      <g stroke={C.wineLight} strokeWidth={1.5}>
        <path d="M28 348 L84 348 M236 348 L292 348" />
        <path d="M28 344 L28 352 M84 344 L84 352 M236 344 L236 352 M292 344 L292 352" />
      </g>
    </svg>
  );
}

/** Overhead table setting used as the single memorable hero visual. */
export function TableSettingArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 620 620"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Overhead drawing of a set table with plate, glass and cutlery"
    >
      <defs>
        <pattern id="linen" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1={0} y1={0} x2={0} y2={10} stroke={C.rule} strokeWidth={0.7} opacity={0.55} />
        </pattern>
      </defs>
      <rect x={16} y={16} width={588} height={588} fill="url(#linen)" stroke={C.rule} strokeWidth={1} />
      <g stroke={C.rule} strokeWidth={1} fill="none">
        <path d="M16 54 L52 54 M16 566 L52 566 M568 16 L568 52 M568 568 L568 604" />
        <path d="M60 60 L60 100 M60 60 L100 60 M560 60 L520 60 M560 60 L560 100 M60 560 L100 560 M60 560 L60 520 M560 560 L520 560 M560 560 L560 520" />
      </g>

      <circle cx={310} cy={318} r={230} fill={C.surface} stroke={C.cream} strokeWidth={2.5} />
      <circle cx={310} cy={318} r={214} fill="none" stroke={C.rule} strokeWidth={1} />
      <circle cx={310} cy={318} r={196} fill="none" stroke={C.muted} strokeWidth={1} strokeDasharray="2 10" opacity={0.7} />
      <DotRing cx={310} cy={318} r={205} count={54} size={1.6} color={C.rule} />
      <DotRing cx={310} cy={318} r={176} count={9} size={5} color={C.wineLight} />
      <circle cx={310} cy={318} r={130} fill="none" stroke={C.rule} strokeWidth={1} />
      <Hatch x={250} y={286} width={120} height={64} gap={9} color={C.rule} strokeWidth={1} opacity={0.5} />

      <g stroke={C.cream} strokeWidth={2} fill="none">
        <path d="M104 172 L104 456" />
        <path d="M84 172 L84 232 M94 172 L94 232 M114 172 L114 232 M124 172 L124 232" />
        <path d="M84 232 Q104 246 124 232" />
      </g>
      <g stroke={C.cream} strokeWidth={2} fill="none">
        <path d="M516 172 L516 456" />
        <path d="M516 172 Q496 192 496 272 Q516 292 536 272 Q536 192 516 172 Z" />
      </g>

      <g stroke={C.cream} strokeWidth={2} fill="none">
        <path d="M470 72 L546 72 L530 148 Q508 168 486 148 Z" />
        <path d="M508 166 L508 226" />
        <ellipse cx={508} cy={230} rx={30} ry={6} />
        <path d="M482 112 Q508 124 534 112 L527 144 Q508 158 489 144 Z" fill={C.wine} opacity={0.85} />
        <DotRing cx={508} cy={128} r={10} count={6} size={1.5} color={C.cream} />
      </g>

      <g stroke={C.cream} strokeWidth={1.5} fill="none">
        <path d="M62 490 L164 462 L196 552 L94 580 Z" />
        <path d="M94 462 L128 552 M164 462 L130 552 M62 490 L164 520 M94 580 L196 550" />
        <path d="M128 552 L128 576" stroke={C.wineLight} strokeWidth={2} />
      </g>

      <g stroke={C.cream} strokeWidth={2} fill="none">
        <path d="M96 82 L156 82 L168 156 Q126 178 84 156 Z" />
        <path d="M120 82 L120 66 L148 66 L148 82" />
        <path d="M92 124 Q126 138 160 124" stroke={C.rule} strokeWidth={1} />
        <DotRing cx={126} cy={140} r={14} count={9} size={1.5} color={C.muted} />
      </g>

      <g stroke={C.wineLight} strokeWidth={1.2} fill="none">
        <path d="M16 596 L604 596 M16 590 L16 602 M604 590 L604 602" />
        <path d="M236 596 L236 608 M310 596 L310 608 M384 596 L384 608" />
      </g>
    </svg>
  );
}

/** Diagram of the counter, twelve tables and forty-two seats. */
export function RoomPlanArt({ className }: { className?: string }) {
  const tables = Array.from({ length: 12 }, (_, i) => ({
    x: 84 + (i % 4) * 128,
    y: 152 + Math.floor(i / 4) * 96,
  }));

  return (
    <svg
      className={className}
      viewBox="0 0 560 440"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Floor plan of the forty-two seat room"
    >
      <rect x={20} y={20} width={520} height={400} fill="none" stroke={C.cream} strokeWidth={2} />
      <g stroke={C.rule} strokeWidth={1}>
        {Array.from({ length: 11 }, (_, i) => (
          <line key={i} x1={40 + i * 48} y1={20} x2={40 + i * 48} y2={420} opacity={0.35} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={20} y1={40 + i * 48} x2={540} y2={40 + i * 48} opacity={0.35} />
        ))}
      </g>

      <rect x={188} y={36} width={184} height={34} fill={C.wine} opacity={0.75} />
      <path d="M188 53 L372 53" stroke={C.cream} strokeWidth={1} strokeDasharray="3 7" />
      <rect x={140} y={78} width={280} height={20} fill="none" stroke={C.cream} strokeWidth={1.5} />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={154 + i * 23} cy={74} r={6} fill={C.surface} stroke={C.cream} strokeWidth={1.5} />
      ))}

      {tables.map((t, i) => (
        <g key={i}>
          <circle cx={t.x} cy={t.y} r={22} fill={C.surface} stroke={C.cream} strokeWidth={1.5} />
          <circle cx={t.x} cy={t.y} r={12} fill="none" stroke={C.rule} strokeWidth={1} />
          <circle cx={t.x - 30} cy={t.y} r={6} fill={C.rule} />
          <circle cx={t.x + 30} cy={t.y} r={6} fill={C.rule} />
          {i % 2 === 0 && <circle cx={t.x} cy={t.y - 30} r={6} fill={C.rule} />}
        </g>
      ))}

      <path d="M20 334 L20 390" stroke={C.ink} strokeWidth={6} />
      <path d="M20 336 A56 56 0 0 1 76 390" fill="none" stroke={C.wineLight} strokeWidth={1.5} strokeDasharray="4 5" />

      <g stroke={C.wineLight} strokeWidth={1} fill="none">
        <path d="M20 428 L540 428 M20 422 L20 434 M540 422 L540 434" />
        <path d="M548 20 L548 420 M542 20 L554 20 M542 420 L554 420" />
      </g>
      <DotRing cx={280} cy={220} r={188} count={32} size={1.3} color={C.rule} />
    </svg>
  );
}

/** Service clock with twelve ticks and a hand driven by scroll progress. */
export function ClockArt({ progress, className }: { progress: number; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Service clock">
      <circle cx={50} cy={50} r={47} fill={C.surface} stroke={C.cream} strokeWidth={1.5} />
      <circle cx={50} cy={50} r={39} fill="none" stroke={C.rule} strokeWidth={1} />
      <g stroke={C.cream} strokeWidth={1}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
          const inner = i % 3 === 0 ? 33 : 37;
          return (
            <line
              key={i}
              x1={50 + Math.cos(a) * inner}
              y1={50 + Math.sin(a) * inner}
              x2={50 + Math.cos(a) * 43}
              y2={50 + Math.sin(a) * 43}
            />
          );
        })}
      </g>
      <g transform={`rotate(${-125 + 360 * progress} 50 50)`}>
        <path d="M50 50 L50 17" stroke={C.wineLight} strokeWidth={2.5} />
        <path d="M50 50 L50 62" stroke={C.muted} strokeWidth={2} />
      </g>
      <circle cx={50} cy={50} r={4} fill={C.wineLight} />
      <DotRing cx={50} cy={50} r={45} count={24} size={1} color={C.rule} />
    </svg>
  );
}

/** Small plate-and-cutlery mark used to close the page. */
export function ClosingMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" role="img" aria-label="Plate and cutlery mark">
      <circle cx={100} cy={100} r={78} fill="none" stroke={C.rule} strokeWidth={1} />
      <circle cx={100} cy={100} r={64} fill="none" stroke={C.cream} strokeWidth={2} />
      <DotRing cx={100} cy={100} r={71} count={30} size={1.6} color={C.rule} />
      <path d="M44 40 L44 160 M36 40 L36 78 M52 40 L52 78" stroke={C.cream} strokeWidth={1.5} fill="none" />
      <path d="M156 40 L156 160 M156 40 Q144 60 144 104 Q156 116 168 104 Q168 60 156 40 Z" stroke={C.cream} strokeWidth={1.5} fill="none" />
      <circle cx={100} cy={100} r={30} fill={C.wine} opacity={0.8} />
      <DotRing cx={100} cy={100} r={14} count={9} size={2} color={C.cream} />
    </svg>
  );
}
