// Daun the mascot. Poses live in mascots.js; animations are the dv- classes in styles.css (respect reduce-motion).
// mood: hi | scan | found | hmm | hungry | notes | menu | achoo | spicy
import { MASCOTS } from "./mascots.js";

export default function Mascot({ mood, size, className }) {
  const svg = MASCOTS[mood].replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
  return <span className={className} style={{ display: "block", width: size, height: size }} dangerouslySetInnerHTML={{ __html: svg }} />;
}
