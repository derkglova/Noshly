// Camera → capture → scanning → results as ONE screen, animated like snack-flow.html.
// All motion is CSS keyed off data-phase / data-step on .flow; this file only changes those.
//   phase: scan | capture | scanning | results
//   step:  0 idle · 1 checking · 2 identified ("Looks like X!") · 3 done ("Got it!")
import { useEffect, useRef, useState } from "react";
import Mascot from "../components/Mascot.jsx";
import { BackIcon, CloseIcon, FlashIcon, GalleryIcon, GearIcon } from "../components/Icons.jsx";
import ResultsBody from "./ResultsBody.jsx";
import { scanPhoto } from "../api.js";
import { describeNeeds } from "../needs.js";

const PHRASES = [
  ["Sedap", "delicious"], ["Kurang manis", "less sweet, please"], ["Tak nak pedas", "not spicy, please"],
  ["Bungkus", "takeaway"], ["Makan sini", "eating here"], ["Berapa?", "how much?"], ["Terima kasih", "thank you"],
];
// Shortest time each scanning step stays on screen, so a fast ILMU answer still reads as a sequence.
const MIN_CHECKING_MS = 900;
const MIN_IDENTIFIED_MS = 700;

export default function ScanFlow({ needs, initialFile, onSettings, onFail }) {
  const [phase, setPhase] = useState("scan");
  const [step, setStep] = useState(0);
  const [photo, setPhoto] = useState(null);
  const [result, setResult] = useState(null);
  const [phrase, setPhrase] = useState(0);
  const video = useRef(null);
  const fallbackInput = useRef(null);
  const resultsBox = useRef(null);
  const flowBox = useRef(null);
  const frameBox = useRef(null);
  const run = useRef(null); // { controller, timers, ticker } of the scan in progress
  const [track, setTrack] = useState(null);
  const [torch, setTorch] = useState(null); // null = phone has no torch control

  // Live camera. No camera (permission denied, desktop, plain http on a phone): shutter opens the photo picker.
  useEffect(() => {
    let stream;
    let cancelled = false;
    navigator.mediaDevices
      ?.getUserMedia({ video: { facingMode: "environment", width: { ideal: 1920 } }, audio: false })
      .then((s) => {
        if (cancelled) return s.getTracks().forEach((t) => t.stop());
        stream = s;
        video.current.srcObject = s;
        const t = s.getVideoTracks()[0];
        setTrack(t);
        if (t.getCapabilities?.().torch) setTorch(false);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  useEffect(() => {
    fetch("/api/warmup", { method: "POST" }).catch(() => {}); // wake ILMU while you aim
    if (initialFile) start(initialFile);
    return stopRun;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function stopRun() {
    const r = run.current;
    if (!r) return;
    r.controller.abort();
    r.timers.forEach(clearTimeout);
    clearInterval(r.ticker);
    run.current = null;
  }

  async function start(file, crop) {
    stopRun();
    const r = { controller: new AbortController(), timers: [], ticker: null };
    run.current = r;
    const later = (ms, fn) => r.timers.push(setTimeout(fn, ms));
    const startedAt = Date.now();

    setPhoto((old) => {
      if (old) URL.revokeObjectURL(old);
      return URL.createObjectURL(file);
    });
    setResult(null);
    setPhase("capture");
    setStep(0);
    later(140, () => {
      setPhase("scanning");
      setStep(1);
      setPhrase(0);
      r.ticker = setInterval(() => setPhrase((p) => (p + 1) % PHRASES.length), 2600);
    });

    try {
      const res = await scanPhoto(file, describeNeeds(needs), r.controller.signal, crop);
      if (r.controller.signal.aborted) return;
      setResult(res);
      later(Math.max(0, 140 + MIN_CHECKING_MS - (Date.now() - startedAt)), () => {
        setStep(2);
        later(MIN_IDENTIFIED_MS, () => {
          setStep(3);
          later(650, () => {
            clearInterval(r.ticker);
            setPhase("results");
          });
        });
      });
    } catch (e) {
      if (r.controller.signal.aborted) return;
      stopRun();
      onFail({ notFood: e.status === 422, message: e.message }, URL.createObjectURL(file));
    }
  }

  function again() {
    stopRun();
    if (resultsBox.current) resultsBox.current.scrollTop = 0;
    setPhase("scan");
    setStep(0);
  }

  function shoot() {
    if (phase !== "scan") return;
    const v = video.current;
    if (!track || !v.videoWidth) return fallbackInput.current.click();
    const canvas = document.createElement("canvas");
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    canvas.getContext("2d").drawImage(v, 0, 0);
    const crop = frameCrop(v);
    canvas.toBlob((blob) => blob && start(blob, crop), "image/jpeg", 0.9);
  }

  // The part of the camera image inside the green frame (+8% margin), in image pixels.
  // The video fills the screen with object-fit: cover, so undo that scale and offset.
  function frameCrop(v) {
    const box = flowBox.current.getBoundingClientRect();
    const f = frameBox.current.getBoundingClientRect();
    const s = Math.max(box.width / v.videoWidth, box.height / v.videoHeight);
    const dx = (box.width - v.videoWidth * s) / 2;
    const dy = (box.height - v.videoHeight * s) / 2;
    const m = f.width * 0.08;
    const x = Math.max(0, (f.left - box.left - m - dx) / s);
    const y = Math.max(0, (f.top - box.top - m - dy) / s);
    const right = Math.min(v.videoWidth, (f.right - box.left + m - dx) / s);
    const bottom = Math.min(v.videoHeight, (f.bottom - box.top + m - dy) / s);
    return { x, y, w: right - x, h: bottom - y };
  }

  function pick(e) {
    const file = e.target.files[0];
    e.target.value = ""; // lets you pick the same photo again
    if (file) start(file);
  }

  function toggleTorch() {
    track.applyConstraints({ advanced: [{ torch: !torch }] }).then(() => setTorch(!torch), () => {});
  }

  return (
    <section className="flow" ref={flowBox} data-phase={phase} data-step={step}>
      <div className="photo">
        <video ref={video} autoPlay playsInline muted hidden={!track || phase !== "scan"} />
        {photo && phase !== "scan" && <img src={photo} alt="Your food photo" />}
        <div className="sweep" />
      </div>
      <div className="frame" ref={frameBox}><i /><i /><i /><i /></div>
      <div className="flash" />

      <div className="tb tb-scan">
        <button type="button" className="round-btn glass" aria-label="My food needs" onClick={onSettings}><GearIcon /></button>
        <div className="glass-pill glass">Point at the food</div>
        {torch === null
          ? <div className="spacer-44" />
          : <button type="button" className={`round-btn glass${torch ? " is-on" : ""}`} aria-label="Flash" aria-pressed={torch} onClick={toggleTorch}><FlashIcon /></button>}
      </div>
      <div className="tb tb-scanning">
        <button type="button" className="round-btn glass" aria-label="Cancel scan" onClick={again}><CloseIcon /></button>
        <div className="glass-pill glass"><span className="dot pulse" />Scanning</div>
        <div className="spacer-44" />
      </div>
      <div className="tb tb-results">
        <button type="button" className="round-btn glass" aria-label="Back to scanner" onClick={again}><BackIcon /></button>
      </div>

      <div className="flow-sheet">
        <div className="dz dz-hungry dz-hungry--mascot"><Mascot mood="hungry" size={112} /></div>
        <div className="dz dz-hungry dz-hungry--bubble">Get close, good light!</div>

        <div className="c-scan">
          <label className="gallery-btn" aria-label="Choose from gallery">
            <GalleryIcon />
            <input type="file" accept="image/*" className="visually-hidden" onChange={pick} />
          </label>
          <button type="button" className="shutter" aria-label="Take a photo" onClick={shoot}><span /></button>
          <div className="spacer-52" />
          <input ref={fallbackInput} type="file" accept="image/*" capture="environment" className="visually-hidden" tabIndex={-1} onChange={pick} />
        </div>

        <div className="c-scanning">
          <div className="scan-head">
            <div className="scan-head__mascot">
              <div className="m-look"><Mascot mood="scan" size={76} /></div>
              <div className="m-found"><Mascot mood="found" size={76} /></div>
            </div>
            <div className="scan-head__text">
              <div className="st st1"><div className="st__title">Checking your food…</div><div className="st__sub">Usually about 10 seconds</div></div>
              <div className="st st2"><div className="st__title">Looks like {result?.name}!</div><div className="st__sub">Now checking allergens</div></div>
              <div className="st st3"><div className="st__done">Got it!</div></div>
            </div>
          </div>
          <div className="bars">
            {["Photo", "Identify", "Allergens"].map((label, i) => (
              <div key={label}><div className={`bar b${i + 1}`}><i /></div><div className="bar__label">{label}</div></div>
            ))}
          </div>
          <div key={phrase} className="phrase">
            <span className="phrase__ms">{PHRASES[phrase][0]}</span> means <span>{PHRASES[phrase][1]}</span>
          </div>
        </div>

        <div className="c-results" ref={resultsBox}>
          {result && <ResultsBody result={result} needs={needs} onAgain={again} />}
        </div>
      </div>
    </section>
  );
}
