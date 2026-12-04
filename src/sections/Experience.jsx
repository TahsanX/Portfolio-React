import SectionHead from "../components/SectionHead";
import { experience, education, achievements } from "../data/profile";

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
        desc="Roles I've held so far, where I studied, and what I've placed in."
      />

      <div className="pb-[clamp(40px,5vw,72px)]" data-reveal-group>
        {experience.map((e, i) => (
          <div key={e.company} className="row">
            <span className="mono row-idx">E.{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="display block text-[clamp(26px,3.4vw,50px)] leading-none">{e.company}</span>
              <span className="mono mt-3 block text-[10px] text-muted md:hidden">
                {e.position} · {e.duration}
              </span>
              {e.points && (
                /* On mobile the row reserves a 48px column for an arrow these
                   rows don't have, so the bullets reclaim it. */
                <ul className="mt-4 max-w-[58ch] space-y-2 max-md:-mr-16">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[13px] leading-[1.55] text-muted">
                      <span className="mono mt-[3px] shrink-0 text-[9px] text-accent">◆</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </span>
            <span className="row-gloss hidden flex-col items-end gap-1.5 md:flex">
              <span>{e.position}</span>
              <span className="mono text-[10px]">{e.duration}</span>
            </span>
            <span />
          </div>
        ))}
      </div>

      <div className="wrap grid gap-[clamp(32px,4vw,60px)] pb-[clamp(52px,7vw,100px)] md:grid-cols-2">
        <div data-reveal>
          <span className="kicker">
            <span className="kicker-idx">E.D</span>
            Education
          </span>
          <ul className="mt-6 space-y-5">
            {education.map((ed) => (
              <li key={`${ed.place}-${ed.duration}`} className="border-t border-line-soft pt-4">
                <p className="text-[15.5px] font-semibold leading-[1.3]">{ed.place}</p>
                <p className="mt-1 text-[14px] text-muted">{ed.detail}</p>
                <p className="mono mt-2 text-[10px] text-muted">{ed.duration}</p>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal>
          <span className="kicker">
            <span className="kicker-idx">E.A</span>
            Achievements
          </span>
          <ul className="mt-6 space-y-5">
            {achievements.map((a) => (
              <li
                key={a.title}
                className="flex flex-col gap-1.5 border-t border-line-soft pt-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <p className="text-[15.5px] font-semibold leading-[1.3]">{a.title}</p>
                <p className="mono shrink-0 text-[10px] text-accent">{a.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
