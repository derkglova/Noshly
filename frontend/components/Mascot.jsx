// Daun the mascot. Each SVG carries its own animation (and respects reduce-motion).
import foodRules from "../mascot/daun-08-upside-down-menu.svg";
import allergies from "../mascot/daun-09-achoo.svg";
import spice from "../mascot/daun-10-too-spicy.svg";
import hungry from "../mascot/daun-02-hungry.svg";
import scanning from "../mascot/daun-03-scanning-magnifier.svg";
import bite from "../mascot/daun-05-took-a-bite.svg";
import teary from "../mascot/daun-06-cant-tell-teary.svg";
import notes from "../mascot/daun-07-taking-notes.svg";

const MOODS = { foodRules, allergies, spice, hungry, scanning, bite, teary, notes };

export default function Mascot({ mood, size, className }) {
  return <img className={className} src={MOODS[mood]} width={size} height={size} alt="" draggable="false" />;
}
