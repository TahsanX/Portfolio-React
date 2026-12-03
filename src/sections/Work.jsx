import SectionHead from "../components/SectionHead";
import Arrow from "../components/Arrow";
import Picture from "../components/Picture";
import { projects } from "../data/profile";
import territoryRunner from "../assets/projects/territory-runner.png?w=720;1100&format=avif;webp&quality=64&as=picture";
import aeroshare from "../assets/projects/aeroshare.png?w=720;1100&format=avif;webp&quality=64&as=picture";
import researchpilot from "../assets/projects/researchpilot.png?w=720;1100&format=avif;webp&quality=64&as=picture";
import codeassess from "../assets/projects/codeassess.png?w=720;1100&format=avif;webp&quality=64&as=picture";
import scrollwise from "../assets/projects/scrollwise.jpg?w=420;640&format=avif;webp&quality=64&as=picture";

const PREVIEWS = {
  "territory-runner": territoryRunner,
  aeroshare,
  researchpilot,
  codeassess,
  scrollwise,
};

const SIZES = "(min-width: 900px) 46vw, calc(100vw - 40px)";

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
        desc="Deployed apps, an Android build and an automation pipeline — each one is live, installable or open to inspect."
      />

      <div
        className="wrap grid gap-[clamp(18px,2vw,28px)] pb-[clamp(52px,7vw,100px)] md:grid-cols-2"
        data-reveal-group
      >
        {projects.map((p, i) => {
          const primary = p.link ?? p.github ?? p.repos[0].href;
          const contain = p.fit === "contain";

          return (
            <article
              key={p.title}
              className={`card group ${p.wide ? "md:col-span-2" : ""}`}
            >
              <div className="mono flex items-center justify-between text-[10px]">
                <span>P.{String(i + 1).padStart(2, "0")}</span>
                <span className="flex items-center gap-2">
                  {p.kind === "Live" && <span className="pulse-dot" />}
                  {p.kind}
                </span>
              </div>

              {/* A wide card lays the preview beside the text; a normal one stacks it on top. */}
              <div
                className={
                  p.wide
                    ? "mt-7 flex flex-col gap-10 md:flex-row md:items-center"
                    : "contents"
                }
              >
                <a
                  href={primary}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${p.title}`}
                  className={`relative block overflow-hidden border border-current/15 bg-[linear-gradient(135deg,rgb(255_92_0/0.07),rgb(0_0_0/0.05))] ${
                    p.wide
                      ? "aspect-[4/3] w-full shrink-0 md:aspect-[3/4] md:w-[300px]"
                      : "mt-7 aspect-[16/10] w-full"
                  }`}
                >
                  <Picture
                    src={PREVIEWS[p.key]}
                    alt={`${p.title} screenshot`}
                    sizes={
                      p.wide
                        ? "(min-width: 900px) 300px, calc(100vw - 100px)"
                        : SIZES
                    }
                    wrapperClass="absolute inset-0 block"
                    className={`h-full w-full transition-transform duration-700 ease-brand group-hover:scale-[1.04] ${
                      contain ? "object-contain p-4" : "object-cover object-top"
                    }`}
                  />
                </a>

                <div className={p.wide ? "flex-1" : "contents"}>
                  <div className={p.wide ? "" : "mt-7"}>
                    <a
                      href={primary}
                      target="_blank"
                      rel="noreferrer"
                      className="block text-[clamp(24px,2.3vw,34px)] font-semibold leading-[1.1] tracking-[-0.015em] hover:underline"
                    >
                      <h3>{p.title}</h3>
                    </a>
                    <p className="card-desc mt-3 max-w-[52ch] text-[14.5px] leading-[1.6]">
                      {p.desc}
                    </p>

                    <ul className="mt-5 max-w-[56ch] space-y-2.5">
                      {p.highlights.map((h) => (
                        <li key={h} className="card-desc flex gap-3 text-[13px] leading-[1.55]">
                          <span className="mono mt-[3px] shrink-0 text-[9px] text-accent">◆</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <li
                          key={t}
                          className="mono rounded-full border border-current/20 px-3 py-1 text-[10px] opacity-70"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-current/20 pt-5 ${
                      p.wide ? "mt-8" : "mt-auto"
                    }`}
                  >
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mono flex items-center gap-2 text-[11px] underline underline-offset-4"
                      >
                        Live demo <Arrow size={14} />
                      </a>
                    )}
                    {p.apk && (
                      <a
                        href={p.apk}
                        target="_blank"
                        rel="noreferrer"
                        className="mono flex items-center gap-2 text-[11px] underline underline-offset-4"
                      >
                        Android APK <Arrow size={14} />
                      </a>
                    )}
                    {p.scenario && (
                      <a
                        href={p.scenario}
                        target="_blank"
                        rel="noreferrer"
                        className="mono flex items-center gap-2 text-[11px] underline underline-offset-4"
                      >
                        View scenario <Arrow size={14} />
                      </a>
                    )}
                    {(p.repos ?? [{ label: "GitHub", href: p.github }]).map(
                      (r) => (
                        <a
                          key={r.href}
                          href={r.href}
                          target="_blank"
                          rel="noreferrer"
                          className="mono flex items-center gap-2 text-[11px] underline underline-offset-4"
                        >
                          {r.label} <Arrow size={14} />
                        </a>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
