import { useEffect, useState } from "react";

const SCRIPT = [
  { cmd: "whoami", out: "tahsan-zahid — software engineer / ai engineer" },
  { cmd: "cat stack.txt", out: "react · next.js · node · fastapi · langchain · pytorch" },
  { cmd: "ls ./projects", out: "territory-runner  aeroshare  research-pilot  scrollwise" },
  { cmd: "git status", out: "on branch main — open to new work" },
];

const ALL_LINES = SCRIPT.flatMap((s) => [
  { kind: "cmd", text: s.cmd },
  { kind: "out", text: s.out },
]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Types the session out once `start` flips true (after the loader clears).
export default function Terminal({ start, barClass = "" }) {
  const [lines, setLines] = useState([]);
  const [typing, setTyping] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLines(ALL_LINES);
      setFinished(true);
      return;
    }

    let cancelled = false;
    (async () => {
      await sleep(500);
      for (const step of SCRIPT) {
        for (let i = 1; i <= step.cmd.length; i++) {
          if (cancelled) return;
          setTyping(step.cmd.slice(0, i));
          await sleep(42);
        }
        await sleep(180);
        if (cancelled) return;
        setTyping("");
        setLines((prev) => [...prev, { kind: "cmd", text: step.cmd }]);
        await sleep(160);
        if (cancelled) return;
        setLines((prev) => [...prev, { kind: "out", text: step.out }]);
        await sleep(420);
      }
      if (!cancelled) setFinished(true);
    })();

    return () => {
      cancelled = true;
      setLines([]);
      setTyping("");
      setFinished(false);
    };
  }, [start]);

  return (
    <div className="term">
      <div className={`term-bar ${barClass}`}>
        <span className="term-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mono text-[10px] text-[#8b8b8b]">tahsan@portfolio : ~</span>
      </div>
      <div className="term-body" aria-label="Terminal introduction">
        {lines.map((l, i) =>
          l.kind === "cmd" ? (
            <span key={i} className="ln">
              <span className="prompt">$</span> {l.text}
            </span>
          ) : (
            <span key={i} className="ln out">
              {l.text}
            </span>
          )
        )}
        <span className="ln">
          <span className="prompt">$</span> {typing}
          <span className="caret">▮</span>
        </span>
      </div>
      <div className="term-foot">
        <span>{finished ? "session ready" : "running"}</span>
        <span>zsh · utf-8</span>
      </div>
    </div>
  );
}
