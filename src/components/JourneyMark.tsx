export function JourneyMark({
  label,
  code,
  className = "bg-ivory",
}: {
  label: string;
  code: string;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`relative h-24 overflow-hidden md:h-32 ${className}`}>
      <svg
        viewBox="0 0 1440 128"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <path
          d="M-20 92 C 230 92, 300 26, 540 30 S 850 108, 1090 90 S 1320 34, 1460 44"
          stroke="#E89A58"
          strokeWidth="1"
          className="route-dash"
        />
        <circle cx="540" cy="30" r="3" fill="#173E52" />
        <circle cx="1090" cy="90" r="3" fill="#173E52" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center gap-3 bg-gradient-to-r from-transparent via-[var(--background)] to-transparent px-6">
        <span className="coordinate text-ocean/40">{code}</span>
        <span className="h-px w-8 bg-sunset/60" />
        <span className="eyebrow text-ocean/45">{label}</span>
        <span className="h-px w-8 bg-sunset/60" />
        <span className="coordinate text-ocean/40">ДӨЛГӨӨН ДАЛАЙ</span>
      </div>
    </div>
  );
}
