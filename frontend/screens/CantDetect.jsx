// Not food / not recognised (notFood), or the scan failed for another reason.
import Mascot from "../components/Mascot.jsx";
import { CameraIcon, CloseIcon, CloserIcon, LightIcon, OneFoodIcon } from "../components/Icons.jsx";

const TIPS = [
  { icon: <CloserIcon />, label: "Get closer" },
  { icon: <LightIcon />, label: "More light" },
  { icon: <OneFoodIcon />, label: <>One food<br />at a time</> },
];

export default function CantDetect({ photo, notFood, message, onRetake, onPhoto }) {
  function pick(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (file) onPhoto(file);
  }

  return (
    <section className="screen screen--camera">
      <div className="blurred-photo">{photo && <img src={photo} alt="" />}</div>
      <div className="q q1">?</div>
      <div className="q q2">?</div>
      <div className="q q3">?</div>

      <div className="camera-top">
        <button type="button" className="round-btn glass" aria-label="Close" onClick={onRetake}><CloseIcon /></button>
        <div className="glass-pill glass">{notFood ? "No match found" : "Scan failed"}</div>
        <div className="spacer-44" />
      </div>

      <div className="sheet sheet--cant">
        <div className="cant-text">
          {notFood ? <h1>Hmm, I can't tell<br />what this is</h1> : <h1>Hmm, that<br />didn't work</h1>}
          <p>{notFood ? "Let's try that again." : message}</p>
        </div>
        <div className="tips">
          {TIPS.map((t, i) => <div key={i} className="tip">{t.icon}<div>{t.label}</div></div>)}
        </div>
        <div className="cant-actions">
          <button type="button" className="btn btn--green btn--tall" onClick={onRetake}><CameraIcon size={22} />Snap another</button>
          <label className="text-btn text-btn--center">
            Choose from gallery
            <input type="file" accept="image/*" className="visually-hidden" onChange={pick} />
          </label>
        </div>
      </div>

      <Mascot mood="teary" size={200} className="cant-mascot" />
    </section>
  );
}
