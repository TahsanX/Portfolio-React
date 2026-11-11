import { useEffect, useState } from "react";
import { nav, profile } from "../data/profile";
import { navigateToId, pathForId } from "../lib/scroll";

export default function Header({ active, menuOpen, onToggleMenu }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`header ${scrolled && !menuOpen ? "scrolled" : ""} ${menuOpen ? "text-[#f2f2f2]" : ""}`}
    >
      <div className="wrap relative flex h-full items-center justify-between">
        <a href="/" onClick={navigateToId("hero")} className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`display grid size-[30px] place-items-center text-[18px] leading-none ${
              menuOpen ? "bg-accent text-ink" : "bg-ink text-paper"
            }`}
          >
            T
          </span>
          <span className="display text-[22px] leading-none tracking-[0.02em]">
            {profile.first} {profile.last}
          </span>
          <span className="mono hidden border-l border-current/25 pl-3 text-[9.5px] opacity-60 sm:inline">
            {profile.role}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[clamp(18px,2.4vw,38px)] lg:flex"
        >
          {nav.map((item) => (
            <a
              key={item.id}
              href={pathForId(item.id)}
              onClick={navigateToId(item.id)}
              className={`nav-link ${active === item.id ? "active" : ""}`}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={profile.resume} download className="btn btn--solid btn--sm hidden sm:inline-flex">
            Resume
          </a>
          <button
            type="button"
            onClick={onToggleMenu}
            className={`btn btn--sm lg:hidden ${menuOpen ? "border-[#f2f2f2]" : "btn--ghost"}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
