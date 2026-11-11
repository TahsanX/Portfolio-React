import SectionHead from "../components/SectionHead";
import Picture from "../components/Picture";
import Arrow from "../components/Arrow";
import portrait from "../assets/portrait.png?w=420;640;840&format=avif;webp&flatten&quality=62&as=picture";
import { about, profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="relative">
      <SectionHead
        index="01"
        kicker="About"
        title={
          <>
            Who am <span className="outline-type">I?</span>
          </>
        }
        desc={about.lead}
      />

      <div className="wrap grid items-start gap-[clamp(40px,5vw,90px)] pb-[clamp(52px,7vw,100px)] md:grid-cols-[minmax(0,420px)_1fr]">
        <figure className="border border-line" data-reveal>
          <Picture
            src={portrait}
            alt={`Illustrated portrait of ${profile.first} ${profile.last}`}
            sizes="(min-width: 900px) 420px, calc(100vw - 40px)"
            className="block h-auto w-full"
          />
          <figcaption className="mono flex justify-between border-t border-line px-4 py-3 text-[10px] text-muted">
            <span>Fig.01 — Portrait</span>
            <span>{profile.role}</span>
          </figcaption>
        </figure>

        <div className="flex flex-col" data-reveal>
          <p className="max-w-[34ch] text-[clamp(20px,1.9vw,30px)] font-medium leading-[1.32] tracking-[-0.015em]">
            {about.body}
          </p>

          <div className="mt-auto pt-12">
            {about.facts.map((f) => (
              <div key={f.label} className="channel">
                <span className="mono text-muted">{f.label}</span>
                <span className="text-[15.5px] font-semibold">{f.value}</span>
                <span className="mono text-muted">{f.meta}</span>
              </div>
            ))}
            {[
              { label: "GitHub", value: "github.com/TahsanX", href: profile.github },
              profile.leetcode && { label: "LeetCode", value: "Shershaah", href: profile.leetcode },
              profile.kaggle && { label: "Kaggle", value: "tahsanzahid", href: profile.kaggle },
              profile.linkedin && { label: "LinkedIn", value: "Tahsan Zahid", href: profile.linkedin },
            ]
              .filter(Boolean)
              .map((c) => (
                <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="channel">
                  <span className="mono text-muted">{c.label}</span>
                  <span className="text-[15.5px] font-semibold">{c.value}</span>
                  <span className="channel-arrow">
                    <Arrow size={16} />
                  </span>
                </a>
              ))}
            <a href={profile.resume} download className="channel">
              <span className="mono text-muted">Resume</span>
              <span className="text-[15.5px] font-semibold">Download PDF</span>
              <span className="channel-arrow">
                <Arrow size={16} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
