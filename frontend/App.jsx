import { useEffect, useState } from "react";
import Setup from "./screens/Setup.jsx";
import ScanFlow from "./screens/ScanFlow.jsx";
import CantDetect from "./screens/CantDetect.jsx";
import FoodNeeds from "./screens/FoodNeeds.jsx";
import { EMPTY_NEEDS, loadNeeds, saveNeeds } from "./needs.js";

const saved = loadNeeds();

export default function App() {
  const [needs, setNeeds] = useState(saved || EMPTY_NEEDS);
  const [screen, setScreen] = useState(saved ? "scan" : "setup");
  const [failure, setFailure] = useState(null); // { notFood, message, photo }
  const [retryFile, setRetryFile] = useState(null); // photo picked on "Can't detect", scanned on arrival

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  function updateNeeds(n) {
    setNeeds(n);
    saveNeeds(n);
    setScreen("scan");
  }

  function fail(f, photo) {
    if (failure?.photo) URL.revokeObjectURL(failure.photo);
    setFailure({ ...f, photo });
    setScreen("cantDetect");
  }

  function toScan(file = null) {
    setRetryFile(file);
    setScreen("scan");
  }

  return (
    <main className="app">
      {screen === "setup" && <Setup initial={needs} onDone={updateNeeds} />}
      {screen === "scan" && (
        <ScanFlow needs={needs} initialFile={retryFile} onSettings={() => setScreen("needs")} onFail={fail} />
      )}
      {screen === "cantDetect" && (
        <CantDetect photo={failure.photo} notFood={failure.notFood} message={failure.message}
          onRetake={() => toScan()} onPhoto={(file) => toScan(file)} />
      )}
      {screen === "needs" && <FoodNeeds initial={needs} onSave={updateNeeds} onBack={() => toScan()} />}
    </main>
  );
}
