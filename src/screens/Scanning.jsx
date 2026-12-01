import { useEffect, useState } from "react";
import Thumb from "../components/Thumb.jsx";
import Topbar from "../components/Topbar.jsx";

const STEPS = ["Reading your photo", "Matching Malaysian food", "Checking ingredients & allergens"];

// Fake progress: steps tick over, then onDone moves to Results.
export default function Scanning({ onCancel, onDone }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 600),
      setTimeout(() => setStep(2), 1600),
      setTimeout(() => setStep(STEPS.length), 2200),
      setTimeout(onDone, 2550),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <section className="screen">
      <Topbar title="Checking your snack" buttonLabel="Cancel scan" onButton={onCancel}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </Topbar>

      <div className="viewfinder">
        <Thumb kind="lapis" />
        <span className="corner corner--tl" /><span className="corner corner--tr" />
        <span className="corner corner--bl" /><span className="corner corner--br" />
        <span className="sweep" />
      </div>

      <div className="thinking">
        <svg className="mascot mascot--tilt" width="64" height="64" viewBox="0 0 150 150" aria-hidden="true">
          <path d="M75 22 C70 8 82 2 92 6 C86 12 82 18 78 24 Z" fill="#15803D" />
          <path d="M20 96 C20 52 44 26 75 26 C106 26 130 52 130 96 C130 122 108 134 75 134 C42 134 20 122 20 96 Z" fill="#22C55E" />
          <ellipse cx="62" cy="84" rx="6" ry="8" fill="#111111" />
          <ellipse cx="96" cy="84" rx="6" ry="8" fill="#111111" />
          <ellipse cx="48" cy="100" rx="8" ry="5" fill="#86EFAC" />
          <ellipse cx="108" cy="100" rx="8" ry="5" fill="#86EFAC" />
          <circle cx="80" cy="106" r="5" fill="#111111" />
        </svg>
        <div>
          <div className="thinking__title">Hmm, let me look…</div>
          <div className="thinking__sub">Usually takes a few seconds</div>
        </div>
      </div>

      <ul className="steps">
        {STEPS.map((label, i) => (
          <li key={label} className={`step${i < step ? " is-done" : i === step ? " is-active" : ""}`}>
            <span className="step__dot" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
