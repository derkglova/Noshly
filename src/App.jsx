import { useEffect, useState } from "react";
import Scanner from "./screens/Scanner.jsx";
import Scanning from "./screens/Scanning.jsx";
import Results from "./screens/Results.jsx";

export default function App() {
  const [screen, setScreen] = useState("scanner");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  const toScanner = () => setScreen("scanner");

  return (
    <main className="app">
      {screen === "scanner" && <Scanner onScan={() => setScreen("scanning")} />}
      {screen === "scanning" && <Scanning onCancel={toScanner} onDone={() => setScreen("results")} />}
      {screen === "results" && <Results onBack={toScanner} />}
    </main>
  );
}
