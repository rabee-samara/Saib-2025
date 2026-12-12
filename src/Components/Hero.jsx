import { motion } from "framer-motion";
import SocialBar from "./SocialBar";

function Triangle() {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ y: "100%", opacity: 0 }}
      animate={{ y: ["100%", "-100%"], opacity: [0, 1, 0] }}
      transition={{ duration: 8, ease: "linear", repeat: Infinity }}
    >
      <div className="absolute aspect-758/499 inset-x-0 top-0">
        <div className="absolute -translate-x-1/2 aspect-1449/1198 bottom-[-25.65%] left-1/2 top-0">
          <img src="/assets/Frame 2015.png" alt="" className="absolute inset-0 size-full max-w-none" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full h-[max(560px,56.25vw)] overflow-hidden">
      <img src="/assets/hero.png" alt="" className="absolute inset-0 size-full object-cover pointer-events-none bg-saib-cool" />

      <div className="absolute inset-[42.59%_36.2%_-48.8%_-9.32%] pointer-events-none">
        <Triangle />
      </div>

      <div className="absolute left-1/2 md:left-[27.24%] top-[55.5%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-[clamp(12px,1.25vw,24px)] p-4">
        <h1 className="text-[clamp(48px,6.25vw,120px)] font-bold leading-[1.1] text-white whitespace-nowrap">Overview</h1>
        <button className="w-[clamp(160px,14.4vw,276px)] h-[clamp(44px,3.23vw,62px)] rounded-2xl bg-saib-cool text-white font-bold text-[clamp(14px,1.25vw,24px)] leading-[1.2] hover:brightness-110 active:scale-95 transition">
          Download PDF
        </button>
      </div>

      <SocialBar />
    </section>
  );
}
