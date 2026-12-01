// CSS-drawn food placeholders: "lapis" (layered stripes), "onde" (two balls), "nasi" (plate).
const PARTS = { lapis: 9, onde: 2, nasi: 2 };

export default function Thumb({ kind, small = false }) {
  const count = small && kind === "lapis" ? 5 : PARTS[kind];
  return (
    <span className={`thumb thumb--${kind}${small ? " thumb--sm" : ""}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => <i key={i} />)}
    </span>
  );
}
