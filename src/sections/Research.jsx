import SectionHead from "../components/SectionHead";
import Arrow from "../components/Arrow";
import { research, currentResearch, interestedDomains } from "../data/profile";

export default function Research() {
  return (
    <section id="research" className="surface-dark relative overflow-hidden">
      <div
        className="dot-field absolute inset-0"
        style={{ "--mask": "radial-gradient(900px 500px at 0% 100%, #000, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative">
        <SectionHead
          index="04"
          kicker="Research"
          title={
            <>
              Research &amp;
              <br />
              <span className="outline-type">papers</span>
            </>
          }
          desc="Papers, write-ups and experiments — the work behind the work."
        />

        <div className="pb-[clamp(52px,7vw,100px)]" data-reveal-group>
          {research.length === 0 ? (
            <div className="row">
              <span className="mono row-idx">R.00</span>
              <span className="display text-[clamp(26px,3.4vw,50px)] leading-none">In progress</span>
              <span className="row-gloss">Publications and write-ups will be listed here.</span>
              <span />
            </div>
          ) : (
            research.map((r, i) => {
              // Published papers link out; accepted-but-unpublished ones have nowhere to go yet.
              const Row = r.url ? "a" : "div";
              const linkProps = r.url ? { href: r.url, target: "_blank", rel: "noreferrer" } : {};

              return (
                <Row key={r.title} className="row" {...linkProps}>
                  <span className="mono row-idx">R.{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="display block max-w-[44ch] text-[clamp(22px,2.8vw,40px)] leading-[1.1]">
                      {r.title}
                    </span>
                    <span className="mono mt-3 block text-[10px] text-muted md:hidden">
                      {r.venue} · {r.status}
                    </span>
                  </span>
                  <span className="row-gloss">
                    {r.venue}
                    <span className="mono mt-2 block text-[10px] opacity-70">{r.status}</span>
                  </span>
                  <span>{r.url && <span className="arrow-circle"><Arrow size={16} /></span>}</span>
                </Row>
              );
            })
          )}
        </div>

        <div className="wrap grid gap-[clamp(32px,4vw,60px)] pb-[clamp(52px,7vw,100px)] md:grid-cols-2">
          <div data-reveal>
            <span className="kicker">
              <span className="kicker-idx">R.C</span>
              Currently researching on
            </span>
            <p className="display mt-5 text-[clamp(24px,2.6vw,38px)] leading-[1.1]">{currentResearch}</p>
            <p className="mono mt-3 text-[11px] text-muted">Ongoing — no publication yet</p>
          </div>

          <div data-reveal>
            <span className="kicker">
              <span className="kicker-idx">R.D</span>
              Interested domains
            </span>
            <ul className="mt-5 flex flex-wrap gap-3">
              {interestedDomains.map((d) => (
                <li key={d} className="mono rounded-full border border-line px-4 py-2 text-[12px]">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
