import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

export function Hero() {
  const glowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, oklch(0.65 0.22 295 / 0.15), transparent 40%)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-12">
      <div className="absolute inset-0 grid-bg" />
      <div ref={glowRef} className="absolute inset-0 pointer-events-none" />
      <div className="absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-violet/30 blur-[120px] animate-glow" />
      <div className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-cyan/20 blur-[120px] animate-glow" style={{ animationDelay: "2s" }} />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-4xl font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight font-semibold"
          >
            Tu Web,{" "}
            <span className="text-gradient">tus reglas.</span>{" "}
            Desarrollo la web a tu gusto.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            Diseño y desarrollo páginas web rápidas, modernas y estratégicas
            enfocadas en conversión, imagen profesional y escalabilidad.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mx-auto mt-10 flex flex-wrap justify-center items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 rounded-full text-sm font-medium hover:scale-[1.02] transition-transform"
            >
              Ver proyectos
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#clients"
              className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 rounded-full text-sm font-medium hover:scale-[1.02] transition-transform"
            >
              Clientes satisfechos
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="https://lrg-store-shop.vercel.app/web-design/productos"
              className="group inline-flex items-center justify-center rounded-full bg-linear-to-r from-gold via-amber-400 to-orange-400 px-6 py-3.5 text-sm font-semibold text-background shadow-lg shadow-gold/30 transition hover:-translate-y-0.5 hover:shadow-[0_18px_60px_-20px_rgba(245,158,11,0.65)]"
            >
              Comprar
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-black shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"
            >
              Contactar
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
