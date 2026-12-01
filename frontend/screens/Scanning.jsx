// Your photo stays on screen while placeholder blocks load underneath.
// Identify pulses first, then Allergens, until the result arrives (finished) → onDone.
import { useEffect, useState } from "react";
import Mascot from "../components/Mascot.jsx";
import { CloseIcon } from "../components/Icons.jsx";

const STEPS = ["Photo", "Identify", "Allergens"];

export default function Scanning({ photo, finished, onCancel, onDone }) {
  const [step, setStep] = useState(1); // index of the step in progress; Photo is already done

  useEffect(() => {
    const timer = setTimeout(() => setStep((s) => Math.max(s, 2)), 1600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!finished) return;
    setStep(STEPS.length);
    const timer = setTimeout(onDone, 400);
    return () => clearTimeout(timer);
  }, [finished, onDone]);

  return (
    <section className="screen screen--camera">
      <img className="camera-media" src={photo} alt="Your food photo" />
      <div className="scan-area"><div className="band" /></div>
      <div className="corners corners--scanning"><i /><i /><i /><i /></div>

      <div className="camera-top">
        <button type="button" className="round-btn glass" aria-label="Cancel scan" onClick={onCancel}><CloseIcon /></button>
        <div className="glass-pill glass"><span className="dot pulse" />Scanning</div>
        <div className="spacer-44" />
      </div>

      <div className="sheet sheet--scanning">
        <div className="scan-status">
          <Mascot mood="scanning" size={76} />
          <div>
            <div className="scan-status__title">Looking at the layers…</div>
            <div className="scan-status__sub">Just a few seconds</div>
          </div>
        </div>

        <div className="scan-steps">
          {STEPS.map((label, i) => (
            <div key={label} className={`scan-step${i < step ? " is-done" : i === step ? " is-active" : ""}`}>
              <div className="scan-step__bar" />
              <div className="scan-step__label">{label}</div>
            </div>
          ))}
        </div>

        <div className="skeleton shimmer">
          <div style={{ width: "58%", height: 26 }} />
          <div style={{ width: "38%", height: 14 }} />
          <div className="skeleton__card" />
          <div className="skeleton__chips"><div style={{ width: 80 }} /><div style={{ width: 100 }} /><div style={{ width: 64 }} /></div>
        </div>
      </div>
    </section>
  );
}
