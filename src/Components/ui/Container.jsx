// الهوامش الجانبية = 141px من 1920 (7.34%)
export default function Container({ children, className = "" }) {
  return <div className={`w-full px-5 sm:px-10 lg:px-[7.34%] ${className}`}>{children}</div>;
}
