import Riyal from "../ui/Riyal";

const Cur = ({ cur }) => (cur === "sar" ? <Riyal /> : cur === "$" ? <span className="mr-[0.2em]">$</span> : null);

export default function StatCard({ label, cur, value, prevCur, prev, bordered }) {
  return (
    <div className={`flex flex-col justify-center gap-[clamp(8px,.83vw,16px)] p-2 ${bordered ? "lg:border-r lg:border-saib-warm" : ""}`}>
      <dt className="font-bold leading-[1.2] text-saib-ink text-[clamp(16px,1.25vw,24px)]">{label}</dt>
      <dd className="font-numeric font-bold leading-[1.2] text-saib-yellow text-[clamp(32px,2.5vw,48px)] whitespace-nowrap">
        <Cur cur={cur} />{value}
      </dd>
      <p className="font-light leading-[1.2] text-saib-ink text-[clamp(13px,1.04vw,20px)]">
        (2024: <Cur cur={prevCur} />{prev})
      </p>
    </div>
  );
}
