import Terminal from "../components/Terminal";
import Marquee from "../components/Marquee";
import Arrow from "../components/Arrow";
import RoleTypewriter from "../components/RoleTypewriter";
import { profile, skills } from "../data/profile";
import { navigateToId } from "../lib/scroll";

const stack = skills.flatMap((g) => g.items);

export default function Hero({ ready }) {
  return (
    <section id="hero" className="relative overflow-hidden pt-[76px]">
      {/* layered background */}
      <div className="line-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(760px 460px at 84% 12%, rgb(255 92 0 / 0.10), transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="scanline" aria-hidden="true" />

      <div className="wrap relative">
        <h1 className="display pb-[clamp(24px,3.5vw,48px)] pt-[clamp(44px,6vw,80px)] text-[clamp(44px,10.4vw,172px)] leading-[0.94]">
          <span className="block" data-hero style={{ "--d": ".15s" }}>
            {profile.first} {profile.last}
          </span>
          <span
            className="outline-type block min-h-[2.1em] pt-2"
            data-hero
            style={{ "--d": ".3s" }}
          >
            <RoleTypewriter roles={profile.roles} />
          </span>
        </h1>

        <div className="grid items-end gap-[clamp(40px,5vw,96px)] pb-[clamp(44px,6vw,84px)] lg:grid-cols-[1.02fr_0.98fr]">
          <div data-hero style={{ "--d": ".5s" }}>
            <p className="max-w-[46ch] text-[clamp(16px,1.3vw,19px)] text-[#3d3d3d]">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/work" onClick={navigateToId("work")} className="btn btn--solid">
                View work <Arrow size={14} />
              </a>
              <a href="/contact" onClick={navigateToId("contact")} className="btn btn--ghost">
                Get in touch
              </a>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="mono mt-8 inline-flex items-center gap-2 text-muted hover:text-ink"
            >
              github.com/TahsanX <Arrow size={12} />
            </a>
          </div>

          <div className="relative" data-hero style={{ "--d": ".65s" }}>
            <Terminal start={ready} barClass="xl:pl-[96px]" />
          </div>
        </div>
      </div>

      <div className="relative border-y border-line py-4" data-hero style={{ "--d": ".85s" }}>
        <Marquee items={stack} speed="28s" itemClass="mono text-[12px]" />
      </div>
    </section>
  );
}
