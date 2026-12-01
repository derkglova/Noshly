export default function Topbar({ title, buttonLabel, onButton, children }) {
  return (
    <header className="topbar">
      <button type="button" className="icon-btn" aria-label={buttonLabel} onClick={onButton}>
        {children}
      </button>
      <div className="topbar__title">{title}</div>
      <div className="topbar__spacer" />
    </header>
  );
}
