import { SOCIAL } from "../data/social";

export default function SocialBar() {
  return (
    <ul className="absolute right-[7px] top-[30.7%] z-10 hidden md:flex flex-col items-center gap-[clamp(10px,1vw,20px)] bg-saib-yellow rounded-lg px-[clamp(5px,.5vw,9px)] py-[clamp(10px,.9vw,18px)] text-saib-cool">
      {SOCIAL.map(({ Icon, label }) => (
        <li key={label}>
          <a href="#" aria-label={label} className="block hover:scale-125 hover:text-black transition">
            <Icon className="size-[clamp(14px,1.1vw,21px)]" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
