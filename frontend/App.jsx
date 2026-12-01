import { useEffect, useRef, useState } from "react";
import Setup from "./screens/Setup.jsx";
import Scanner from "./screens/Scanner.jsx";
import Scanning from "./screens/Scanning.jsx";
import Results from "./screens/Results.jsx";
import CantDetect from "./screens/CantDetect.jsx";
import FoodNeeds from "./screens/FoodNeeds.jsx";
import { scanPhoto } from "./api.js";
import { EMPTY_NEEDS, describeNeeds, loadNeeds, saveNeeds } from "./needs.js";

const saved = loadNeeds();

export default function App() {
  const [needs, setNeeds] = useState(saved || EMPTY_NEEDS);
  const [screen, setScreen] = useState(saved ? "scanner" : "setup");
  const [photo, setPhoto] = useState(null);     // preview URL of the photo being scanned
  const [result, setResult] = useState(null);
  const [failure, setFailure] = useState(null); // { notFood, message }
  const current = useRef(null);                 // AbortController of the scan in progress

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  async function scan(file) {
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;

    setPhoto((old) => {
      if (old) URL.revokeObjectURL(old);
      return URL.createObjectURL(file);
    });
    setResult(null);
    setScreen("scanning");

    try {
      const r = await scanPhoto(file, describeNeeds(needs), controller.signal);
      if (!controller.signal.aborted) setResult(r);
    } catch (e) {
      if (controller.signal.aborted) return;
      setFailure({ notFood: e.status === 422, message: e.message });
      setScreen("cantDetect");
    }
  }

  function toScanner() {
    current.current?.abort();
    setScreen("scanner");
  }

  function updateNeeds(n) {
    setNeeds(n);
    saveNeeds(n);
    setScreen("scanner");
  }

  return (
    <main className="app">
      {screen === "setup" && <Setup initial={needs} onDone={updateNeeds} />}
      {screen === "scanner" && <Scanner onPhoto={scan} onSettings={() => setScreen("needs")} />}
      {screen === "scanning" && (
        <Scanning photo={photo} finished={result !== null} onCancel={toScanner} onDone={() => setScreen("results")} />
      )}
      {screen === "results" && <Results result={result} photo={photo} needs={needs} onBack={toScanner} />}
      {screen === "cantDetect" && (
        <CantDetect photo={photo} notFood={failure.notFood} message={failure.message} onRetake={toScanner} onPhoto={scan} />
      )}
      {screen === "needs" && <FoodNeeds initial={needs} onSave={updateNeeds} onBack={toScanner} />}
    </main>
  );
}
