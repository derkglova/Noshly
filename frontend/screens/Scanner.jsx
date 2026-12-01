// Live camera fills the screen. Shutter grabs a frame; gallery picks a photo.
// No camera (permission denied, desktop, plain http on a phone): shutter opens the phone's photo picker.
import { useEffect, useRef, useState } from "react";
import Mascot from "../components/Mascot.jsx";
import { FlashIcon, GalleryIcon, GearIcon } from "../components/Icons.jsx";

export default function Scanner({ onPhoto, onSettings }) {
  const video = useRef(null);
  const fallbackInput = useRef(null);
  const [track, setTrack] = useState(null);
  const [torch, setTorch] = useState(null); // null = phone has no torch control

  useEffect(() => {
    fetch("/api/warmup", { method: "POST" }).catch(() => {}); // wake ILMU while you aim
  }, []);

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
      .catch(() => {}); // fall back to the photo picker
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  function shoot() {
    const v = video.current;
    if (!track || !v.videoWidth) return fallbackInput.current.click();
    const canvas = document.createElement("canvas");
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    canvas.getContext("2d").drawImage(v, 0, 0);
    canvas.toBlob((blob) => blob && onPhoto(blob), "image/jpeg", 0.9);
  }

  function toggleTorch() {
    track.applyConstraints({ advanced: [{ torch: !torch }] }).then(() => setTorch(!torch), () => {});
  }

  function pick(e) {
    const file = e.target.files[0];
    e.target.value = ""; // lets you pick the same photo again
    if (file) onPhoto(file);
  }

  return (
    <section className="screen screen--camera">
      <video ref={video} className="camera-media" autoPlay playsInline muted hidden={!track} />
      <div className="corners corners--scanner"><i /><i /><i /><i /></div>

      <div className="camera-top">
        <button type="button" className="round-btn glass" aria-label="My food needs" onClick={onSettings}><GearIcon /></button>
        <div className="glass-pill glass">Point at the food</div>
        {torch === null
          ? <div className="spacer-44" />
          : <button type="button" className={`round-btn glass${torch ? " is-on" : ""}`} aria-label="Flash" aria-pressed={torch} onClick={toggleTorch}><FlashIcon /></button>}
      </div>

      <div className="sheet sheet--scanner">
        <div className="shutter-row">
          <label className="gallery-btn" aria-label="Choose from gallery">
            <GalleryIcon />
            <input type="file" accept="image/*" className="visually-hidden" onChange={pick} />
          </label>
          <button type="button" className="shutter" aria-label="Take a photo" onClick={shoot}><span /></button>
          <div className="gallery-btn gallery-btn--spacer" />
        </div>
        <input ref={fallbackInput} type="file" accept="image/*" capture="environment" className="visually-hidden" tabIndex={-1} onChange={pick} />
      </div>

      <Mascot mood="hungry" size={112} className="scanner-mascot" />
      <div className="scanner-bubble">Get close, good light!</div>
    </section>
  );
}
