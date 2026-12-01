import { useState } from "react";
import Mascot from "../components/Mascot.jsx";
import { BackIcon, CameraIcon, ChilliIcon, CheckIcon, FoodIcon, ShieldIcon, SpeakerIcon, WarnIcon } from "../components/Icons.jsx";
import { beforeYouEat, isFlagged } from "../needs.js";

const ROW_ICONS = { warn: WarnIcon, shield: ShieldIcon, chilli: ChilliIcon, check: (p) => <CheckIcon size={20} width={2.4} {...p} /> };
const ICON_STROKE = { red: "#DC2626", good: "#FFFFFF", grey: "#5F635C" }; // WarnIcon ignores it (always yellow)

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ms-MY";
  u.rate = 0.9;
  const voice = speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("ms"));
  if (voice) u.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

function StepTitle({ n, children }) {
  return (
    <div className="step-title">
      <div className="step-title__n">{n}</div>
      <h2>{children}</h2>
    </div>
  );
}

export default function Results({ result: r, photo, needs, onBack }) {
  const [showGuesses, setShowGuesses] = useState(false);

  return (
    <section className="results">
      <div className="results__photo"><img src={photo} alt={r.name} /></div>
      <button type="button" className="round-btn glass results__back" aria-label="Back to scanner" onClick={onBack}><BackIcon /></button>
      <Mascot mood="bite" size={96} className="results__mascot" />

      <div className="results__body">
        <div className="dish">
          <div className="dish__kicker">It's probably</div>
          <h1>{r.name}</h1>
          <div className="dish__desc">{r.description}</div>
          {r.otherGuesses.length > 0 && (
            <button type="button" className="dish__guesses" aria-expanded={showGuesses} onClick={() => setShowGuesses(!showGuesses)}>
              Not it? See other guesses
            </button>
          )}
          {showGuesses && <div className="dish__desc">Could also be {r.otherGuesses.join(", ")}</div>}
        </div>

        <section className="block">
          <StepTitle n={1}>Before you eat</StepTitle>
          <div className="before">
            {beforeYouEat(r, needs).map((row, i) => {
              const Icon = ROW_ICONS[row.icon];
              return (
                <div key={i} className={`before__row before__row--${row.tone}`}>
                  <div className="before__icon"><Icon stroke={ICON_STROKE[row.tone]} /></div>
                  <div className="before__text">
                    <div className="before__title">{row.title}</div>
                    {row.detail && <div className="before__detail">{row.detail}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="block">
          <div className="inside-head">
            <h2>What's inside</h2>
            {r.ingredients.length > 4 && <span>Swipe for more</span>}
          </div>
          <div className="inside">
            {[...r.ingredients].sort((a, b) => isFlagged(b, needs, r) - isFlagged(a, needs, r)).map((ing, i) => {
              const flagged = isFlagged(ing, needs, r);
              return (
                <div key={i} className={`inside__card${flagged ? " is-allergen" : ""}`}>
                  {flagged && <span className="inside__badge"><WarnIcon size={24} /></span>}
                  <FoodIcon name={ing.icon} stroke={flagged ? "#DC2626" : "#5F635C"} />
                  <div className="inside__name">{ing.name}</div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="block">
          <StepTitle n={2}>Ask before you eat</StepTitle>
          <div className="ask">
            <div className="ask__top">
              <div className="ask__malay">"{r.vendorQuestion.malay}"</div>
              <button type="button" className="ask__play" aria-label="Play out loud" onClick={() => speak(r.vendorQuestion.malay)}><SpeakerIcon /></button>
            </div>
            <div className="ask__english">{r.vendorQuestion.english}</div>
          </div>
        </section>

        <button type="button" className="btn btn--green" onClick={onBack}><CameraIcon />Scan another snack</button>
      </div>
    </section>
  );
}
