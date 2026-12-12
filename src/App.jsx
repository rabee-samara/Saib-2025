import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Tabs from "./components/Tabs";
import BgShape from "./components/BgShape";
import Footer from "./components/Footer";
import FloatingControls from "./components/FloatingControls";
import Container from "./components/ui/Container";
import Intro from "./sections/Intro";
import AwardsCarousel from "./sections/AwardsCarousel";
import Certifications from "./sections/Certifications";
import Financials from "./sections/Financials";
import { TABS } from "./data/content";

export default function App() {
  const [active, setActive] = useState(TABS[0]);

  return (
    <div id="top" className="relative w-full min-h-screen overflow-x-clip bg-white font-sans text-saib-ink">
      <BgShape />
      <Header />
      <Hero />
      <Tabs active={active} onChange={setActive} />

      <main className="relative mt-[clamp(48px,7vw,135px)] flex flex-col gap-[clamp(48px,5.83vw,112px)]">
        <Container><Intro /></Container>
        <AwardsCarousel />
        <Container><Certifications /></Container>
        <Container><Financials /></Container>
      </main>

      <Footer />
      <FloatingControls />
    </div>
  );
}
