import { useEffect, useState } from "react";

const TYPE_SPEED = 55;
const DELETE_SPEED = 32;
const HOLD_MS = 3200;
const GAP_MS = 400;

// Types each role out, holds it, deletes it, then moves to the next — looping forever.
export default function RoleTypewriter({ roles, className = "" }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("typing"); // typing | holding | deleting | gap

  useEffect(() => {
    const word = roles[index];
    let timer;

    if (phase === "typing") {
      if (text.length < word.length) {
        timer = setTimeout(() => setText(word.slice(0, text.length + 1)), TYPE_SPEED);
      } else {
        timer = setTimeout(() => setPhase("holding"), HOLD_MS);
      }
    } else if (phase === "holding") {
      timer = setTimeout(() => setPhase("deleting"), 10);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timer = setTimeout(() => setText(text.slice(0, -1)), DELETE_SPEED);
      } else {
        timer = setTimeout(() => setPhase("gap"), GAP_MS);
      }
    } else if (phase === "gap") {
      setIndex((i) => (i + 1) % roles.length);
      setPhase("typing");
    }

    return () => clearTimeout(timer);
  }, [phase, text, index, roles]);

  return (
    <span className={`inline-block ${className}`}>
      {text}
      <span className="caret-block" aria-hidden="true" />
    </span>
  );
}
