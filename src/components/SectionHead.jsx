// kicker + oversized title on the left, measure-capped description on the right.
export default function SectionHead({ index, kicker, title, desc }) {
  return (
    <div className="wrap sec-head grid items-end gap-x-[60px] gap-y-[30px] md:grid-cols-[1fr_auto]" data-reveal>
      <div>
        <span className="kicker">
          <span className="kicker-idx">{index}</span>
          {kicker}
        </span>
        <h2 className="display sec-title mt-6">{title}</h2>
      </div>
      {desc && <p className="sec-desc md:text-right">{desc}</p>}
    </div>
  );
}
