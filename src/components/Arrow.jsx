// Inline ↗ glyph. The latin font subsets don't include the arrows block, so an
// SVG keeps the stroke weight consistent instead of falling back to a system font.
export default function Arrow({ size = 16, direction = "up-right" }) {
  const d = direction === "up" ? "M12 19V5M6 11l6-6 6 6" : "M7 17 17 7M8 7h9v9";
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
