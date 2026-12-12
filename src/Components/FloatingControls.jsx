import { motion } from "framer-motion";

function Chevron({ dir }) {
  const src = dir === "up" ? "/assets/Vector2.png" : "/assets/Vector1.png";
  const rotation = dir === "right" ? "rotate-180" : "";

  return <img aria-hidden src={src} alt="" className={`size-[55%] object-contain ${rotation}`} />;
}
const HOVER_MOVE = {
  up: { x: "0%", y: "-20.833%" },
  left: { x: "-20.833%", y: "0%" },
  right: { x: "20.833%", y: "0%" },
};

function ArrowButton({ label, dir, onClick }) {
  return (
    <motion.button
      aria-label={label}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className="relative grid place-items-center size-[clamp(36px,3vw,57.58px)] overflow-hidden rounded-full bg-white text-saib-yellow border border-saib-yellow/70 shadow-sm"
    >
      <motion.span
        className="grid place-items-center size-full"
        initial={{ x: 0, y: 0, opacity: 1 }}
        whileHover={{ ...HOVER_MOVE[dir], opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <Chevron dir={dir} />
      </motion.span>
    </motion.button>
  );
}

export default function FloatingControls() {
  const scrollToSection = (direction) => {
    const sections = ["top", "awards", "certifications", "financials"];
    const current = sections.findIndex((id) => {
      const el = document.getElementById(id);
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.top >= -120 && rect.top < window.innerHeight * 0.55;
    });
    const next = direction === "next"
      ? Math.min(current + 1, sections.length - 1)
      : Math.max(current - 1, 0);
    document.getElementById(sections[next])?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="fixed bottom-3 right-[1.67vw] z-40 flex flex-col items-center">
      <ArrowButton label="Back to top" dir="up"
                   onClick={() => window.scrollTo({ top: 0, behavior: "instant" })} />
      <div className="flex gap-1 -mt-[clamp(4px,.45vw,9px)]">
        <ArrowButton label="Previous" dir="left" onClick={() => scrollToSection("previous")} />
        <ArrowButton label="Next" dir="right" onClick={() => scrollToSection("next")} />
      </div>
    </div>
  );
}
