export default function CertCard({ lines }) {
  return (
    <article tabIndex={0} className="relative origin-center cursor-pointer transition-transform duration-1000 ease-in-out hover:scale-[1.1424] focus-visible:scale-[1.1424] hover:z-20 focus-visible:z-20 hover:shadow-2xl w-full max-w-[405px] h-[clamp(110px,8.85vw,170px)] flex items-center justify-center gap-[clamp(12px,1.67vw,32px)] p-[clamp(8px,.83vw,16px)] bg-saib-cool border-b border-saib-warm">
      <img src="/assets/cert.svg" alt="" className="shrink-0 w-[clamp(56px,5.2vw,100px)] h-auto object-contain" />
      <div className="flex-1 min-w-px text-white font-light leading-[1.2] text-[clamp(12px,1.01vw,19.4px)]" dir="auto">
        {lines.map((l) => <p key={l}>{l}</p>)}
      </div>
    </article>
  );
}
