import SectionHead from "../components/SectionHead";
import Arrow from "../components/Arrow";
import { research } from "../data/profile";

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
          index="03"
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
            research.map((r, i) => (
              <a key={r.title} href={r.link} target="_blank" rel="noreferrer" className="row">
                <span className="mono row-idx">R.{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="display block text-[clamp(26px,3.4vw,50px)] leading-none">{r.title}</span>
                  <span className="mono mt-3 block text-[10px] text-muted md:hidden">{r.venue}</span>
                </span>
                <span className="row-gloss">
                  {r.venue}
                  {r.year && <span className="mono ml-3 text-[10px]">{r.year}</span>}
                </span>
                <span className="arrow-circle size-12 justify-self-end">
                  <Arrow size={16} />
                </span>
              </a>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
