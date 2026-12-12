export default function RoundButton({ children, onClick, label }) {
  return (
    <button onClick={onClick} aria-label={label}
      className="grid place-items-center w-7 h-7 rounded-full bg-white text-[#FDD100] border border-[#FDD100]/60 hover:bg-[#FDD100] hover:text-white transition-colors">
      {children}
    </button>
  );
}
