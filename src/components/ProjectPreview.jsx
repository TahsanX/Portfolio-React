import { useState } from "react";
import Picture from "./Picture";
import Arrow from "./Arrow";

// One preview, or a small gallery you can step through. The arrows sit beside
// the link rather than inside it, so clicking one never opens the project.
export default function ProjectPreview({ images, href, title, sizes, contain = false, className = "" }) {
  const [index, setIndex] = useState(0);
  const many = images.length > 1;
  const step = (delta) => setIndex((i) => (i + delta + images.length) % images.length);

  return (
    <div
      className={`preview-frame relative overflow-hidden border border-current/15 bg-[linear-gradient(135deg,rgb(255_92_0/0.07),rgb(0_0_0/0.05))] ${className}`}
    >
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${title}`}
        className="absolute inset-0 block"
      >
        <Picture
          src={images[index]}
          alt={`${title} screenshot ${many ? index + 1 : ""}`.trim()}
          sizes={sizes}
          wrapperClass="absolute inset-0 block"
          className={`h-full w-full transition-transform duration-700 ease-brand group-hover:scale-[1.04] ${
            contain ? "object-contain p-4" : "object-cover object-top"
          }`}
        />
      </a>

      {many && (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={`Previous ${title} screenshot`}
            className="preview-nav left-2"
          >
            <Arrow size={14} direction="left" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={`Next ${title} screenshot`}
            className="preview-nav right-2"
          >
            <Arrow size={14} direction="right" />
          </button>
          <span className="mono pointer-events-none absolute bottom-2 right-2 bg-ink/70 px-2 py-1 text-[9px] text-paper">
            {index + 1}/{images.length}
          </span>
        </>
      )}
    </div>
  );
}
