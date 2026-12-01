// "My food needs" (gear on the scanner): edit what was picked during setup.
import { useState } from "react";
import Mascot from "../components/Mascot.jsx";
import { BackIcon } from "../components/Icons.jsx";
import { Chip, Switch } from "../components/Options.jsx";
import { ALLERGENS, DIETS, toggle } from "../needs.js";

export default function FoodNeeds({ initial, onSave, onBack }) {
  const [diets, setDiets] = useState(initial.diets);
  const [allergies, setAllergies] = useState(initial.allergies);
  const [spice, setSpice] = useState(initial.spice);

  const warnSpicy = spice !== "any";
  const count = diets.length + allergies.length + (warnSpicy ? 1 : 0);

  return (
    <section className="page page--needs">
      <div className="page-head">
        <button type="button" className="round-btn round-btn--grey" aria-label="Back" onClick={onBack}><BackIcon /></button>
        <div className="page-head__title">My food needs</div>
        <div className="spacer-44" />
      </div>

      <div className="needs-intro">
        <Mascot mood="notes" size={84} />
        <div className="needs-intro__bubble">Tell me what you can't eat. I'll warn you on every scan.</div>
      </div>

      <section className="needs-group">
        <h2 className="caps-label">Diet</h2>
        <div className="chips">
          {DIETS.map((d) => (
            <Chip key={d.key} size="sm" label={d.label} on={diets.includes(d.key)} onClick={() => setDiets(toggle(diets, d.key))} />
          ))}
        </div>
      </section>

      <section className="needs-group">
        <h2 className="caps-label">Allergies</h2>
        <div className="chips">
          {ALLERGENS.map((a) => (
            <Chip key={a.key} size="sm" label={a.label} on={allergies.includes(a.key)} onClick={() => setAllergies(toggle(allergies, a.key))} />
          ))}
        </div>
      </section>

      <section className="needs-group">
        <h2 className="caps-label">Other</h2>
        <Switch title="Warn me about spicy food" sub="Sambal, chilli and the like" on={warnSpicy}
          onClick={() => setSpice(warnSpicy ? "any" : "none")} />
      </section>

      <div className="needs-footer">
        <div className="needs-footer__count">{count === 1 ? "1 thing selected" : `${count} things selected`}</div>
        <button type="button" className="btn btn--black" onClick={() => onSave({ diets, allergies, spice })}>Save</button>
      </div>
    </section>
  );
}
