export default function AwardCard({ text, last }) {
  return (
    <article className={`shrink-0 w-[clamp(260px,21.1vw,405px)] h-[clamp(120px,8.85vw,170px)] flex items-center justify-center gap-[clamp(12px,1.67vw,32px)] p-[clamp(8px,.83vw,16px)] bg-saib-cool ${last ? "" : "border-r border-saib-warm"}`}>
      <img src="/assets/medal.svg" alt="" className="shrink-0 w-[clamp(36px,3.6vw,69px)] aspect-[69/93]" />
      <p className="flex-1 min-w-px text-white font-light leading-[1.2] text-[clamp(12px,1.04vw,20px)]" dir="auto">{text}</p>
    </article>
  );
}
