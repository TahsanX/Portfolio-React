import SectionHead from "../components/SectionHead";
import Arrow from "../components/Arrow";
import { upcomingProjects } from "../data/profile";

export default function Upcoming() {
  return (
    <section id="upcoming" className="relative">
      <SectionHead
        index="03.5"
        kicker="In the works"
        title={
          <>
            Upcoming
            <br />
            <span className="outline-type">projects</span>
          </>
        }
        desc="Still being built — not shipped, not production-ready yet."
      />

      <div
        className="wrap grid gap-[clamp(18px,2vw,28px)] pb-[clamp(52px,7vw,100px)] md:grid-cols-2"
        data-reveal-group
      >
        {upcomingProjects.map((p) => (
          <a
            key={p.title}
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col gap-4 border border-dashed border-line p-6 transition-colors hover:border-accent"
          >
            <span className="mono inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 px-3 py-1 text-[10px] text-accent">
              <span className="pulse-dot" />
              {p.status}
            </span>
            <h3 className="display max-w-[22ch] text-[clamp(20px,2vw,28px)] leading-[1.15]">{p.title}</h3>
            <span className="mono mt-auto flex items-center gap-2 text-muted">
              View on GitHub <Arrow size={14} />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
