export default function GolfBallDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-2" aria-hidden="true" role="presentation">
      <div className="h-px flex-1 max-w-[100px]" style={{ background: "linear-gradient(90deg, transparent, #4F794240)" }} />
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" stroke="#4F7942" strokeWidth="1" opacity="0.3" />
        <circle cx="9" cy="9" r="1.2" fill="#4F7942" opacity="0.2" />
        <circle cx="14" cy="8" r="1.2" fill="#4F7942" opacity="0.2" />
        <circle cx="11" cy="13" r="1.2" fill="#4F7942" opacity="0.2" />
        <circle cx="16" cy="12" r="1.2" fill="#4F7942" opacity="0.2" />
        <circle cx="7" cy="13" r="1.2" fill="#4F7942" opacity="0.2" />
        <circle cx="13" cy="17" r="1.2" fill="#4F7942" opacity="0.2" />
        <circle cx="8" cy="17" r="1.2" fill="#4F7942" opacity="0.2" />
      </svg>
      <div className="h-px flex-1 max-w-[100px]" style={{ background: "linear-gradient(270deg, transparent, #4F794240)" }} />
    </div>
  );
}
