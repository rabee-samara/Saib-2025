import { motion } from "framer-motion";
import AwardCard from "../components/cards/AwardCard";
import Container from "../components/ui/Container";
import { AWARDS } from "../data/content";

// Component 25 (Figma) - Smart Animate LINEAR:
//   Frame 1995 (left 0) -> Frame 1996 (-1280px) خلال 10s -> Frame 1997 (-2572px) خلال 10s
//   -> Variant4 (رجوع فوري لـ 0) -> انتظار 10s -> يعيد. الدورة = 30s
// -2572px من عرض الشريط 2979px = 86.34%
const END = "-86.34%";
const MARQUEE = {
  x: ["0%", END, "0%", "0%"],
  transition: { duration: 30, ease: "linear", times: [0, 20 / 30, 20 / 30 + 0.0001, 1], repeat: Infinity },
};

export default function AwardsCarousel() {
  return (
    <section id="awards" className="scroll-mt-[clamp(72px,7vw,130px)] w-full bg-saib-cool py-[clamp(24px,1.67vw,32px)] flex flex-col gap-[clamp(24px,3.75vw,72px)]">
      <Container>
        <h2 className="font-bold leading-[1.2] text-saib-yellow text-[clamp(24px,2.08vw,40px)]">Awards and Recognition</h2>
      </Container>

      <div className="mx-auto overflow-hidden w-[calc(100%-2.5rem)] sm:w-[calc(100%-5rem)] lg:w-[84.2%]">
        <motion.div className="flex w-max gap-[clamp(12px,1.25vw,24px)]" initial={{ x: "0%" }} animate={MARQUEE}>
          {AWARDS.map((t, i) => (
            <AwardCard key={i} text={t} last={i === AWARDS.length - 1} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
