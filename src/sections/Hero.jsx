import Terminal from "../components/Terminal";
import Marquee from "../components/Marquee";
import Arrow from "../components/Arrow";
import { profile, skills } from "../data/profile";

const stack = skills.flatMap((g) => g.items);

function Badge() {
  return (
    <div className="absolute -left-[58px] -top-[58px] z-10 hidden size-[136px] xl:block" aria-hidden="true">
      <div className="absolute inset-0 rounded-full border border-ink bg-paper" />
      <svg viewBox="0 0 136 136" className="badge-spin absolute inset-0">
        <defs>
          <path id="badge-circle" d="M68,68 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
        </defs>
        <text fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="500" fill="currentColor">
          <textPath href="#badge-circle" textLength="312" lengthAdjust="spacing">
            FULL-STACK • OPEN TO WORK • REACT • NODE •
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center text-accent">
        <Arrow size={22} />
      </span>
    </div>
  );
}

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
      <div
        className="absolute -right-[180px] top-[110px] size-[540px] rounded-full border border-ink/10 max-xl:size-[380px] max-xl:-right-[160px]"
        aria-hidden="true"
      >
        <span className="absolute left-[14%] top-[14%] size-[28px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      </div>
      <div className="scanline" aria-hidden="true" />

      <div className="wrap relative">
        <div
          className="mono mt-[clamp(20px,3vw,44px)] flex items-center justify-between border-b border-line py-5"
          data-hero
          style={{ "--d": ".05s" }}
        >
          <span className="flex items-center gap-3">
            <span className="pulse-dot" />
            {profile.status}
          </span>
          <span className="hidden text-muted sm:inline">Full-stack · React / Node / MongoDB</span>
        </div>

        <h1 className="display pb-[clamp(24px,3.5vw,48px)] pt-[clamp(30px,4.5vw,60px)] text-[clamp(44px,10.4vw,172px)] leading-[0.94]">
          <span className="block" data-hero style={{ "--d": ".15s" }}>
            {profile.first} {profile.last}
          </span>
          <span className="outline-type block" data-hero style={{ "--d": ".25s" }}>
            Full-stack
          </span>
          <span className="block" data-hero style={{ "--d": ".35s" }}>
            developer<span className="caret-block" aria-hidden="true" />
          </span>
        </h1>

        <div className="grid items-end gap-[clamp(40px,5vw,96px)] pb-[clamp(44px,6vw,84px)] lg:grid-cols-[1.02fr_0.98fr]">
          <div data-hero style={{ "--d": ".5s" }}>
            <p className="max-w-[46ch] text-[clamp(16px,1.3vw,19px)] text-[#3d3d3d]">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="btn btn--solid">
                View work <Arrow size={14} />
              </a>
              <a href="#contact" className="btn btn--ghost">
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
            <Badge />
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
