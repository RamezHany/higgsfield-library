/** A measured tool plate: shears, comb and section line. */
export function ToolPlate() {
  return (
    <svg className="tool-plate" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <rect className="tp-frame" x="1" y="1" width="318" height="218" />
      <path className="tp-guide" d="M16 188 H304 M16 182 V194 M304 182 V194" />
      <text className="tp-label" x="16" y="176">TOOLS / ONE STANDARD</text>

      <path className="tp-steel" d="M96 28 L212 128 M104 22 L220 122" />
      <circle className="tp-ring" cx="86" cy="22" r="17" />
      <circle className="tp-ring" cx="76" cy="44" r="17" />
      <circle className="tp-pivot" cx="158" cy="83" r="5" />
      <path className="tp-accent" d="M212 128 L232 146 M220 122 L240 138" />

      <path className="tp-comb" d="M44 134 H146 V150 H44 Z" />
      {Array.from({ length: 14 }, (_, i) => (
        <path className="tp-tooth" key={i} d={`M${48 + i * 7} 150 V${182 - (i % 3) * 4}`} />
      ))}
      <path className="tp-accent" d="M146 134 H160 V150 H146 Z" />
      <text className="tp-label tp-label--accent" x="244" y="72">45 MIN</text>
      <text className="tp-label" x="244" y="92">1 CHAIR</text>
    </svg>
  );
}

/** The cutting chair, hydraulic column and tiled wall behind it. */
export function ChairPlate() {
  return (
    <svg className="chair-plate" viewBox="0 0 900 300" aria-hidden="true" focusable="false">
      <rect className="ch-frame" x="1" y="1" width="898" height="298" />
      <g className="ch-tiles">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={`M${40 + i * 52} 20 V278`} />
        ))}
        {[70, 130, 190, 250].map((y) => (
          <path key={y} d={`M20 ${y} H880`} />
        ))}
      </g>
      <path className="ch-guide" d="M60 268 H840 M60 262 V274 M840 262 V274" />
      <text className="ch-label ch-label--accent" x="60" y="46">UNIT 11 / THE CHAIR</text>

      <path className="ch-chair" d="M360 268 H520 L506 248 H374 Z" />
      <path className="ch-chair" d="M420 248 H466 V218 H420 Z" />
      <path className="ch-chair" d="M392 218 H500 L512 96 H404 Z" />
      <path className="ch-chair" d="M404 96 H512 L500 78 H416 Z" />
      <path className="ch-chair" d="M500 128 H556 L570 146 H500 Z" />
      <path className="ch-chair" d="M374 248 H344 V226 H374 Z" />
      <path className="ch-accent" d="M404 128 H512 M404 168 H512 M404 208 H512" />
      <path className="ch-accent" d="M432 96 V78 M484 96 V78" />
      <circle className="ch-ring" cx="449" cy="258" r="7" />
      <path className="ch-guide" d="M330 118 H388 M330 112 V124" />
      <text className="ch-label" x="236" y="106">BACKREST</text>
      <path className="ch-guide" d="M570 146 H636 M630 140 V152" />
      <text className="ch-label" x="644" y="150">FOOTREST</text>
      <text className="ch-label" x="700" y="252">45 MIN / 1 STYLIST</text>
    </svg>
  );
}
