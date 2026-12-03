import { motion } from "framer-motion";
import {
  Check,
  Crown,
  Gem,
  CreditCard,
  Banknote,
  Info,
} from "lucide-react";
import { SectionLabel } from "./SectionLabel";

const packages = [
  {
    name: "Plan Esencial",
    icon: Crown,
    price: "Desde $100.000",
    description:
      "Tu presencia digital lista para operar. Todo lo necesario para que tu negocio exista en internet de forma segura y profesional, ideal para empezar rápido y escalar luego a un dominio personalizado.",
    accent: "gold",
    features: [
      {
        title: "Diseño y desarrollo web a medida",
        description:
          "Creación de un sitio exclusivo adaptado a la identidad visual de tu marca, sin plantillas genéricas.",
      },
      {
        title: "Adaptabilidad total (diseño responsive)",
        description:
          "Visualización óptima y fluida desde celulares, tablets y computadoras de escritorio.",
      },
      {
        title: "Canales de contacto directo",
        description:
          "Botón flotante de WhatsApp para consultas rápidas, enlaces a redes sociales y formulario de contacto web.",
      },
      {
        title: "Ubicación básica en mapa",
        description:
          "Inserción de un mapa interactivo en la web para que tus clientes sepan cómo llegar a tu local u oficina.",
      },
      {
        title: "Certificado de seguridad SSL",
        description:
          "Encriptación de datos (candado HTTPS) para proteger la información de tus visitantes y evitar alertas de sitio no seguro.",
      },
      {
        title: "Hosting incluido y subdominio o dominio genérico",
        description:
          "Publicación inmediata de tu sitio web en nuestros servidores con una dirección funcional, sin costos extras de registro anual de marca.",
      },
      {
        title: "Cuentas de correo corporativo",
        description:
          "Creación de casillas profesionales con el dominio de tu empresa para transmitir mayor seriedad.",
      },
      {
        title: "Optimización de velocidad inicial",
        description:
          "Compresión de imágenes y código limpio para garantizar tiempos de carga rápidos.",
      },
    ],
  },
  {
    name: "Plan Impulso",
    icon: Gem,
    price: "$25.000",
    description:
      "Posicionamiento, visibilidad y atracción de clientes. Incluye todo lo del Plan Esencial y suma configuración estratégica para destacar en Google y captar tráfico local.",
    accent: "violet",
    highlight: true,
    features: [
      {
        title: "Alta y verificación en Google Search Console",
        description:
          "Vinculación oficial del sitio mediante etiqueta HTML para monitorear su rendimiento y salud en el buscador.",
      },
      {
        title: "Indexación activa y envío de Sitemap XML",
        description:
          "Creación y envío del mapa del sitio a Google, solicitando el rastreo de las páginas más importantes para acelerar su aparición en resultados.",
      },
      {
        title: "Auditoría técnica de rastreo (Robots.txt y Noindex)",
        description:
          "Revisión y configuración del código para asegurar que no existan bloqueos accidentales que impidan a Google leer y mostrar tu web.",
      },
      {
        title: "Optimización SEO On-Page (títulos y metadescripciones)",
        description:
          "Redacción estratégica de etiquetas título, descripciones y palabras clave en cada sección para mejorar el posicionamiento y atraer más clics.",
      },
      {
        title: "Perfil de Negocio en Google",
        description:
          "Creación, verificación y optimización de la ficha de tu empresa para aparecer en búsquedas locales y recibir reseñas.",
      },
      {
        title: "Mayor visibilidad y tráfico local",
        description:
          "Estrategia enfocada en captar usuarios de tu ciudad o barrio que estén buscando activamente tus productos o servicios.",
      },
      {
        title: "Medición de visitas con Google Analytics",
        description:
          "Instalación de herramientas estadísticas para conocer cuántas personas entran a tu web, desde qué dispositivos y qué secciones visitan más.",
      },
    ],
  },
  {
    name: "Plan Profesional",
    icon: Gem,
    price: "$60.000 / año",
    description:
      "Dominio personalizado y profesionalismo. Identidad propia, protección continua y respaldo técnico anual para tu marca en internet.",
    accent: "violet",
    features: [
      {
        title: "Registro y gestión de dominio personalizado",
        description:
          "Tramitación y renovación anual del nombre de tu marca con extensiones reconocidas como .COM, .COM.AR, .NET o .ORG.",
      },
      {
        title: "Dominios adicionales de expansión bonificados",
        description:
          "Posibilidad de incluir sin costo extra extensiones complementarias como .STORE u .ONLINE para proteger tu marca o lanzar futuras tiendas y campañas.",
      },
      {
        title: "Protección activa contra malware y hackers",
        description:
          "Configuración de barreras de seguridad y escaneo preventivo para evitar intrusiones, virus o caídas maliciosas en tu sitio.",
      },
      {
        title: "Certificado SSL y renovación automática",
        description:
          "Gestión integral del candado de seguridad HTTPS durante todo el año para que tu web mantenga su verificación de confianza.",
      },
      {
        title: "Configuración de DNS de alta velocidad",
        description:
          "Optimización de los registros del dominio para asegurar que tu página y tus correos corporativos respondan rápido y sin interrupciones.",
      },
      {
        title: "Asesoramiento y gestión técnica de vencimientos",
        description:
          "Nos encargamos del aspecto técnico y administrativo para que no corras el riesgo de perder tu dominio por olvidar renovarlo.",
      },
    ],
  },
  {
    name: "Mantenimiento Web",
    icon: Gem,
    price: "Desde $25.000 / mes",
    description:
      "Segura, rápida y actualizada mes a mes. Nos ocupamos de la parte técnica y evolutiva para que vos solo te enfoques en tu negocio.",
    accent: "violet",
    highlight: true,
    features: [
      {
        title: "Monitoreo continuo 24/7",
        description:
          "Supervisión permanente del estado de la web para detectar y resolver al instante cualquier caída o interrupción del servicio.",
      },
      {
        title: "Backups automáticos periódicos",
        description:
          "Copias de seguridad completas de tus archivos y base de datos almacenadas en la nube, listas para restaurar el sitio ante cualquier imprevisto.",
      },
      {
        title: "Soporte técnico directo y prioritario",
        description:
          "Canal de atención rápida para resolver dudas, inconvenientes o urgencias sin demoras ni intermediarios.",
      },
      {
        title: "Seguridad reforzada y firewall activo",
        description:
          "Actualización constante de parches de seguridad, bloqueo de intentos de acceso no autorizados y protección contra spam.",
      },
      {
        title: "Garantía de estabilidad en servidores",
        description:
          "Control continuo de los recursos de alojamiento para asegurar que el sitio soporte visitas sin colapsar ni volverse lento.",
      },
      {
        title: "Actualización de contenidos y cambios menores",
        description:
          "Modificación de textos, precios, banners o imágenes que necesites renovar periódicamente en tu página.",
      },
      {
        title: "Desarrollo de nuevas funcionalidades",
        description:
          "Incorporación progresiva de nuevas secciones, formularios, integraciones o herramientas a medida que tu proyecto crece.",
      },
      {
        title: "Optimización mensual de rendimiento",
        description:
          "Limpieza de archivos temporales, revisión de enlaces rotos y ajustes de velocidad para mantener la máxima puntuación de carga.",
      },
      {
        title: "Control de base de datos y seguridad avanzada",
        description:
          "Mantenimiento, depuración y blindaje de la estructura interna donde se guarda la información crítica de tu sitio.",
      },
    ],
  },
];

export function Pricing() {

  return (
    <section id="pricing" className="relative pt-20 pb-12 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
            Inversión <span className="text-gradient">transparente</span>
          </h2>
          <p className="text-muted-foreground mt-5 max-w-2xl mx-auto">
            Cada proyecto se cotiza según su complejidad. Estos son los puntos
            de partida para que sepas exactamente en qué estás invirtiendo.
          </p>
        </div>

        {/* Packages grid (excludes Plan Bronce) */}
        <div className="grid md:grid-cols-2 gap-6">
          {packages.filter((p) => p.name !== "Plan Bronce").map((p, i) => {
            const isGold = p.accent === "gold";
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className={`glass-strong rounded-3xl p-8 md:p-10 relative overflow-hidden ${
                  p.highlight ? "border-accent/40" : ""
                }`}
              >
                <div
                  className={`absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[100px] opacity-30 ${
                    isGold ? "bg-gold" : "bg-violet"
                  }`}
                />

                <div className="relative">
                  <details className="group">
                    <summary className="flex w-fit max-w-full cursor-pointer list-none items-center gap-3 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
                      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl glass ${isGold ? "text-gold" : "text-accent"}`}>
                        <p.icon className="h-5 w-5" />
                      </span>
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          role="heading"
                          aria-level={3}
                          className="font-display text-2xl font-semibold"
                        >
                          {p.name}
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 text-xs font-bold text-accent transition group-hover:border-accent/50 group-hover:bg-accent/10"
                        >
                          ?
                        </span>
                      </span>
                    </summary>
                    <p className="mt-3 max-w-prose rounded-xl border border-white/10 bg-black/20 p-3 text-xs leading-relaxed text-muted-foreground">
                      {p.description}
                    </p>
                  </details>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className={`font-display text-4xl md:text-5xl font-bold ${isGold ? "text-gradient-gold" : "text-gradient"}`}>
                      {p.price}
                    </span>
                  </div>

                  <ul className="mt-8 space-y-3">
                    {p.features.map((f) => (
                      <li
                        key={f.title}
                        className="grid grid-cols-[1rem_minmax(0,1fr)] items-start gap-3 text-sm text-muted-foreground"
                      >
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${isGold ? "text-gold" : "text-accent"}`} />
                        <details className="group min-w-0">
                          <summary
                            aria-label={`Más información: ${f.title}`}
                            className="flex cursor-pointer list-none items-start gap-2 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden"
                          >
                            <span className="min-w-0 flex-1 leading-relaxed">{f.title}</span>
                            <span
                              aria-hidden="true"
                              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 text-xs font-bold text-accent transition hover:border-accent/50 hover:bg-accent/10"
                            >
                              ?
                            </span>
                          </summary>
                          <p className="mt-2 rounded-xl border border-white/10 bg-black/20 p-3 text-xs leading-relaxed text-muted-foreground">
                            {f.description}
                          </p>
                        </details>
                      </li>
                    ))}
                  </ul>

                  {/* Per-package warnings (no background, left accent border) */}
                  {p.name === "Plan Esencial" && (
                    <div className="mt-6 rounded-md border-l-4 border-yellow-400 flex items-start gap-3 pl-3">
                      <Info className="w-5 h-5 mt-0.5 text-yellow-400" />
                      <div>
                        <strong className="block">A tener en cuenta:</strong>
                        <p className="text-sm text-muted-foreground">Todos los valores son orientativos y pueden variar según la complejidad del proyecto.</p>
                      </div>
                    </div>
                  )}

                  {p.name === "Plan Impulso" && (
                    <div className="mt-6 rounded-md border-l-4 border-yellow-400 flex items-start gap-3 pl-3">
                      <Info className="w-5 h-5 mt-0.5 text-yellow-400" />
                      <div>
                        <strong className="block">A tener en cuenta:</strong>
                        <p className="text-sm text-muted-foreground">El trabajo de <strong>SEO</strong> mejora la estructura de la web para que escale posiciones en Google frente a páginas que no están optimizadas. Esto es un proceso progresivo y <strong>no garantiza ventas inmediatas</strong>. Ten en cuenta que los primeros puestos suelen estar ocupados por empresas que pagan publicidad directa (anuncios), pero el SEO te asegura una presencia sólida en los resultados naturales del buscador.</p>
                      </div>
                    </div>
                  )}

                  {p.name === "Plan Profesional" && (
                    <div className="mt-6 rounded-md border-l-4 border-yellow-400 flex items-start gap-3 pl-3">
                      <Info className="w-5 h-5 mt-0.5 text-yellow-400" />
                      <div>
                        <strong className="block">A tener en cuenta:</strong>
                        <p className="text-sm text-muted-foreground">El dominio dura <strong>un año</strong> (luego se renueva) y su compra depende de que el nombre esté <strong>libre</strong>. Esto mejora la estructura web para subir escalones, pero <strong>no garantiza aparecer primero en Google ni un aumento de ventas inmediato</strong>, ya que los primeros puestos pertenecen a anuncios pagados.</p>
                      </div>
                    </div>
                  )}

                 {p.name === "Mantenimiento Web" && (
                    <div className="mt-6 rounded-md border-l-4 border-yellow-400 flex items-start gap-3 pl-3">
                      <Info className="w-5 h-5 mt-0.5 text-yellow-400" />
                      <div>
                        <strong className="block">A tener en cuenta:</strong>
                        <p className="text-sm text-muted-foreground">El precio de los planes de 4 cambios sencillos, 4 cambios complejos o 10 cambios complejos varía según las funcionalidades de tu web, si tiene base de datos (y otras tecnologías similares) y, si te pasas del límite de modificaciones mensuales, se cobrará un monto adicional proporcional a los cambios extra realizados.</p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Payments + flow */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="mt-16 glass-strong rounded-3xl p-8 md:p-10 relative overflow-hidden">
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-cyan/10 blur-[100px]" />
          <div className="relative grid md:grid-cols-2 gap-10">
            <div>
              <SectionLabel>Métodos de pago</SectionLabel>
              <h3 className="font-display text-2xl md:text-3xl font-semibold mt-3">¿Cómo se abona?</h3>
              <ul className="mt-6 space-y-4">
                <li className="flex items-start gap-3 text-sm"><Banknote className="w-5 h-5 text-accent mt-0.5 shrink-0" /><span className="text-muted-foreground"><strong className="text-foreground">Transferencia bancaria</strong> sin recargo.</span></li>
                <li className="flex items-start gap-3 text-sm"><CreditCard className="w-5 h-5 text-accent mt-0.5 shrink-0" /><span className="text-muted-foreground"><strong className="text-foreground">Tarjeta de crédito</strong> con recargo del 15% y hasta 12 cuotas.</span></li>
              </ul>
            </div>
            <div>
              <SectionLabel>Flujo de trabajo</SectionLabel>
              <h3 className="font-display text-2xl md:text-3xl font-semibold mt-3">¿Cómo trabajo?</h3>
              <ol className="mt-6 space-y-4">
                {["Abonás el 50% del monto para empezar el diseño.", "Realizo una demostración funcional de la web.", "Indicás qué modificar, quitar o agregar.", "Entrega final con el 50% restante abonado."].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm"><span className="w-6 h-6 rounded-full glass text-[11px] font-mono flex items-center justify-center shrink-0 text-accent">{i + 1}</span><span className="text-muted-foreground">{step}</span></li>
                ))}
              </ol>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
