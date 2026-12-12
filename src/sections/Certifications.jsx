import CertCard from "../components/cards/CertCard";
import { CERTS } from "../data/content";

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-[clamp(72px,7vw,130px)] flex flex-col gap-[clamp(24px,3.75vw,72px)]">
      <h2 className="font-bold leading-[1.2] text-saib-yellow text-[clamp(24px,2.08vw,40px)]">Certifications and Standards</h2>
      <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between lg:gap-0">
        {CERTS.map((lines) => (
          <div key={lines[0]} className="w-full lg:w-[28.16%] flex justify-center">
            <CertCard lines={lines} />
          </div>
        ))}
      </div>
    </section>
  );
}
