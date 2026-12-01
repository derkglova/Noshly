import Thumb from "../components/Thumb.jsx";
import Topbar from "../components/Topbar.jsx";

const NOTE_ICONS = {
  ok: <path d="M5 12l5 5 9-10" />,
  warn: <path d="M12 7v6M12 17h.01" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
};

export default function Results({ result: r, photo, onBack }) {
  const sure = r.confidence !== "low";
  return (
    <section className="screen">
      <Topbar title="Here's what I found" buttonLabel="Back to scanner" onButton={onBack}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </Topbar>

      <div className="food">
        <div className="food__media">{photo ? <img src={photo} alt={r.name} /> : <Thumb kind="lapis" />}</div>
        <div className="food__text">
          <span className={`pill${sure ? "" : " pill--unsure"}`}>{sure ? "Likely match" : "Not too sure"}</span>
          <h1>{r.name}</h1>
          <p>{r.description}</p>
        </div>
      </div>

      <section className="block">
        <h2 className="label">Likely ingredients</h2>
        <div className="chips">
          {r.ingredients.map((item, i) => <span key={i} className="chip">{item}</span>)}
        </div>
      </section>

      <section className="block">
        <h2 className="label">Dietary &amp; allergen notes</h2>
        <div className="notes">
          {r.notes.map((n, i) => (
            <div key={i} className={`note note--${n.type}`}>
              <div className="note__icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{NOTE_ICONS[n.type] || NOTE_ICONS.info}</svg>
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
