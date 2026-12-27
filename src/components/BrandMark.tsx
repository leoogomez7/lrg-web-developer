type BrandMarkProps = {
  name: string;
  logo?: string;
  fit?: "cover" | "contain" | "contain-tight";
  className?: string;
};

export function BrandMark({ name, logo, fit = "cover", className = "" }: BrandMarkProps) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div
      role="img"
      aria-label={`Logo de ${name}`}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-slate-950 shadow-lg ring-4 ring-slate-950/70 ${className}`}
    >
      {logo ? (
        <img
          src={logo}
          alt=""
          className={`h-full w-full ${
            fit === "contain"
              ? "object-contain p-[16%]"
              : fit === "contain-tight"
                ? "object-contain p-[8%]"
                : "object-cover"
          }`}
        />
      ) : (
        <span className="font-display text-xs font-bold tracking-wide text-cyan">{initials}</span>
      )}
    </div>
  );
}
