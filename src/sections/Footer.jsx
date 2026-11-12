import Arrow from "../components/Arrow";
import { nav, profile } from "../data/profile";
import { navigateToId, pathForId } from "../lib/scroll";

const columns = [
  { title: "Sections", links: nav.map((n) => ({ label: n.label, href: pathForId(n.id), id: n.id })) },
  {
    title: "Elsewhere",
    links: [
      { label: "GitHub", href: profile.github, external: true },
      profile.linkedin && { label: "LinkedIn", href: profile.linkedin, external: true },
      profile.email && { label: "Email", href: `mailto:${profile.email}` },
    ].filter(Boolean),
  },
  { title: "Files", links: [{ label: "Resume (PDF)", href: profile.resume, download: true }] },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="surface-dark relative overflow-hidden">
      <div className="dot-field absolute inset-0" style={{ "--dot-size": "26px", "--mask": "none" }} aria-hidden="true" />

      <div className="wrap relative pt-[clamp(48px,6vw,84px)]">
        <div className="grid gap-14 md:grid-cols-[1.1fr_1.6fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="display grid size-[34px] place-items-center bg-accent text-[20px] leading-none text-[#0a0a0a]">
                T
              </span>
              <span className="display text-[26px] leading-none">
                {profile.first} {profile.last}
              </span>
            </div>
            <p className="mono mt-6 flex items-center gap-3 text-[10px]">
              <span className="size-2 rounded-full bg-ink" />
              {profile.status}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-[9.5px] font-medium uppercase tracking-[0.24em] text-muted">{col.title}</h3>
                <ul className="mt-4 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        onClick={l.id ? navigateToId(l.id) : undefined}
                        className="inline-block text-[15px] transition-transform duration-300 ease-brand hover:translate-x-[5px] hover:text-accent"
                        {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                        {...(l.download ? { download: true } : {})}
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="f-word mt-[clamp(48px,7vw,110px)] overflow-hidden" aria-hidden="true">
          {profile.first} <span className="text-accent">{profile.last[0]}</span>
          {profile.last.slice(1)}
        </div>

        <div className="mono mt-[clamp(28px,4vw,52px)] flex flex-wrap items-center justify-between gap-4 border-t border-line-soft py-6 text-[10px] text-muted">
          <span>
            © {year} {profile.first} {profile.last}
          </span>
          <span className="hidden sm:inline">Built with React · Tailwind</span>
          <a href="/" onClick={navigateToId("hero")} className="flex items-center gap-2 hover:text-ink">
            Back to top <Arrow size={12} direction="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
