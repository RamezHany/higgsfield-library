/** Flat CSS car art. Pure markup, no motion state. */

export function CarSide() {
  return (
    <div className="car-side" aria-hidden="true">
      <span className="car-side__body" />
      <span className="car-side__glass" />
      <span className="car-side__belt" />
      <span className="car-side__line" />
      <span className="car-side__wheel car-side__wheel--front" />
      <span className="car-side__wheel car-side__wheel--rear" />
    </div>
  );
}

export function CarFront() {
  return (
    <div className="car-front" aria-hidden="true">
      <span className="car-front__shell" />
      <span className="car-front__glass" />
      <span className="car-front__light car-front__light--left" />
      <span className="car-front__light car-front__light--right" />
      <span className="car-front__intake" />
      <span className="car-front__plate">01</span>
    </div>
  );
}

export function CarInterior() {
  return (
    <div className="car-interior" aria-hidden="true">
      <span className="car-interior__dash" />
      <span className="car-interior__screen" />
      <span className="car-interior__wheel">
        <span className="car-interior__hub" />
        <span className="car-interior__column" />
      </span>
    </div>
  );
}
