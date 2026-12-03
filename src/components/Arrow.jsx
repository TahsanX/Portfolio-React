// Inline ↗ glyph. The latin font subsets don't include the arrows block, so an
// SVG keeps the stroke weight consistent instead of falling back to a system font.
const PATHS = {
  up: "M12 19V5M6 11l6-6 6 6",
  left: "M15 6l-6 6 6 6",
  right: "M9 6l6 6-6 6",
  "up-right": "M7 17 17 7M8 7h9v9",
};

export default function Arrow({ size = 16, direction = "up-right" }) {
  const d = PATHS[direction] ?? PATHS["up-right"];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
