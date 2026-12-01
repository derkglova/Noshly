// First launch: 3 questions (food rules, allergies, spice), then onDone(needs).
import { useState } from "react";
import Mascot from "../components/Mascot.jsx";
import { BackIcon } from "../components/Icons.jsx";
import { Chip, SpiceOption, Tile } from "../components/Options.jsx";
import { ALLERGENS, DIETS, SPICE, toggle } from "../needs.js";

const QUESTIONS = [
  { mood: "foodRules", title: <>Any food rules<br />you follow?</>, sub: "Pick all that apply." },
  { mood: "allergies", title: "Any allergies?", sub: "I'll flag them on every scan." },
  { mood: "spice", title: <>How do you<br />feel about spicy?</>, sub: "Lots of Malaysian food comes with sambal." },
];

export default function Setup({ initial, onDone }) {
  const [step, setStep] = useState(0);
  const [diets, setDiets] = useState(initial.diets);
  const [allergies, setAllergies] = useState(initial.allergies);
  const [spice, setSpice] = useState(initial.spice);

  function next() {
    if (step < 2) return setStep(step + 1);
    onDone({ diets: diets.filter((k) => k !== "none"), allergies: allergies.filter((k) => k !== "none"), spice });
  }

  const q = QUESTIONS[step];
  return (
    <section className="page page--setup">
      <div className="setup-head">
        <div className="setup-head__row">
          {step > 0
            ? <button type="button" className="round-btn round-btn--grey" aria-label="Back" onClick={() => setStep(step - 1)}><BackIcon /></button>
            : <div className="spacer-44" />}
          <div className="progress">
            {QUESTIONS.map((_, i) => <div key={i} className={i <= step ? "is-on" : ""} />)}
          </div>
          <button type="button" className="text-btn" onClick={next}>Skip</button>
        </div>
        <div className="setup-head__count">Question {step + 1} of 3</div>
      </div>

      <div className="setup-hero">
        <Mascot mood={q.mood} size={96} />
        <h1>{q.title}</h1>
        <p>{q.sub}</p>
      </div>

      {step === 0 && (
        <div className="tiles">
          {[...DIETS, { key: "none", label: "None of these" }].map((d) => (
            <Tile key={d.key} label={d.label} on={diets.includes(d.key)} onClick={() => setDiets(toggle(diets, d.key))} />
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="chips chips--center">
          {[...ALLERGENS, { key: "none", label: "No allergies" }].map((a) => (
            <Chip key={a.key} label={a.label} on={allergies.includes(a.key)} onClick={() => setAllergies(toggle(allergies, a.key))} />
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="spice-list" role="radiogroup" aria-label="Spice level">
          {SPICE.map((s) => (
            <SpiceOption key={s.key} option={s} on={spice === s.key} onClick={() => setSpice(s.key)} />
          ))}
        </div>
      )}

      <button type="button" className="btn btn--black btn--bottom" onClick={next}>
        {step < 2 ? "Next" : "Start scanning"}
      </button>
    </section>
  );
}
