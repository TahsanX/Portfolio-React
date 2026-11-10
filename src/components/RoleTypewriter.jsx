import { useEffect, useState } from "react";

const TYPE_SPEED = 55;
const DELETE_SPEED = 32;
const HOLD_MS = 3200;
const LINE_GAP_MS = 150;
const GAP_MS = 400;

// Types each role two words at a time, one word per line (e.g. "AI" / "Engineer"),
// holds it, deletes it, then moves to the next role — looping forever.
export default function RoleTypewriter({ roles, className = "" }) {
  const [index, setIndex] = useState(0);
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [phase, setPhase] = useState("line1"); // line1 | line2 | holding | del2 | del1 | gap

  useEffect(() => {
    const [word1, word2 = ""] = roles[index].split(" ");
    let timer;

    if (phase === "line1") {
      if (line1.length < word1.length) {
        timer = setTimeout(() => setLine1(word1.slice(0, line1.length + 1)), TYPE_SPEED);
      } else {
        timer = setTimeout(() => setPhase("line2"), LINE_GAP_MS);
      }
    } else if (phase === "line2") {
      if (line2.length < word2.length) {
        timer = setTimeout(() => setLine2(word2.slice(0, line2.length + 1)), TYPE_SPEED);
      } else {
        timer = setTimeout(() => setPhase("holding"), HOLD_MS);
      }
    } else if (phase === "holding") {
      timer = setTimeout(() => setPhase("del2"), 10);
    } else if (phase === "del2") {
      if (line2.length > 0) {
        timer = setTimeout(() => setLine2(line2.slice(0, -1)), DELETE_SPEED);
      } else {
        timer = setTimeout(() => setPhase("del1"), LINE_GAP_MS);
      }
    } else if (phase === "del1") {
      if (line1.length > 0) {
        timer = setTimeout(() => setLine1(line1.slice(0, -1)), DELETE_SPEED);
      } else {
        timer = setTimeout(() => setPhase("gap"), GAP_MS);
      }
    } else if (phase === "gap") {
      setIndex((i) => (i + 1) % roles.length);
      setPhase("line1");
    }

    return () => clearTimeout(timer);
  }, [phase, line1, line2, index, roles]);

  const caretOnLine1 = phase === "line1" || phase === "del1";
  const caretOnLine2 = phase === "line2" || phase === "holding" || phase === "del2";

  return (
    <span className={`block ${className}`}>
      <span className="block">
        {line1}
        {caretOnLine1 && <span className="caret-block" aria-hidden="true" />}
      </span>
      <span className="block">
        {line2}
        {caretOnLine2 && <span className="caret-block" aria-hidden="true" />}
      </span>
    </span>
  );
}
