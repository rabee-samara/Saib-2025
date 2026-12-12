import Logo from "./Logo";
import Container from "./ui/Container";
import { FOOTER_COLUMNS } from "../data/footer";
import { SOCIAL } from "../data/social";

export default function Footer() {
  return (
    <footer className="relative w-full mt-[clamp(48px,6vw,115px)]">
      {/* الجزء العلوي: نفس لون الـ Header حتى يظهر اللوغو بوضوح */}
      <div className="bg-saib-nav border-t-4 border-saib-yellow py-[clamp(32px,3.5vw,67px)]">
        <Container className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-[3.33vw]">
          <div className="flex flex-col gap-[clamp(12px,1.25vw,24px)]">
            <Logo />
            <p className="max-w-[420px] font-light leading-[1.4] text-saib-cool text-[clamp(13px,1.04vw,20px)]">
              Performance, recognition and momentum: the highlights that defined 2025 and
              signal the Bank’s readiness for the next phase of growth.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-[clamp(10px,1vw,20px)]">
              <h3 className="font-bold leading-[1.2] text-saib-cool text-[clamp(16px,1.25vw,24px)]">
                {col.title}
                <span className="block mt-2 h-1 w-10 rounded-full bg-saib-yellow" />
              </h3>
              <ul className="flex flex-col gap-[clamp(8px,.7vw,14px)]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}
                       className="font-light leading-[1.2] text-saib-cool text-[clamp(13px,1.04vw,20px)] underline-offset-4 decoration-saib-yellow decoration-2 hover:text-black hover:underline transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </Container>
      </div>

      {/* الشريط السفلي */}
      <div className="bg-saib-cool py-[clamp(14px,1.25vw,24px)]">
        <Container className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left lg:pr-[9vw]">
          <p className="font-light leading-[1.2] text-white text-[clamp(12px,.94vw,18px)]">
            © 2025 The Saudi Investment Bank. All rights reserved.
          </p>
          <ul className="flex items-center gap-[clamp(10px,1vw,20px)] text-saib-yellow">
            {SOCIAL.map(({ Icon, label }) => (
              <li key={label}>
                <a href="#" aria-label={label} className="block hover:scale-125 hover:text-white transition">
                  <Icon className="size-[clamp(15px,1.1vw,21px)]" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
