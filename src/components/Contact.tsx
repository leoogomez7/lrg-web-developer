import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

export function Contact() {
  return (
    <section id="contact" className="relative pt-20 pb-12 px-6">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none opacity-50" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.65 0.22 295 / 0.15), transparent 70%)" }} />

      <div className="relative mx-auto max-w-5xl">
        <div className="text-center mb-12">
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass-strong .rounded-[2rem] p-10 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-violet/30 blur-[120px]" />
          <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-cyan/20 blur-[120px]" />

          <div className="relative">
            <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
              ¿Listo para llevar tu negocio al{" "}
              <span className="text-gradient">siguiente nivel digital?</span>
            </h2>
            <p className="text-muted-foreground mt-6 max-w-xl mx-auto">
              Hablemos de tu proyecto. Respuesta en menos de 24hs.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
              <a
                href="https://wa.me/5491132965583"
                target="_blank"
                rel="noreferrer noopener"
                className="group glass rounded-2xl p-5 text-left flex items-center gap-4 hover:border-accent/40 transition-all"
              >
                <div className="w-12 h-12 rounded-xl .bg-gradient-to-br from-green-500/30 to-emerald-500/20 flex items-center justify-center">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-green-400"
                    fill="none"
                  >
                    <path
                      d="M20.2 11.7a8.2 8.2 0 0 1-12.3 7.1L3 20l1.2-4.3A8.2 8.2 0 1 1 20.2 11.7Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8 7.1c-.3 0-.7.2-.9.5l-.5.7c-.3.4-.4.9-.2 1.4a9.3 9.3 0 0 0 5.9 5.9c.5.2 1 .1 1.4-.2l.7-.5c.3-.2.5-.6.5-.9v-.3l-2.3-1-.9 1c-.9-.4-1.7-1.2-2.1-2.1l1-.9-1-2.3H8Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider">WhatsApp</div>
                  <div className="text-sm font-medium truncate">+54 9 11 3296-5583</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </a>

              <a
                href="mailto:leorgomez7@gmail.com"
                className="group glass rounded-2xl p-5 text-left flex items-center gap-4 hover:border-accent/40 transition-all"
              >
                <div className="w-12 h-12 rounded-xl .bg-gradient-to-br from-violet/30 to-cyan/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider">Email</div>
                  <div className="text-sm font-medium truncate">leorgomez7@gmail.com</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6">
      <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
        <img src={logo} alt="LRG" className="w-9 h-9 rounded-full object-cover" />
        <div>© {new Date().getFullYear()} Leonardo Gómez · Diseño & Desarrollo Web</div>
        <div>Buenos Aires, Argentina</div>
        <a
          href="https://lrg-web-developer.vercel.app"
          target="_blank"
          rel="noreferrer noopener"
          className="transition-colors hover:text-foreground"
        >
          Web diseñada por LRG Web Developer
        </a>
      </div>
    </footer>
  );
}
