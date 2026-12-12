// استبدلها بملفات SVG المصدّرة من Figma
export const Svg = ({ children, className = "w-4 h-4", ...p }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
    strokeLinecap="round" strokeLinejoin="round" className={className} {...p}>{children}</svg>
);

export const icons = {
  download: <Svg><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" /></Svg>,
  menu: <Svg><path d="M3 7h12M3 12h18M3 17h12" /></Svg>,
  globe: <Svg><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></Svg>,
  facebook: <Svg><path d="M14 8h2V4h-2.5A3.5 3.5 0 0 0 10 7.5V10H8v4h2v7h4v-7h2l.5-4H14V8Z" /></Svg>,
  instagram: <Svg><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></Svg>,
  x: <Svg><path d="M4 4l16 16M20 4 4 20" /></Svg>,
  linkedin: <Svg><path d="M6 10v8M6 6v.01M10 18v-8m0 3c0-2 1.5-3 3.5-3S17 11 17 13v5" /></Svg>,
  youtube: <Svg><rect x="3" y="6" width="18" height="12" rx="3" /><path d="m10 9.5 5 2.5-5 2.5v-5Z" /></Svg>,
  chevL: <Svg className="w-3.5 h-3.5" strokeWidth="2.6"><path d="m15 5-7 7 7 7" /></Svg>,
  chevR: <Svg className="w-3.5 h-3.5" strokeWidth="2.6"><path d="m9 5 7 7-7 7" /></Svg>,
  chevUp: <Svg className="w-3.5 h-3.5" strokeWidth="2.6"><path d="m5 15 7-7 7 7" /></Svg>,
};

export const Medal = () => (
  <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" fill="none">
    <circle cx="32" cy="26" r="19" stroke="#fff" strokeWidth="1.5" />
    <circle cx="32" cy="26" r="14" stroke="#fff" strokeWidth="1.2" strokeDasharray="2 2" />
    <path d="m32 15 3.2 6.6 7.3 1-5.3 5.1 1.3 7.2L32 31.4l-6.5 3.5 1.3-7.2-5.3-5.1 7.3-1L32 15Z"
      fill="#FDD100" stroke="#fff" strokeWidth="1" />
    <path d="m20 41-6 17 8-4 5 6 4-14M44 41l6 17-8-4-5 6-4-14" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

export const CertIcon = () => (
  <svg viewBox="0 0 64 48" className="w-14 h-11 shrink-0" fill="none">
    <rect x="3" y="3" width="52" height="36" rx="3" stroke="#FDD100" strokeWidth="2" />
    <path d="M10 12h28M10 18h36M10 24h24" stroke="#fff" strokeWidth="1.5" />
    <circle cx="46" cy="34" r="8" fill="#464A56" stroke="#fff" strokeWidth="1.5" />
    <circle cx="46" cy="34" r="3" stroke="#FDD100" strokeWidth="1.5" />
    <path d="m42 41-2 6 6-2 6 2-2-6" stroke="#FDD100" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

// رمز الريال - استبدله بـ SVG الأصلي من Figma
export const Riyal = ({ className = "" }) => (
  <span className={className} aria-label="SAR">﷼</span>
);
