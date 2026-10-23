import { useEffect, useState } from "react";

const CAP_MS = 900;
const STEPS = [
  { at: 0, text: "booting portfolio" },
  { at: 0.45, text: "loading type + assets" },
  { at: 0.85, text: "mounting interface" },
];

// Skip entirely on a repeat visit in this tab, or when everything is already
// loaded by the time React mounts (warm cache) — a loader must never add delay.
function shouldSkip() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  try {
    if (sessionStorage.getItem("booted")) return true;
  } catch {
    /* storage blocked — fall through */
  }
  return document.readyState === "complete" && document.fonts?.status === "loaded";
}

export default function Loader({ onDone }) {
  const [skip] = useState(shouldSkip);
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(skip);

  useEffect(() => {
    if (skip) {
      onDone();
      return;
    }

    // Progress tracks real readiness; a time floor guarantees we finish by CAP_MS.
    let target = 0.2;
    let shown = 0;
    let raf;
    let hideTimer;
    const start = performance.now();
    const bump = (v) => (target = Math.max(target, v));

    document.fonts?.ready.then(() => bump(0.6));
    const onLoad = () => bump(1);
    if (document.readyState === "complete") bump(1);
    else window.addEventListener("load", onLoad, { once: true });

    const finish = () => {
      setDone(true);
      onDone();
      try {
        sessionStorage.setItem("booted", "1");
      } catch {
        /* ignore */
      }
      hideTimer = setTimeout(() => setGone(true), 800);
    };

    const tick = (now) => {
      const goal = Math.max(target, Math.min((now - start) / CAP_MS, 1));
      shown += (goal - shown) * 0.2;
      if (goal >= 1 && shown > 0.99) shown = 1;
      setPct(shown);
      if (shown >= 1) return finish();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hideTimer);
      window.removeEventListener("load", onLoad);
    };
  }, [skip, onDone]);

  if (gone) return null;

  const lines = STEPS.filter((s) => pct >= s.at);
  const counter = String(Math.round(pct * 100)).padStart(3, "0");

  return (
    <div className={`loader ${done ? "done" : ""}`} role="status" aria-label="Loading">
      <div className="dot-field absolute inset-0" style={{ "--dot-size": "26px", "--mask": "none" }} />
      <div className="relative w-[min(440px,calc(100vw-40px))]">
        <div className="display text-[clamp(44px,9vw,76px)] leading-none">
          Tahsan <span className="text-accent">Z</span>ahid
        </div>
        <div className="mono mt-6 min-h-[84px] space-y-1 text-[10.5px] text-[#9a9a9a]">
          {lines.map((l, i) => (
            <div key={l.text} className="flex justify-between">
              <span>
                <span className="text-accent">&gt;</span> {l.text}
              </span>
              <span>{i < lines.length - 1 || pct >= 1 ? "[ok]" : "…"}</span>
            </div>
          ))}
        </div>
        <div className="loader-bar mt-4">
          <i style={{ transform: `scaleX(${pct})` }} />
        </div>
        <div className="mono mt-3 flex justify-between text-[10px] text-[#9a9a9a]">
          <span>{pct >= 1 ? "ready" : "loading"}</span>
          <span className="text-[#f2f2f2]">{counter}%</span>
        </div>
      </div>
    </div>
  );
}
