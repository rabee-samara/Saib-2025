export default function Logo() {
  return (
    <a href="/" aria-label="The Saudi Investment Bank" className="block">
      <img src="/assets/logo.svg" alt="The Saudi Investment Bank"
           className="block w-[clamp(130px,14.8vw,284px)] aspect-[284/83] object-contain" />
    </a>
  );
}
