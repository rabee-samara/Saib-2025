import StatCard from "../components/cards/StatCard";
import { FINANCIALS } from "../data/content";

export default function Financials() {
  return (
    <section id="financials" className="scroll-mt-[clamp(72px,7vw,130px)] flex flex-col gap-[clamp(24px,3.75vw,72px)]">
      <h2 className="font-bold leading-[1.2] text-saib-cool text-[clamp(24px,2.08vw,40px)]">Financial Highlights</h2>
      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[3.33vw] gap-y-[clamp(16px,2.08vw,40px)]">
        {FINANCIALS.map((f, i) => (
          <StatCard key={f.label} {...f} bordered={i % 3 !== 2} />
        ))}
      </dl>
    </section>
  );
}
