import SectionHead from "../components/SectionHead";
import Arrow from "../components/Arrow";
import { projects } from "../data/profile";

export default function Work() {
  return (
    <section id="work" className="relative">
      <SectionHead
        index="03"
        kicker="Selected work"
        title={
          <>
            Things I’ve
            <br />
            <span className="outline-type">shipped</span>
          </>
        }
        desc="Full-stack builds — most are deployed and live, the rest are open on GitHub."
      />

      <div
        className="wrap grid gap-[clamp(18px,2vw,28px)] pb-[clamp(52px,7vw,100px)] md:grid-cols-2"
        data-reveal-group
      >
        {projects.map((p, i) => (
          <div key={p.title} className="card group">
            <div className="mono flex items-center justify-between text-[10px]">
              <span>P.{String(i + 1).padStart(2, "0")}</span>
              <span className="flex items-center gap-2">
                {p.kind === "Live" && <span className="pulse-dot" />}
                {p.kind}
              </span>
            </div>

            <div
              className="relative mt-8 aspect-[16/10] w-full overflow-hidden border border-current/15 bg-[linear-gradient(135deg,rgb(255_92_0/0.08),rgb(0_0_0/0.04))] transition-transform duration-500 group-hover:scale-[1.02]"
              aria-hidden="true"
            >
              {p.kind === "Live" ? (
                <iframe
                  src={p.link}
                  title={`${p.title} live preview`}
                  loading="lazy"
                  tabIndex={-1}
                  className="pointer-events-none absolute left-0 top-0 h-[500%] w-[500%] origin-top-left scale-[0.2] border-0"
                />
              ) : (
                <span className="display absolute inset-0 flex items-center justify-center text-[clamp(20px,2vw,30px)] opacity-30">
                  {p.title}
                </span>
              )}
            </div>

            <div className="mt-auto pt-16">
              <h3 className="max-w-[18ch] text-[clamp(24px,2.3vw,36px)] font-semibold leading-[1.1] tracking-[-0.015em]">
                {p.title}
              </h3>
              <p className="card-desc mt-3 max-w-[32ch] text-[15px]">{p.desc}</p>
            </div>

            <div className="mt-8 flex items-center gap-5 border-t border-current/20 pt-5">
              <a href={p.github} target="_blank" rel="noreferrer" className="mono flex items-center gap-2 underline underline-offset-4">
                GitHub <Arrow size={14} />
              </a>
              {p.kind === "Live" && (
                <a href={p.link} target="_blank" rel="noreferrer" className="mono flex items-center gap-2 underline underline-offset-4">
                  Live demo <Arrow size={14} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
