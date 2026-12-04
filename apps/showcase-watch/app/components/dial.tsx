const INDICES = Array.from({ length: 12 }, (_, i) => i);
const SPOKES = Array.from({ length: 6 }, (_, i) => i);

/** Flat CSS watch art. Pure markup, no motion state. */
export function Dial({ variant = "front" }: { variant?: "front" | "back" }) {
  if (variant === "back") {
    return (
      <div className="dial dial--back" aria-hidden="true">
        <span className="dial__outer" />
        <span className="dial__inner" />
        <div className="dial__bridge dial__bridge--top" />
        <div className="dial__bridge dial__bridge--low" />
        <div className="dial__barrel">
          <span className="dial__barrel-ring" />
          <span className="dial__arbor" />
          {SPOKES.map((i) => (
            <span
              className="dial__spoke"
              key={i}
              style={{ transform: `rotate(${i * 30}deg)` }}
            />
          ))}
        </div>
        <div className="dial__balance">
          <span className="dial__balance-cross" />
          <span className="dial__balance-cross dial__balance-cross--alt" />
        </div>
        <span className="dial__jewel" />
        <span className="dial__engraving">M39 · 28800 · 25 JEWELS</span>
      </div>
    );
  }

  return (
    <div className="dial" aria-hidden="true">
      <span className="dial__outer" />
      <span className="dial__inner" />
      <div className="dial__indices">
        {INDICES.map((i) => (
          <span
            className="dial__index-wrap"
            key={i}
            style={{ transform: `rotate(${i * 30}deg)` }}
          >
            <i className={`dial__index${i % 3 === 0 ? " dial__index--major" : ""}`} />
          </span>
        ))}
      </div>
      <span className="dial__signature">MERIDIAN</span>
      <span className="dial__date">01</span>
      <span className="dial__hand dial__hand--hour" />
      <span className="dial__hand dial__hand--minute" />
      <span className="dial__hand dial__hand--second" />
      <span className="dial__pinion" />
    </div>
  );
}

/** Side elevation: lugs, case band, crown. Flat blocks only. */
export function CaseProfile() {
  return (
    <div className="case-profile" aria-hidden="true">
      <span className="case-profile__lug case-profile__lug--tl" />
      <span className="case-profile__lug case-profile__lug--bl" />
      <span className="case-profile__lug case-profile__lug--tr" />
      <span className="case-profile__lug case-profile__lug--br" />
      <span className="case-profile__band" />
      <span className="case-profile__bezel" />
      <span className="case-profile__crown" />
      <span className="case-profile__line" />
    </div>
  );
}
