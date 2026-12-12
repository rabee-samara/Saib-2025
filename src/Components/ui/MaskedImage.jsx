// صور Figma يلي مركّبة بـ mask (اللوغو وأيقونة الشهادة)
export default function MaskedImage({ src, mask, alt = "", className = "" }) {
  const m = `url(${mask})`;
  return (
    <div className={`relative ${className}`}>
      <div
        className="absolute inset-0"
        style={{
          WebkitMaskImage: m, maskImage: m,
          WebkitMaskSize: "100% 100%", maskSize: "100% 100%",
          WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
        }}
      >
        <img src={src} alt={alt} className="absolute inset-0 size-full max-w-none" />
      </div>
    </div>
  );
}
