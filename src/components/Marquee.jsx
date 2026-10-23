// Two identical groups side by side; the track slides -50% and loops seamlessly.
export default function Marquee({ items, speed = "28s", reverse = false, className = "", itemClass = "" }) {
  const group = (hidden) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span key={i} className={`flex items-center ${itemClass}`}>
          {item}
          <span className="text-accent px-[clamp(16px,2.4vw,34px)]">✕</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee ${reverse ? "rev" : ""} ${className}`} style={{ "--speed": speed }}>
      <div className="marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
