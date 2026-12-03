// Results content shown inside the sheet once the scan is done (see ScanFlow).
// Each block has class "rv" and a --d delay so they slide in one after another.
import { useRef, useState } from "react";
import { CameraIcon, ChilliIcon, CheckIcon, FoodIcon, ShieldIcon, SpeakerIcon, WarnIcon } from "../components/Icons.jsx";
import { beforeYouEat, isFlagged } from "../needs.js";

const ROW_ICONS = { warn: WarnIcon, shield: ShieldIcon, chilli: ChilliIcon, check: (p) => <CheckIcon size={20} width={2.4} {...p} /> };
const ICON_STROKE = { red: "#DC2626", good: "#FFFFFF", grey: "#5F635C" }; // WarnIcon ignores it (always yellow)

// Most browsers have no Malay voice; Indonesian sounds close enough. Chrome loads its voice list late,
// so keep it updated instead of reading it once.
let voices = [];
if ("speechSynthesis" in window) {
  voices = speechSynthesis.getVoices();
  speechSynthesis.addEventListener("voiceschanged", () => (voices = speechSynthesis.getVoices()));
}

function malayVoice() {
  const lang = (v) => v.lang.toLowerCase().replace("_", "-");
  return voices.find((v) => lang(v).startsWith("ms")) || voices.find((v) => lang(v).startsWith("id"));
}

// onDone runs when the voice finishes (or fails), to stop the button animation.
function speak(text, onDone) {
  if (!("speechSynthesis" in window)) return onDone();
  if (!voices.length) voices = speechSynthesis.getVoices();
  const u = new SpeechSynthesisUtterance(text);
  const voice = malayVoice();
  if (voice) {
    u.voice = voice;
    u.lang = voice.lang;
  }
  u.rate = 0.9;
  u.onend = onDone;
  u.onerror = (e) => e.error !== "interrupted" && e.error !== "canceled" && onDone(); // re-tap cuts the old one off
  // iPhone: website sound is muted by the silent switch unless the page asks for "playback" audio.
  if (navigator.audioSession) navigator.audioSession.type = "playback";
  // iPhone drops a speak() that comes right after cancel(), so only cancel when something is playing.
  if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  speechSynthesis.resume(); // Chrome sometimes gets stuck paused and stays silent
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

export default function ResultsBody({ result: r, needs, onAgain }) {
  const [showGuesses, setShowGuesses] = useState(false);
  const [talking, setTalking] = useState(false);
  const fallback = useRef(null);
  const stop = () => {
    clearTimeout(fallback.current);
    setTalking(false);
  };

  // Tap once: speak. Tap again while it talks: stop.
  function play() {
    if (talking) {
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      return stop();
    }
    setTalking(true);
    speak(r.vendorQuestion.malay, stop);
    clearTimeout(fallback.current);
    fallback.current = setTimeout(stop, 6000); // in case the phone never says it finished
  }

  const ingredients = [...r.ingredients].sort((a, b) => isFlagged(b, needs, r) - isFlagged(a, needs, r));

  return (
    <>
      <div className="dish rv" style={{ "--d": "280ms" }}>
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

      <section className="block rv" style={{ "--d": "370ms" }}>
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

      <section className="block rv" style={{ "--d": "460ms" }}>
        <div className="inside-head">
          <h2>What's inside</h2>
          {ingredients.length > 4 && <span>Swipe for more</span>}
        </div>
        <div className="cards">
          {ingredients.map((ing, i) => {
            const flagged = isFlagged(ing, needs, r);
            return (
              <div key={i} className={`card${flagged ? " is-flagged" : ""}`}>
                <FoodIcon name={ing.icon} size={26} stroke={flagged ? "#DC2626" : "#5F635C"} />
                <div className="card__name">{ing.name}</div>
                {flagged && <div className="card__badge" role="img" aria-label="Warning"><WarnIcon size={26} /></div>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="block rv" style={{ "--d": "550ms" }}>
        <StepTitle n={2}>Ask before you eat</StepTitle>
        <div className="ask">
          <div className="ask__top">
            <div className="ask__malay">"{r.vendorQuestion.malay}"</div>
            <button type="button" className={`ask__play${talking ? " is-talking" : ""}`} aria-label={talking ? "Stop" : "Play out loud"} aria-pressed={talking} onClick={play}><SpeakerIcon /></button>
          </div>
          <div className="ask__english">{r.vendorQuestion.english}</div>
        </div>
      </section>

      <button type="button" className="btn btn--green rv" style={{ "--d": "640ms" }} onClick={onAgain}><CameraIcon />Scan another snack</button>
      <div aria-hidden="true" style={{ flex: "0 0 4px" }} />
    </>
  );
}
