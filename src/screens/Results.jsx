import Thumb from "../components/Thumb.jsx";
import Topbar from "../components/Topbar.jsx";

// Placeholder until the backend returns real results in this shape.
const RESULT = {
  name: "Kuih Lapis",
  description: "Layered steamed cake, a sweet Malaysian kuih",
  ingredients: ["Rice flour", "Tapioca flour", "Coconut milk (santan)", "Sugar", "Pandan", "Food colouring"],
  notes: [
    { type: "ok", title: "Usually vegetarian", detail: "No meat or egg in the classic recipe" },
    { type: "warn", title: "Contains coconut", detail: "Skip it if you react to coconut" },
    { type: "info", title: "Often gluten-free", detail: "Made with rice and tapioca flour, but stalls may vary" },
  ],
  vendorQuestion: {
    malay: "Kuih ni ada guna telur atau kacang tak?",
    english: "Does this kuih have any egg or nuts?",
  },
};

const NOTE_ICONS = {
  ok: <path d="M5 12l5 5 9-10" />,
  warn: <path d="M12 7v6M12 17h.01" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
};

export default function Results({ onBack }) {
  const r = RESULT;
  return (
    <section className="screen">
      <Topbar title="Here's what I found" buttonLabel="Back to scanner" onButton={onBack}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </Topbar>

      <div className="food">
        <div className="food__media"><Thumb kind="lapis" /></div>
        <div className="food__text">
          <span className="pill">Likely match</span>
          <h1>{r.name}</h1>
          <p>{r.description}</p>
        </div>
      </div>

      <section className="block">
        <h2 className="label">Likely ingredients</h2>
        <div className="chips">
          {r.ingredients.map((item) => <span key={item} className="chip">{item}</span>)}
        </div>
      </section>

      <section className="block">
        <h2 className="label">Dietary &amp; allergen notes</h2>
        <div className="notes">
          {r.notes.map((n) => (
            <div key={n.title} className={`note note--${n.type}`}>
              <div className="note__icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{NOTE_ICONS[n.type]}</svg>
              </div>
              <div>
                <div className="note__title">{n.title}</div>
                <div className="note__detail">{n.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="ask">
        <div className="ask__head">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.8A8 8 0 1 1 21 12z" /></svg>
          <h2 className="label">Ask the vendor</h2>
        </div>
        <p className="ask__malay">“{r.vendorQuestion.malay}”</p>
        <p className="ask__english">{r.vendorQuestion.english}</p>
        <button type="button" className="btn-speak">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /></svg>
          Play out loud
        </button>
      </section>

      <div className="results__footer">
        <button type="button" className="btn btn--primary" onClick={onBack}>Scan another snack</button>
      </div>
    </section>
  );
}
