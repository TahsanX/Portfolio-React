import SectionHead from "../components/SectionHead";
import { experience } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="relative">
      <SectionHead
        index="02"
        kicker="Experience"
        title={
          <>
            Where I’ve
            <br />
            <span className="outline-type">worked</span>
          </>
        }
        desc="Roles I've held so far."
      />

      <div className="pb-[clamp(52px,7vw,100px)]" data-reveal-group>
        {experience.map((e, i) => (
          <div key={e.company} className="row">
            <span className="mono row-idx">E.{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="display block text-[clamp(26px,3.4vw,50px)] leading-none">{e.company}</span>
              <span className="mono mt-3 block text-[10px] text-muted md:hidden">
                {e.position} · {e.duration}
              </span>
            </span>
            <span className="row-gloss flex flex-col items-end gap-1.5">
              <span>{e.position}</span>
              <span className="mono text-[10px]">{e.duration}</span>
            </span>
            <span />
          </div>
        ))}
      </div>
    </section>
  );
}
