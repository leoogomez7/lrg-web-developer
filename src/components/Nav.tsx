import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";
import { preloadRoute } from "@/lib/preload-route";

const storeProductsUrl = "https://lrg-store-shop.vercel.app/web-developer/productos";

const links = [
  { to: "/proyectos", label: "Proyectos" },
  { to: "/clientes", label: "Clientes" },
  { href: storeProductsUrl, label: "Comprar" },
  { to: "/presupuestos", label: "Presupuestos" },
  { to: "/propuestas", label: "Propuestas" },
  { to: "/sobre-mi", label: "¿Quién soy?" },
  { to: "/redes", label: "Mis redes" },
  { to: "/contacto", label: "Contactar" },
  { to: "/mas-informacion", label: "Más información" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      /* 
         CAMBIO CLAVE: quitamos mx-auto y añadimos left-4.
         Ahora el menú se pega a la izquierda con un pequeño margen.
      */
      className="fixed inset-x-0 top-0 z-9999 transition-all duration-500"
    >
      {/* Contenedor tipo Cápsula Negra */}
      <div
        className={`flex items-center justify-between gap-3 px-4 py-3 border-b border-border transition-all duration-500 ${
          scrolled ? "bg-black/80 backdrop-blur-xl shadow-2xl" : "bg-black/40 backdrop-blur-md"
        }`}
      >
        <div className="flex items-center gap-2 shrink-0">
          <Link to="/" aria-label="Inicio de LRG Web Developer" className="flex items-center gap-1">
            <img
              src={logo}
              alt="LRG Web Developer"
              className="w-8 h-8 rounded-full object-cover border border-white/20"
            />
            <span className="text-[9px] text-white/70 sm:text-[10px]">Página de inicio</span>
          </Link>
          <a
            href="https://lrg-web-developer.vercel.app"
            target="_blank"
            rel="noreferrer noopener"
            className="max-w-28 text-[9px] leading-tight text-white/70 hover:text-white sm:max-w-none sm:text-[10px]"
          >
            Web diseñada por LRG Web Developer
          </a>
        </div>

        {/* Menú PC (Centrado en PC) */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            activeProps={{
              className:
                "bg-white/15 text-white ring-1 ring-white/20 shadow-[0_0_16px_rgba(139,92,246,0.25)]",
            }}
            className="text-[11px] 2xl:text-[12px] text-white font-medium px-2.5 2xl:px-4 py-2 rounded-full hover:bg-white/10"
          >
            Inicio
          </Link>
          {links.map((link) =>
            "href" in link ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-[11px] 2xl:text-[12px] text-white/70 hover:text-white px-2.5 2xl:px-4 py-2 rounded-full hover:bg-white/10 whitespace-nowrap"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.to}
                to={link.to}
                onMouseEnter={() => preloadRoute(link.to)}
                onFocus={() => preloadRoute(link.to)}
                onTouchStart={() => preloadRoute(link.to)}
                activeOptions={{ exact: true }}
                activeProps={{
                  className:
                    "bg-white/15 text-white ring-1 ring-white/20 shadow-[0_0_16px_rgba(139,92,246,0.25)]",
                }}
                className="text-[11px] 2xl:text-[12px] text-white/70 hover:text-white px-2.5 2xl:px-4 py-2 rounded-full hover:bg-white/10 whitespace-nowrap"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Abrir menú"
          >
            {open ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            <span className="text-[10px] font-medium">Menú</span>
          </button>
        </div>
      </div>

      {/* Menú Mobile Desplegable */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden w-full bg-black/95 backdrop-blur-2xl rounded-4xl p-2 flex flex-col items-start border border-white/10 shadow-2xl overflow-hidden"
          >
            <Link
              to="/"
              activeOptions={{ exact: true }}
              activeProps={{
                className: "bg-white/15 text-white ring-1 ring-white/20",
              }}
              onClick={() => setOpen(false)}
              className="text-sm text-white font-medium px-4 py-2.5 rounded-xl hover:bg-white/10 w-full text-left"
            >
              Inicio
            </Link>
            {links.map((link) =>
              "href" in link ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={() => setOpen(false)}
                  className="text-sm text-white/70 hover:text-white px-4 py-2.5 rounded-xl hover:bg-white/10 w-full text-left"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  onMouseEnter={() => preloadRoute(link.to)}
                  onFocus={() => preloadRoute(link.to)}
                  onTouchStart={() => preloadRoute(link.to)}
                  activeOptions={{ exact: true }}
                  activeProps={{
                    className: "bg-white/15 text-white ring-1 ring-white/20",
                  }}
                  onClick={() => setOpen(false)}
                  className="text-sm text-white/70 hover:text-white px-4 py-2.5 rounded-xl hover:bg-white/10 w-full text-left"
                >
                  {link.label}
                </Link>
              ),
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
