import { LuDownload, LuMenu } from "react-icons/lu";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[clamp(60px,5.94vw,114px)] bg-saib-nav rounded-b-lg flex items-center justify-between px-[clamp(16px,5.83vw,112px)]">
      <button className="flex items-center gap-[clamp(6px,.6vw,12px)] text-black hover:opacity-70 transition-opacity">
        <span className="text-[clamp(13px,1.04vw,20px)] font-light leading-[1.2]" dir="auto">العربية</span>
        <LuDownload className="size-[clamp(16px,1.15vw,22px)]" strokeWidth={2} aria-hidden />
      </button>

      <Logo />

      <button className="flex items-center gap-[clamp(6px,.6vw,12px)] text-black hover:opacity-70 transition-opacity">
        <LuMenu className="size-[clamp(24px,1.82vw,35px)]" strokeWidth={1.6} aria-hidden />
        <span className="hidden sm:inline text-[clamp(13px,1.04vw,20px)] font-light leading-[1.2]">Menu</span>
      </button>
    </header>
  );
}
