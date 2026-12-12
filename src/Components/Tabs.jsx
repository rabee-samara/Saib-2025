import { TABS } from "../data/content";

export default function Tabs({ active, onChange }) {
  const targets = {
    "At a Glance": "top",
    "Year in Review": "awards",
    "Investment Case": "financials",
  };

  return (
    <nav className="relative flex flex-wrap justify-center gap-[clamp(8px,1.25vw,24px)] px-5 pt-[clamp(24px,2.08vw,40px)]">
      {TABS.map((t) => (
        <button key={t} onClick={() => {
          onChange(t);
          document.getElementById(targets[t])?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
          className={`w-[clamp(140px,15.83vw,304px)] h-[clamp(44px,3.33vw,64px)] rounded-[20px] border border-saib-yellow font-bold text-[clamp(14px,1.25vw,24px)] leading-[1.2] transition-none
            ${active === t ? "bg-saib-yellow text-white" : "bg-transparent text-black hover:bg-saib-yellow hover:text-white"}`}>
          {t}
        </button>
      ))}
    </nav>
  );
}
