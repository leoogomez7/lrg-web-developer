import { useEffect, useRef } from "react";

export function SiteBackground() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.background = `radial-gradient(600px circle at ${event.clientX}px ${event.clientY}px, oklch(0.65 0.22 295 / 0.15), transparent 40%)`;
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 48% at 12% 24%, oklch(0.65 0.22 295 / 0.2), transparent 72%), radial-gradient(ellipse 68% 48% at 88% 72%, oklch(0.78 0.14 200 / 0.16), transparent 72%), radial-gradient(ellipse 60% 44% at 50% 48%, oklch(0.65 0.22 295 / 0.08), transparent 75%)",
        }}
      />
      <div ref={glowRef} className="absolute inset-0" />
      <div className="absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-violet/30 blur-[120px] animate-glow" />
      <div
        className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-cyan/20 blur-[120px] animate-glow"
        style={{ animationDelay: "2s" }}
      />
    </div>
  );
}
