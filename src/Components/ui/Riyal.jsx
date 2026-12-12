export default function Riyal() {
  const m = "url(/assets/Saudi_Riyal_Symbol-1.png)";
  return (
    <span
      role="img" aria-label="SAR"
      className="inline-block h-[0.9em] aspect-square bg-saib-yellow align-[-0.08em] mr-[0.2em]"
      style={{
        WebkitMaskImage: m, maskImage: m,
        WebkitMaskSize: "contain", maskSize: "contain",
        WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
        WebkitMaskPosition: "center", maskPosition: "center",
      }}
    />
  );
}
