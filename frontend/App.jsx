import { useEffect, useRef, useState } from "react";
import Scanner from "./screens/Scanner.jsx";
import Scanning from "./screens/Scanning.jsx";
import Results from "./screens/Results.jsx";
import { scanPhoto } from "./api.js";
import { SAMPLE_RESULT } from "./sampleResult.js";

export default function App() {
  const [screen, setScreen] = useState("scanner");
  const [photo, setPhoto] = useState(null);   // preview URL of the user's photo; null for samples
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const current = useRef(null);                // AbortController of the scan in progress

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  async function startScan(getResult, photoUrl) {
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;

    setPhoto((old) => {
      if (old) URL.revokeObjectURL(old);
      return photoUrl;
    });
    setResult(null);
    setError("");
    setScreen("scanning");

    try {
      const r = await getResult(controller.signal);
      if (!controller.signal.aborted) setResult(r);
    } catch (e) {
      if (controller.signal.aborted) return;
      setError(e.message);
      setScreen("scanner");
    }
  }

  const scanFile = (file) => startScan((signal) => scanPhoto(file, signal), URL.createObjectURL(file));
  const scanSample = () => startScan(() => new Promise((r) => setTimeout(() => r(SAMPLE_RESULT), 2200)), null);

  function toScanner() {
    current.current?.abort();
    setScreen("scanner");
  }

  return (
    <main className="app">
      {screen === "scanner" && <Scanner error={error} onPhoto={scanFile} onSample={scanSample} />}
      {screen === "scanning" && (
        <Scanning photo={photo} finished={result !== null} onCancel={toScanner} onDone={() => setScreen("results")} />
      )}
      {screen === "results" && <Results result={result} photo={photo} onBack={toScanner} />}
    </main>
  );
}
