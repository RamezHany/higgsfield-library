/**
 * Original garment drawings for SMALL / 01.
 *
 * All geometry is written here: shapes, seams, snaps, topstitching and dimension
 * lines. No photographs, traced images, emoji or borrowed illustrations.
 */

type Stage = "newborn" | "moving" | "walking";

const STITCH = "5 5";

function TextureLines({ y0, y1, x0, x1 }: { y0: number; y1: number; x0: number; x1: number }) {
  return (
    <g className="ill-texture">
      {Array.from({ length: 9 }, (_, i) => {
        const y = y0 + ((y1 - y0) * i) / 8;
        return (
          <line
            key={i}
            x1={x0 + (i % 2 ? 10 : 0)}
            y1={y}
            x2={x1 - (i % 2 ? 0 : 10)}
            y2={y - 6}
          />
        );
      })}
    </g>
  );
}

/* Hero mark: a folded stack of cloth with a woven size label. */

export function FoldedClothArt() {
  return (
    <svg className="ill ill-baby" viewBox="0 0 320 340" role="img" aria-label="A folded stack of organic cotton cloth with a size label">
      <rect className="cloth-fold" x="52" y="218" width="216" height="74" rx="6" />
      <rect className="cloth-shadow" x="60" y="226" width="200" height="14" />
      <rect className="cloth-fold" x="48" y="148" width="224" height="78" rx="6" />
      <rect className="cloth-shadow" x="56" y="156" width="208" height="14" />
      <rect className="cloth-fold" x="44" y="76" width="232" height="80" rx="6" />
      <path className="cloth-crease" d="M 44 118 Q 160 138 276 118" fill="none" />
      <path className="cloth-stitch" d="M 56 88 H 264 M 56 146 H 264 M 60 216 H 260" fill="none" strokeDasharray={STITCH} />
      <rect className="cloth-label" x="128" y="88" width="64" height="30" />
      <text className="ill-label" x="160" y="107" textAnchor="middle">
        01
      </text>
      <text className="ill-label" x="160" y="158" textAnchor="middle">
        GOTS COTTON
      </text>
      <text className="ill-label-small" x="160" y="230" textAnchor="middle">
        190 GSM · INTERLOCK
      </text>
      <line className="ill-dim" x1="20" y1="76" x2="20" y2="292" />
      <line className="ill-dim" x1="14" y1="76" x2="26" y2="76" />
      <line className="ill-dim" x1="14" y1="292" x2="26" y2="292" />
      <text className="ill-label-small" x="8" y="190">
        FOLDED
      </text>
    </svg>
  );
}

/* Pinned stage: the same garment cut at three lengths. */

export function OnesieArt({ stage }: { stage: Stage }) {
  const hem = stage === "newborn" ? 300 : stage === "moving" ? 320 : 338;
  const patch = stage !== "newborn";
  const measure = stage === "newborn" ? "50 CM" : stage === "moving" ? "68 CM" : "86 CM";

  return (
    <svg className="ill ill-baby ill-onesie" viewBox="0 0 400 400" role="img" aria-label={`Technical drawing of the ${stage} onesie with seams, snaps and topstitching`}>
      <path
        className="cloth-fold"
        d={`M 150 112 L 250 112 L 268 134 L 306 168 L 284 192 L 256 166 L 262 244 L 254 ${hem} L 214 ${hem} L 200 ${hem - 52} L 186 ${hem} L 146 ${hem} L 138 244 L 144 166 L 116 192 L 94 168 L 132 134 Z`}
      />
      <TextureLines y0={160} y1={238} x0={152} x1={248} />

      {/* neck opening and shoulder placket */}
      <ellipse className="cloth-cut" cx="200" cy="112" rx="39" ry="14" />
      <path className="cloth-crease" d="M 150 116 L 172 108 L 178 132 L 148 138 Z" fill="none" />
      <path className="cloth-stitch" d="M 154 118 L 172 112 M 156 128 L 174 122" fill="none" strokeDasharray="3 3" />
      <circle className="ill-snap" cx="163" cy="118" r="4" />
      <circle className="ill-snap" cx="163" cy="130" r="4" />

      {/* armholes and shoulder seams */}
      <path className="cloth-seam" d="M 150 114 L 144 166 M 250 114 L 256 166" fill="none" />
      <path className="cloth-stitch" d="M 146 170 L 262 170" fill="none" strokeDasharray={STITCH} />
      <path className="cloth-seam" d="M 116 192 L 94 168 M 306 168 L 284 192" fill="none" />

      {/* side seams and centre placket */}
      <path className="cloth-seam" d="M 138 244 L 146 ${hem - 12} M 262 244 L 254 ${hem - 12}" fill="none" />
      <path className="cloth-stitch" d="M 200 138 L 200 ${hem - 56}" fill="none" strokeDasharray={STITCH} />
      {Array.from({ length: 4 }, (_, i) => (
        <circle key={i} className="ill-snap" cx="200" cy={152 + i * 24} r="3.5" />
      ))}

      {patch && (
        <g>
          <rect className="cloth-patch" x="154" y={hem - 78} width="36" height="34" rx="8" />
          <rect className="cloth-patch" x="210" y={hem - 78} width="36" height="34" rx="8" />
          <path className="cloth-stitch" d={`M 158 ${hem - 74} H 186 M 214 ${hem - 74} H 242`} fill="none" strokeDasharray="3 3" />
        </g>
      )}

      {/* gusset and leg openings */}
      <path className="cloth-seam" d={`M 200 ${hem - 52} L 186 ${hem} M 200 ${hem - 52} L 214 ${hem}`} fill="none" />
      <path className="cloth-rib" d={`M 146 ${hem - 16} H 186 M 214 ${hem - 16} H 254`} fill="none" />
      <path className="cloth-stitch" d={`M 146 ${hem - 10} H 186 M 214 ${hem - 10} H 254`} fill="none" strokeDasharray="3 3" />
      {[152, 166, 180, 220, 234, 248].map((x) => (
        <circle key={x} className="ill-snap" cx={x} cy={hem - 6} r="2.6" />
      ))}

      <text className="ill-label" x="200" y="222" textAnchor="middle">
        SMALL / 01
      </text>
      <line className="ill-dim" x1="340" y1="112" x2="340" y2={hem} />
      <line className="ill-dim" x1="334" y1="112" x2="346" y2="112" />
      <line className="ill-dim" x1="334" y1={hem} x2="346" y2={hem} />
      <text className="ill-label-small" x="316" y={(112 + hem) / 2} textAnchor="end">
        {measure}
      </text>
      <text className="ill-label-small" x="20" y="376">
        ONE NECKLINE · ONE SNAP PITCH · THREE LENGTHS
      </text>
    </svg>
  );
}

/* Plate 01 — wrap shirt */

export function WrapShirtArt() {
  return (
    <svg className="ill ill-baby" viewBox="0 0 400 460" role="img" aria-label="Wrap shirt drawing with flat opening, shoulder snaps and side tie">
      <path className="cloth-fold" d="M 140 92 L 260 92 L 306 126 L 330 168 L 298 188 L 272 152 L 278 350 L 122 350 L 128 152 L 102 188 L 70 168 L 94 126 Z" />
      <TextureLines y0={150} y1={320} x0={138} x1={262} />
      <ellipse className="cloth-cut" cx="200" cy="94" rx="42" ry="13" />
      <path className="cloth-seam" d="M 140 96 L 128 152 M 260 96 L 272 152" fill="none" />
      <path className="cloth-seam" d="M 200 106 L 200 348" fill="none" />
      <path className="cloth-stitch" d="M 140 344 H 260 M 104 176 H 132 M 268 176 H 296" fill="none" strokeDasharray={STITCH} />
      <path className="cloth-crease" d="M 200 106 L 152 142 L 164 306 L 200 348 Z" fill="none" />
      {[0, 1, 2].map((i) => (
        <circle key={i} className="ill-snap" cx="163" cy={220 + i * 34} r="4" />
      ))}
      <path className="ill-accent-line" d="M 122 250 L 278 250" />
      <path className="ill-accent-line" d="M 278 250 q 22 12 0 24" fill="none" />
      <text className="ill-label" x="200" y="200" textAnchor="middle">
        190 GSM
      </text>
      <text className="ill-label-small" x="200" y="382" textAnchor="middle">
        WRAP OPENING · FLATLOCKED SEAMS
      </text>
      <line className="ill-dim" x1="122" y1="416" x2="278" y2="416" />
      <line className="ill-dim" x1="122" y1="410" x2="122" y2="422" />
      <line className="ill-dim" x1="278" y1="410" x2="278" y2="422" />
      <text className="ill-label-small" x="200" y="408" textAnchor="middle">
        01 / CHEST
      </text>
    </svg>
  );
}

/* Plate 02 — footed trouser */

export function TrouserArt() {
  return (
    <svg className="ill ill-baby" viewBox="0 0 400 460" role="img" aria-label="Footed trouser drawing with gusset, reinforced knees and integrated feet">
      <path className="cloth-fold" d="M 128 96 L 272 96 L 286 176 L 278 268 L 284 356 Q 284 388 250 390 L 218 390 Q 210 346 200 320 Q 190 346 182 390 L 150 390 Q 116 388 116 356 L 122 268 L 114 176 Z" />
      <TextureLines y0={140} y1={300} x0={136} x1={264} />
      <path className="cloth-rib" d="M 128 96 H 272 M 128 112 H 272" fill="none" />
      <path className="cloth-stitch" d="M 128 122 H 272" fill="none" strokeDasharray={STITCH} />
      <path className="cloth-seam" d="M 200 148 L 186 206 L 200 236 L 214 206 Z" fill="none" />
      <path className="cloth-seam" d="M 122 268 L 116 356 M 278 268 L 284 356" fill="none" />
      <rect className="cloth-patch" x="134" y="248" width="44" height="40" rx="10" />
      <rect className="cloth-patch" x="222" y="248" width="44" height="40" rx="10" />
      <path className="cloth-stitch" d="M 138 254 H 174 M 226 254 H 262" fill="none" strokeDasharray="3 3" />
      <path className="cloth-crease" d="M 150 344 Q 166 358 182 344 M 218 344 Q 234 358 250 344" fill="none" />
      <path className="cloth-stitch" d="M 132 366 Q 166 380 180 366 M 220 366 Q 234 380 268 366" fill="none" strokeDasharray="3 3" />
      <text className="ill-label" x="200" y="180" textAnchor="middle">
        GUSSET 02
      </text>
      <text className="ill-label-small" x="200" y="428" textAnchor="middle">
        REINFORCED KNEES · 2×2 RIB ANKLE
      </text>
    </svg>
  );
}

/* Plate 03 — sleep sack */

export function SleepSackArt() {
  return (
    <svg className="ill ill-baby" viewBox="0 0 400 460" role="img" aria-label="Sleep sack drawing with two-way zip, quilt lines and a woven label">
      <path className="cloth-fold" d="M 136 92 Q 200 70 264 92 L 292 172 L 310 382 Q 200 404 90 382 L 108 172 Z" />
      <TextureLines y0={180} y1={360} x0={120} x1={280} />
      <path className="cloth-cut" d="M 136 92 Q 200 70 264 92" fill="none" />
      <path className="cloth-seam" d="M 136 92 L 108 172 M 264 92 L 292 172" fill="none" />
      <path className="cloth-stitch" d="M 126 122 H 274 M 118 156 H 282" fill="none" strokeDasharray={STITCH} />
      {[196, 234, 272, 310, 348].map((y) => (
        <path key={y} className="cloth-seam" d={`M ${112 + (y - 196) * 0.05} ${y} H ${288 - (y - 196) * 0.05}`} fill="none" />
      ))}
      <path className="ill-accent-line" d="M 200 102 L 200 388" />
      <rect className="cloth-patch" x="194" y="206" width="12" height="24" />
      <circle className="ill-snap" cx="200" cy="342" r="4" />
      <rect className="cloth-label" x="218" y="128" width="48" height="22" />
      <text className="ill-label-small" x="242" y="143" textAnchor="middle">
        2.5 TOG
      </text>
      <text className="ill-label-small" x="200" y="428" textAnchor="middle">
        TWO-WAY ZIP · ORGANIC COTTON FILL
      </text>
    </svg>
  );
}

/* Plate 04 — folded blanket */

export function BlanketArt() {
  return (
    <svg className="ill ill-baby" viewBox="0 0 400 460" role="img" aria-label="Folded blanket drawing with bound edge, quilt grid and woven label">
      <rect className="cloth-fold" x="70" y="128" width="260" height="212" rx="3" />
      <rect className="cloth-shadow" x="78" y="136" width="244" height="196" />
      <path className="cloth-fold" d="M 78 136 L 200 136 L 200 208 L 78 208 Z" />
      <path className="cloth-crease" d="M 78 208 H 322" fill="none" />
      <path className="cloth-stitch" d="M 84 142 H 316 M 84 326 H 316 M 84 142 V 326 M 316 142 V 326" fill="none" strokeDasharray={STITCH} />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={`v${i}`} className="cloth-seam" x1={108 + i * 32} y1="216" x2={108 + i * 32} y2="322" />
      ))}
      {Array.from({ length: 3 }, (_, i) => (
        <line key={`h${i}`} className="cloth-seam" x1="84" y1={240 + i * 28} x2="316" y2={240 + i * 28} />
      ))}
      <rect className="cloth-label" x="238" y="286" width="58" height="24" />
      <text className="ill-label-small" x="267" y="301" textAnchor="middle">
        SMALL / 01
      </text>
      <text className="ill-label" x="200" y="180" textAnchor="middle">
        70 × 90
      </text>
      <text className="ill-label-small" x="200" y="382" textAnchor="middle">
        BOUND EDGE · ONE LAYER OF JERSEY
      </text>
      <line className="ill-dim" x1="70" y1="414" x2="330" y2="414" />
      <line className="ill-dim" x1="70" y1="408" x2="70" y2="420" />
      <line className="ill-dim" x1="330" y1="408" x2="330" y2="420" />
      <text className="ill-label-small" x="200" y="406" textAnchor="middle">
        90 CM
      </text>
    </svg>
  );
}

/* Closing: a bolt of cloth with its certification stamp. */

export function FabricBoltArt() {
  return (
    <svg className="ill ill-baby" viewBox="0 0 320 260" role="img" aria-label="A rolled bolt of organic cotton with a certification stamp">
      <rect className="cloth-fold" x="52" y="70" width="216" height="120" rx="8" />
      <path className="cloth-crease" d="M 52 106 H 268 M 52 154 H 268" fill="none" />
      <ellipse className="cloth-cut" cx="52" cy="130" rx="24" ry="60" />
      <path className="cloth-seam" d="M 52 76 Q 34 130 52 184 M 52 90 Q 40 130 52 170" fill="none" />
      <path className="cloth-stitch" d="M 76 82 H 258 M 76 178 H 258" fill="none" strokeDasharray={STITCH} />
      <circle className="ill-stamp" cx="232" cy="130" r="30" />
      <text className="ill-label-small" x="232" y="126" textAnchor="middle">
        GOTS
      </text>
      <text className="ill-label-small" x="232" y="140" textAnchor="middle">
        190 GSM
      </text>
      <text className="ill-label-small" x="160" y="226" textAnchor="middle">
        KNITTED AND SEWN IN PORTO
      </text>
    </svg>
  );
}
