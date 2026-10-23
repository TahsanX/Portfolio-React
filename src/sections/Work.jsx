import SectionHead from "../components/SectionHead";
import Arrow from "../components/Arrow";
import { projects } from "../data/profile";

export default function Work() {
  return (
    <section id="work" className="relative">
      <SectionHead
        index="02"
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
          <a key={p.title} href={p.link} target="_blank" rel="noreferrer" className="card">
            <div className="mono flex items-center justify-between text-[10px]">
              <span>P.{String(i + 1).padStart(2, "0")}</span>
              <span className="flex items-center gap-2">
                {p.kind === "Live" && <span className="pulse-dot" />}
                {p.kind}
              </span>
            </div>

            {p.image && (
              <img
                src={p.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="mt-8 aspect-[16/10] w-full border border-current/15 object-cover"
              />
            )}

            <div className="mt-auto pt-16">
              <h3 className="max-w-[18ch] text-[clamp(24px,2.3vw,36px)] font-semibold leading-[1.1] tracking-[-0.015em]">
                {p.title}
              </h3>
              <p className="card-desc mt-3 max-w-[32ch] text-[15px]">{p.desc}</p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-current/20 pt-5">
              <span className="mono underline underline-offset-4">
                {p.kind === "Live" ? "View live" : "View source"}
              </span>
              <span className="arrow-circle size-12">
                <Arrow size={16} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
