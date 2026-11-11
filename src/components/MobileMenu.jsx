import { useEffect } from "react";
import { nav, profile } from "../data/profile";
import { navigateToId, pathForId } from "../lib/scroll";

export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div id="mobile-menu" className={`m-menu surface-dark ${open ? "open" : ""}`} aria-hidden={!open}>
      <div className="dot-field absolute inset-0" style={{ "--dot-size": "26px" }} />
      <nav aria-label="Mobile" className="wrap relative w-full">
        {nav.map((item, i) => (
          <a
            key={item.id}
            href={pathForId(item.id)}
            className="m-link"
            onClick={(e) => {
              navigateToId(item.id)(e);
              onClose();
            }}
            tabIndex={open ? 0 : -1}
          >
            <span className="mono text-accent">{String(i + 1).padStart(2, "0")}</span>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="wrap relative mt-auto flex w-full flex-wrap gap-x-8 gap-y-3 pb-10 pt-10 mono text-[10.5px] text-muted">
        <a href={profile.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
          GitHub
        </a>
        {profile.linkedin && (
          <a href={profile.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            LinkedIn
          </a>
        )}
        {profile.email && (
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>
            {profile.email}
          </a>
        )}
        <a href={profile.resume} download tabIndex={open ? 0 : -1}>
          Resume
        </a>
      </div>
    </div>
  );
}
