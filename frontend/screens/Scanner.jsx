import Thumb from "../components/Thumb.jsx";

const SAMPLES = [
  { kind: "lapis", label: "Kuih lapis" },
  { kind: "onde", label: "Onde-onde" },
  { kind: "nasi", label: "Nasi lemak" },
];

export default function Scanner({ error, onPhoto, onSample }) {
  function pick(e) {
    const file = e.target.files[0];
    e.target.value = ""; // lets you pick the same photo again
    if (file) onPhoto(file);
  }

  return (
    <section className="screen screen--scanner">
      <div className="hero">
        <div className="bubble">What are we eating today?</div>
        <svg className="mascot mascot--bob" width="150" height="150" viewBox="0 0 150 150" aria-hidden="true">
          <path d="M75 22 C70 8 82 2 92 6 C86 12 82 18 78 24 Z" fill="#15803D" />
          <ellipse cx="75" cy="140" rx="40" ry="5" fill="#E5E7EB" />
          <path d="M20 96 C20 52 44 26 75 26 C106 26 130 52 130 96 C130 122 108 134 75 134 C42 134 20 122 20 96 Z" fill="#22C55E" />
          <path d="M34 70 C40 50 54 38 70 34" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.5" />
          <ellipse className="eye" cx="58" cy="88" rx="6" ry="8" fill="#111111" />
          <ellipse className="eye" cx="92" cy="88" rx="6" ry="8" fill="#111111" />
          <ellipse cx="46" cy="102" rx="8" ry="5" fill="#86EFAC" />
          <ellipse cx="104" cy="102" rx="8" ry="5" fill="#86EFAC" />
          <path d="M66 104 Q75 112 84 104" stroke="#111111" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
        <div className="hero__text">
          <h1>Not sure what<br />that kuih is?</h1>
          <p>Snap it. I'll tell you what it is,<br />what's in it, and what to ask.</p>
        </div>
      </div>

      <div className="actions">
        <label className="btn btn--primary">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>
          Take a photo
          <input type="file" accept="image/*" capture="environment" className="visually-hidden" onChange={pick} />
        </label>
        <label className="btn btn--outline">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5-9 9" /></svg>
          Choose from gallery
          <input type="file" accept="image/*" className="visually-hidden" onChange={pick} />
        </label>

        <div className="samples" role="group" aria-label="Try a sample">
          {SAMPLES.map((s) => (
            <button key={s.kind} type="button" className="sample" onClick={onSample}>
              <Thumb kind={s.kind} small />
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <p className="toast" role="status" hidden={!error}>{error}</p>
    </section>
  );
}
