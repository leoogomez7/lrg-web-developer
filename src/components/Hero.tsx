import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { preloadRoute } from "@/lib/preload-route";

const homeLogos = Object.entries(
  import.meta.glob<string>(
    "../assets/Logos home/*.{png,jpg,jpeg,webp,avif,svg}",
    { eager: true, import: "default" },
  ),
)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([, image]) => image);

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        {homeLogos.map((logo, index) => {
          const row = Math.floor(index / 2);
          const rowCount = Math.ceil(homeLogos.length / 2);
          const left = index % 2 === 0 ? 8 : 92;
          const direction = index % 2 === 0 ? -1 : 1;
          const top =
            rowCount === 1 ? 30 : 20 + (row / (rowCount - 1)) * 18;

          return (
            <motion.div
              key={logo}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                transformStyle: "preserve-3d",
              }}
              initial={false}
              animate={
                {
                  opacity: reduceMotion
                    ? [0.35, 0.45, 0.35]
                    : [0.4, 0.7, 0.4],
                  y: [0, direction * (reduceMotion ? 5 : 16), 0],
                  rotateX: [
                    direction * 8,
                    reduceMotion ? 4 : 16,
                    direction * 8,
                  ],
                  rotateY: reduceMotion ? [6, -6, 6] : [18, -18, 18],
                  rotateZ: reduceMotion ? [-2, 2, -2] : [-5, 5, -5],
                  scale: reduceMotion ? [1, 1.02, 1] : [1, 1.07, 1],
                }
              }
              transition={{
                duration: (reduceMotion ? 11 : 5) + (index % 4),
                delay: index * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="flex h-12 w-16 items-center justify-center sm:h-14 sm:w-20 md:h-16 md:w-24">
                <img
                  src={logo}
                  alt=""
                  loading="eager"
                  decoding="async"
                  className="max-h-full max-w-full object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="text-center">
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-4xl font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight font-semibold"
          >
            Tu Web,{" "}
            <span className="text-gradient">tus reglas.</span>{" "}
            Desarrollo la web a tu gusto.
          </motion.h1>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            Diseño y desarrollo páginas web rápidas, modernas y estratégicas
            enfocadas en conversión, imagen profesional y escalabilidad.
          </motion.p>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mx-auto mt-10 flex flex-wrap justify-center items-center gap-3"
          >
            <Link
              to="/proyectos"
              onMouseEnter={() => preloadRoute("/proyectos")}
              onFocus={() => preloadRoute("/proyectos")}
              onTouchStart={() => preloadRoute("/proyectos")}
              className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 rounded-full text-sm font-medium hover:scale-[1.02] transition-transform"
            >
              Ver proyectos
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <Link
              to="/clientes"
              onMouseEnter={() => preloadRoute("/clientes")}
              onFocus={() => preloadRoute("/clientes")}
              onTouchStart={() => preloadRoute("/clientes")}
              className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 rounded-full text-sm font-medium hover:scale-[1.02] transition-transform"
            >
              Clientes satisfechos
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <a
              href="https://lrg-store-shop.vercel.app/web-developer/productos"
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center justify-center rounded-full bg-linear-to-r from-gold via-amber-400 to-orange-400 px-6 py-3.5 text-sm font-semibold text-background shadow-lg shadow-gold/30 transition hover:-translate-y-0.5 hover:shadow-[0_18px_60px_-20px_rgba(245,158,11,0.65)]"
            >
              Comprar
            </a>
            <Link
              to="/contacto"
              onMouseEnter={() => preloadRoute("/contacto")}
              onFocus={() => preloadRoute("/contacto")}
              onTouchStart={() => preloadRoute("/contacto")}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-black shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"
            >
              Contactar
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
