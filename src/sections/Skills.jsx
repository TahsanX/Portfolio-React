import SectionHead from "../components/SectionHead";
import { skills } from "../data/profile";

const PREFIX = {
  "Development & Frameworks": "DF",
  "Programming & Communication": "PC",
  "AI, LLM & Agentic Systems": "AI",
  "ML & Computer Vision": "CV",
  "Backend & Database": "BD",
  "DevOps & Infrastructure": "DO",
};

const cells = skills.flatMap((g) =>
  g.items.map((name, i) => ({
    id: `${PREFIX[g.group] ?? "SK"}.${String(i + 1).padStart(2, "0")}`,
    group: g.group,
    name,
  }))
);

export default function Skills() {
  return (
    <section id="skills" className="surface-dark relative border-t border-line-soft">
      <div
        className="dot-field absolute inset-0"
        style={{ "--dot-size": "26px", "--mask": "radial-gradient(1000px 500px at 72% 0%, #000, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative">
        <SectionHead
          index="05"
          kicker="Skills"
          title={
            <>
              The <span className="outline-type">toolkit</span>
            </>
          }
          desc="What I reach for when building — across the front end, the API, and the data layer."
        />

        <div className="wrap pb-[clamp(52px,7vw,100px)]">
          <ul className="cell-grid" data-reveal-group>
            {cells.map((c) => (
              <li key={c.id} className="cell">
                <span className="mono cell-id">{c.id}</span>
                <span>
                  <span className="mono cell-group block text-[10px]">{c.group}</span>
                  <span className="display mt-2 block text-[clamp(24px,2.3vw,36px)] leading-[1.05]">{c.name}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
