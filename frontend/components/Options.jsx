// Tappable choices used on the setup screens and My food needs.
import { CheckIcon, ChilliIcon, NoChilliIcon } from "./Icons.jsx";

// Setup 1: two-column tile with a round tick.
export function Tile({ label, on, onClick }) {
  return (
    <button type="button" className={`tile${on ? " is-on" : ""}`} aria-pressed={on} onClick={onClick}>
      {label}
      <span className="tile__tick">{on && <CheckIcon stroke="#111111" width={3.2} />}</span>
    </button>
  );
}

// Setup 2 (size "lg") and My food needs (size "sm").
export function Chip({ label, on, onClick, size = "lg" }) {
  return (
    <button type="button" className={`chip chip--${size}${on ? " is-on" : ""}`} aria-pressed={on} onClick={onClick}>
      {on && <CheckIcon />}
      {label}
    </button>
  );
}

// Setup 3: one spice level (radio).
export function SpiceOption({ option, on, onClick }) {
  return (
    <button type="button" role="radio" aria-checked={on} className={`spice${on ? " is-on" : ""}`} onClick={onClick}>
      <span className="spice__icons">
        {option.chillies ? Array.from({ length: option.chillies }, (_, i) => <ChilliIcon key={i} />) : <NoChilliIcon />}
      </span>
      <span className="spice__text">
        <span className="spice__title">{option.title}</span>
        <span className="spice__sub">{option.sub}</span>
      </span>
      <span className="spice__radio" />
    </button>
  );
}

// My food needs: on/off row.
export function Switch({ title, sub, on, onClick }) {
  return (
    <button type="button" role="switch" aria-checked={on} className={`switch-row${on ? " is-on" : ""}`} onClick={onClick}>
      <span className="switch-row__text">
        <span className="switch-row__title">{title}</span>
        <span className="switch-row__sub">{sub}</span>
      </span>
      <span className="switch"><span className="switch__knob" /></span>
    </button>
  );
}
