import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Crown,
  CreditCard,
  Banknote,
  CalendarDays,
  Rocket,
  Wrench,
  Layout,
  LayoutDashboard,
  CalendarCheck,
  ShoppingBag,
  Globe,
  Tags,
  FileText,
  Trophy,
  Settings2,
} from "lucide-react";
import { SectionLabel } from "./SectionLabel";

const packages = [
  {
    name: "Plan Esencial",
    icon: Crown,
    price: "Desde $100.000",
    description:
      "Tu presencia digital lista para operar. Todo lo necesario para que tu negocio exista en internet de forma segura y profesional, ideal para empezar rápido y escalar luego a un dominio personalizado.",
    accent: "violet",
    highlight: true,
    features: [
      {
        title: "Diseño y desarrollo web a medida",
        description:
          "Diseño visual atractivo y desarrollo de un sitio exclusivo, adaptado a la identidad de tu marca y a las imágenes de tu local, productos o servicios.",
      },
      {
        title: "Adaptabilidad total (diseño responsive)",
        description:
          "Visualización óptima y fluida desde celulares, tablets y computadoras de escritorio.",
      },
      {
        title: "Experiencia de usuario y navegación clara",
        description:
          "Organización estratégica de menús, accesos y secciones para que cada visitante encuentre fácilmente la información que busca.",
      },
      {
        title: "Secciones de servicios y productos",
        description:
          "Presentación ordenada de tus productos, servicios o áreas de especialización para explicar tu propuesta y guiar la navegación.",
      },
      {
        title: "Presentación institucional del negocio",
        description:
          "Espacio para mostrar la historia, los valores y los diferenciales de tu marca y transmitir confianza.",
      },
      {
        title: "Canales de contacto directo",
        description:
          "Integración de WhatsApp, correo electrónico y formulario web para recibir consultas, pedidos o solicitudes de presupuesto.",
      },
      {
        title: "Captación de consultas y clientes",
        description:
          "Formularios y llamadas a la acción organizados para facilitar el contacto de potenciales clientes.",
      },
      {
        title: "Integración con redes sociales",
        description:
          "Enlaces a los perfiles de tu negocio para conectar la web con Instagram y otras redes sociales.",
      },
      {
        title: "Galería profesional",
        description:
          "Espacio para exhibir fotografías del local, productos, servicios, equipo de trabajo u obras realizadas.",
      },
      {
        title: "Ubicación básica en mapa",
        description:
          "Inserción de un mapa interactivo en la web para que tus clientes sepan cómo llegar a tu local u oficina.",
      },
      {
        title: "Opiniones de clientes",
        description:
          "Posibilidad de mostrar reseñas reales de Google para reforzar la confianza en tu negocio.",
      },
      {
        title: "Usuarios y panel personal",
        description:
          "Si el proyecto incluye funciones de gestión, cada persona puede tener su cuenta y un panel con un resumen de sus compras, ventas, turnos u otra actividad del sistema.",
      },
      {
        title: "Novedades y contenido informativo",
        description:
          "Sección opcional para publicar noticias, artículos o casos de éxito que mantengan actualizado el sitio.",
      },
      {
        title: "Datos de impacto",
        description:
          "Bloque visual para destacar cifras relevantes, como proyectos realizados, clientes atendidos o años de trayectoria.",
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
        title: "Optimización de velocidad inicial",
        description:
          "Optimización de imágenes y recursos para ofrecer una carga rápida y una navegación fluida.",
      },
    ],
  },
  {
    name: "Plan Sistema Web",
    icon: CalendarDays,
    price: "Desde $4.000",
    description:
      "Acceso a un sistema compartido con una cuenta y un panel privado para cada usuario. Prueba gratuita por 4 días; el valor se adapta al período de uso o al nivel de actividad, según el sistema.",
    accent: "violet",
    features: [
      {
        title: "Prueba gratuita por 4 días",
        description:
          "Probá el sistema antes de comenzar a pagar y verificá si se adapta a tu forma de trabajar.",
      },
      {
        title: "Cuenta y panel individual",
        description:
          "Cada persona ingresa con su propio usuario y ve un panel con la información que le corresponde.",
      },
      {
        title: "Información separada por usuario o negocio",
        description:
          "Los datos y la actividad de cada cuenta se mantienen organizados dentro de la plataforma.",
      },
      {
        title: "Sincronización en la nube y acceso multidispositivo",
        description:
          "La información se almacena de forma centralizada y se conserva al ingresar con la misma cuenta desde un celular, tablet o computadora.",
      },
      {
        title: "Herramientas según el tipo de sistema",
        description:
          "Se pueden incluir funciones como agenda de turnos, reservas, gestión comercial, operaciones o emisión de documentos.",
      },
      {
        title: "Resumen e historial de actividad",
        description:
          "Consulta de los movimientos relevantes de cada cuenta, como turnos, ventas, compras, solicitudes o registros.",
      },
      {
        title: "Documentos descargables",
        description:
          "Cuando el sistema lo requiere, permite generar y descargar comprobantes, reportes u otros documentos en PDF.",
      },
      {
        title: "Integración de pagos",
        description:
          "Posibilidad de incorporar medios de cobro digitales para compras, reservas o servicios, según las necesidades del sistema.",
      },
      {
        title: "Modalidad de cobro flexible",
        description:
          "El esquema se define de acuerdo con el sistema y su nivel de uso; el alcance y el precio se informan antes de contratar.",
      },
    ],
  },
  {
    name: "Plan Impulso",
    icon: Rocket,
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
    icon: Globe,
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
    icon: Wrench,
    price: "Desde $19.000 / mes",
    description:
      "Mantenimiento preventivo mensual para cuidar la seguridad, disponibilidad y rendimiento de tu web. El plan base no incluye cambios de contenido; se pueden solicitar y cotizar por separado.",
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
        title: "Cambios de contenido",
        description:
          "Podés solicitar cambios de textos, precios, imágenes o banners. Se cotizan aparte según el alcance y se confirman antes de realizarlos.",
      },
      {
        title: "Nuevas funcionalidades",
        description:
          "Las nuevas secciones, formularios, integraciones o herramientas se evalúan y cotizan según la complejidad del proyecto.",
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

const webExamples = [
  {
    icon: Layout,
    title: "Landing Page",
    subtitle: "Web informativa",
    price: "Desde $100.000",
    audience: "Restaurantes, negocios y empresas.",
    reference: "Bodegón Delicia",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    subtitle: "Panel de administración",
    price: "Desde $190.000",
    audience: "Negocios que gestionan ventas, stock y clientes.",
    reference: "Digital Commerce Hub",
  },
  {
    icon: CalendarCheck,
    title: "Booking Page",
    subtitle: "Plataforma de reservas",
    price: "Desde $180.000",
    audience: "Barberos, peluquerías, consultorios y profesionales.",
    reference: "Mi Turno Ya Reservado",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    subtitle: "Tienda online",
    price: "Desde $410.000",
    audience: "Tiendas, negocios, kioscos y emprendimientos.",
    reference: "LRG Store Shop",
  },
  {
    icon: Globe,
    title: "Web institucional",
    subtitle: "Sitio profesional y portafolio",
    price: "Desde $180.000",
    audience: "Estudios, profesionales y empresas que presentan sus servicios.",
    reference:
      "EA Arquitectura · D&N Estudio Jurídico · Wilson Arquitectura · MA Arquitecta",
  },
  {
    icon: Tags,
    title: "Catálogo digital",
    subtitle: "Productos y servicios por categorías",
    price: "Desde $180.000",
    audience: "Marcas que quieren presentar y organizar su oferta online.",
    reference: "Revendedor Digital",
  },
  {
    icon: FileText,
    title: "Sistema de gestión documental",
    subtitle: "Documentos y operaciones comerciales",
    price: "Desde $260.000",
    audience: "Negocios que necesitan generar y consultar documentos online.",
    reference: "Manda Remito",
  },
  {
    icon: Trophy,
    title: "Plataforma de torneos",
    subtitle: "Ligas, grupos y resultados",
    price: "Desde $300.000",
    audience: "Comunidades y organizadores de competencias.",
    reference: "La Banda Gaming",
  },
];

const maintenanceItems = [
  {
    title: "Vigilancia de disponibilidad",
    description:
      "Comprobaciones periódicas para detectar si la página deja de responder y poder actuar ante una interrupción.",
  },
  {
    title: "Revisión preventiva de la base de datos",
    description:
      "Control del almacenamiento y de los registros para detectar problemas que puedan afectar el funcionamiento.",
  },
  {
    title: "Respaldos y recuperación",
    description:
      "Copias de seguridad resguardadas para facilitar la restauración de la web ante errores o pérdida de información.",
  },
  {
    title: "Chequeo de seguridad",
    description:
      "Revisión de certificados, configuración y señales de actividad inusual para reducir riesgos técnicos.",
  },
  {
    title: "Control de velocidad y recursos",
    description:
      "Seguimiento del rendimiento y del espacio utilizado para anticipar lentitud o límites de capacidad.",
  },
  {
    title: "Verificación de formularios e integraciones",
    description:
      "Comprobación de que los formularios y servicios conectados sigan funcionando correctamente.",
  },
  {
    title: "Revisión de dominio y certificado",
    description:
      "Seguimiento de vencimientos y configuración para evitar interrupciones por renovaciones pendientes.",
  },
  {
    title: "Asistencia ante incidencias técnicas",
    description:
      "Análisis de problemas de funcionamiento y orientación para resolver incidencias relacionadas con la web.",
  },
  {
    title: "Informe de estado",
    description:
      "Resumen de controles realizados y observaciones técnicas para que conozcas el estado de tu sitio.",
  },
];

const maintenancePlans = [
  {
    name: "Sin cambios",
    price: "Desde $19.000 / mes",
    modifications:
      "Mantenimiento preventivo clásico sin cambios de contenido. Incluye los controles y cuidados detallados arriba.",
  },
  {
    name: "Esencial",
    price: "Desde $25.000 / mes",
    modifications: "Hasta 4 modificaciones sencillas por mes.",
  },
  {
    name: "Avanzado",
    price: "Desde $32.000 / mes",
    modifications: "Hasta 4 modificaciones avanzadas por mes.",
  },
  {
    name: "Pro",
    price: "Desde $47.000 / mes",
    modifications: "Hasta 10 modificaciones por mes.",
  },
];

const projectRequirements = [
  "Seña del 50% del valor inicial.",
  "Logotipo de la marca en alta resolución.",
  "Fotografías, imágenes o material visual disponible.",
  "Información sobre servicios, productos o especialidades.",
  "Breve descripción de la empresa, marca o actividad profesional.",
  "Datos de contacto: WhatsApp, correo electrónico, dirección y horarios de atención.",
  "Enlaces a redes sociales.",
  "Material adicional para incorporar, como catálogos, documentos, certificados o reseñas.",
  "Acceso a Google Maps o Google Business Profile, si corresponde.",
  "Dominio web actual o nombre deseado para registrar, si corresponde.",
];

function QuestionMark({
  tone = "accent",
  size = "regular",
}: {
  tone?: "accent" | "gold";
  size?: "regular" | "small";
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full border font-bold ${
        size === "small" ? "h-5 w-5 text-[10px]" : "h-6 w-6 text-xs"
      } ${
        tone === "gold" ? "border-gold/50 text-gold" : "border-white/15 text-accent"
      }`}
    >
      ?
    </span>
  );
}

function AttentionNote({ children }: { children: ReactNode }) {
  return (
    <div className="mt-6 flex items-start gap-3 border-t border-gold/30 pt-4">
      <QuestionMark tone="gold" />
      <div className="min-w-0">
        <strong className="block text-gold">A tener en cuenta:</strong>
        <p className="text-sm text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}

export function Pricing() {

  return (
    <section id="pricing" className="relative pt-20 pb-12 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
            Inversión <span className="text-gradient">transparente</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Cada proyecto se cotiza según su complejidad. Estos son los puntos
            de partida para que sepas exactamente en qué estás invirtiendo.
          </p>
        </div>

        {/* Packages */}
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

                  {p.name === "Plan Esencial" && (
                    <AttentionNote>
                      Todos los valores son orientativos y pueden variar según la
                      complejidad del proyecto.
                    </AttentionNote>
                  )}

                  {p.name === "Plan Sistema Web" && (
                    <AttentionNote>
                      Los primeros 4 días son gratuitos. Después, el precio parte
                      de $4.000 y se define según el período o nivel de actividad
                      del sistema; el alcance se informa antes de comenzar.
                    </AttentionNote>
                  )}

                  {p.name === "Plan Impulso" && (
                    <AttentionNote>
                      El trabajo de <strong>SEO</strong> mejora la estructura de
                      la web para que escale posiciones en Google frente a
                      páginas que no están optimizadas. Esto es un proceso
                      progresivo y <strong>no garantiza visitas inmediatas</strong>.
                      Ten en cuenta que los primeros puestos suelen estar
                      ocupados por empresas que pagan publicidad directa
                      (anuncios), pero el SEO te asegura una presencia sólida en
                      los resultados naturales del buscador.
                    </AttentionNote>
                  )}

                  {p.name === "Plan Profesional" && (
                    <AttentionNote>
                      El dominio dura <strong>un año</strong> (luego se renueva)
                      y su compra depende de que el nombre esté{" "}
                      <strong>libre</strong>. Esto mejora la estructura web para
                      subir escalones, pero{" "}
                      <strong>
                        no garantiza aparecer primero en Google ni un aumento de
                        ventas inmediato
                      </strong>
                      , ya que los primeros puestos pertenecen a anuncios
                      pagados.
                    </AttentionNote>
                  )}

                  {p.name === "Mantenimiento Web" && (
                    <AttentionNote>
                      El valor desde $19.000 por mes corresponde al mantenimiento
                      preventivo sin cambios de contenido. Las actualizaciones y
                      nuevas funciones se cotizan aparte según el alcance, y se
                      confirman antes de realizarlas.
                    </AttentionNote>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <section className="mt-16" aria-labelledby="web-examples-title">
          <div className="mx-auto mb-8 max-w-4xl text-center">
            <h3
              id="web-examples-title"
              className="font-display text-3xl md:text-4xl font-semibold leading-tight tracking-tight"
            >
              Ejemplos de páginas web <span className="text-gradient">a desarrollar</span>
            </h3>
            <p className="mt-3 text-muted-foreground">
              Algunas ideas basadas en proyectos y clientes reales. Los valores
              son estimativos y se ajustan al alcance de cada propuesta.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {webExamples.map((example, index) => (
              <motion.article
                key={example.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                className="group relative overflow-hidden rounded-2xl glass p-6 transition-transform hover:-translate-y-1"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-violet/10 blur-2xl transition-colors group-hover:bg-violet/20" />
                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl glass text-accent">
                    <example.icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-5 font-display text-lg font-semibold">
                    {example.title}
                  </h4>
                  <p className="mt-1 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    {example.subtitle}
                  </p>
                  <p className="mt-4 font-display text-xl font-bold text-gradient">
                    {example.price}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {example.audience}
                  </p>
                  <p className="mt-2 text-[10px] font-mono italic text-muted-foreground/70">
                    Ejemplo: {example.reference}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
          <motion.a
            href="/contacto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="group relative mt-6 block overflow-hidden rounded-3xl glass-strong p-8 transition-all hover:border-accent/40 md:p-10"
          >
            <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-violet/15 blur-[100px]" />
            <div className="relative grid items-center gap-6 md:grid-cols-[auto_1fr_auto]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl glass text-accent">
                <Settings2 className="h-6 w-6" />
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-accent">
                  Desarrollo a medida
                </div>
                <h4 className="mt-1.5 font-display text-xl font-semibold md:text-2xl">
                  ¿Tu proyecto no aparece en estos ejemplos?
                </h4>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  También podemos desarrollar una web personalizada según tus
                  necesidades, aunque no esté en la lista. El precio parte de
                  $100.000 y se ajusta al alcance del proyecto.
                </p>
              </div>
              <div className="text-left md:text-right">
                <div className="font-display text-2xl font-bold text-gradient">
                  Desde $100.000
                </div>
                <div className="mt-1 text-[11px] font-mono text-muted-foreground transition-colors group-hover:text-foreground">
                  Cotizá tu proyecto →
                </div>
              </div>
            </div>
          </motion.a>
          <div
            className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground"
            role="note"
          >
            <QuestionMark tone="gold" size="small" />
            <p className="max-w-3xl text-left">
              Referencias orientativas: el presupuesto final depende del diseño,
              las funciones, el contenido y las integraciones necesarias.
            </p>
          </div>
        </section>

        <section
          className="mt-16 glass-strong rounded-3xl p-8 md:p-10"
          aria-labelledby="maintenance-title"
        >
          <div className="text-center">
            <h3
              id="maintenance-title"
              className="font-display text-3xl md:text-4xl font-semibold"
            >
              Tu web siempre <span className="text-gradient">impecable</span>
            </h3>
            <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Todos los planes incluyen el mantenimiento preventivo, los
              controles y los cuidados detallados arriba. La diferencia es la
              cantidad y complejidad de los cambios incluidos.
            </p>
          </div>

          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {maintenanceItems.map((item) => (
              <li
                key={item.title}
                className="grid grid-cols-[1rem_minmax(0,1fr)] items-start gap-3 text-sm text-muted-foreground"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <details className="group min-w-0">
                  <summary
                    aria-label={`Más información: ${item.title}`}
                    className="flex cursor-pointer list-none items-start gap-2 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden"
                  >
                    <span className="min-w-0 flex-1 leading-relaxed">
                      {item.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 text-xs font-bold text-accent transition hover:border-accent/50 hover:bg-accent/10"
                    >
                      ?
                    </span>
                  </summary>
                  <p className="mt-2 rounded-xl border border-white/10 bg-black/20 p-3 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </details>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {maintenancePlans.map((plan, index) => (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className={`relative rounded-2xl p-5 transition-all hover:-translate-y-1 glass ${
                  plan.name === "Avanzado" ? "border-accent/40" : ""
                }`}
              >
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {plan.name}
                </h4>
                <p className="mt-2 font-display text-2xl font-bold text-gradient">
                  {plan.price}
                </p>
                <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
                  {plan.modifications}
                </p>
              </motion.article>
            ))}
          </div>
          <AttentionNote>
            El precio final del mantenimiento depende de la complejidad del sitio,
            las tecnologías utilizadas y el alcance del servicio. Los cambios de
            contenido o nuevas funcionalidades se cotizan aparte y se confirman
            antes de realizarlos.
          </AttentionNote>
        </section>

        {/* Payments + flow */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="mt-8 glass-strong rounded-3xl p-8 md:p-10 relative overflow-hidden">
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-cyan/10 blur-[100px]" />
          <div className="relative grid md:grid-cols-2 gap-10">
            <div>
              <SectionLabel>Métodos de pago</SectionLabel>
              <h3 className="font-display text-2xl md:text-3xl font-semibold mt-3">¿Cómo se abona?</h3>
              <ul className="mt-6 space-y-4">
                <li className="flex items-start gap-3 text-sm"><Banknote className="w-5 h-5 text-accent mt-0.5 shrink-0" /><span className="text-muted-foreground"><strong className="text-foreground">Transferencia bancaria</strong> sin recargo.</span></li>
                <li className="flex items-start gap-3 text-sm"><CreditCard className="w-5 h-5 text-accent mt-0.5 shrink-0" /><span className="text-muted-foreground"><strong className="text-foreground">Tarjeta de crédito</strong> con recargo del 15% y hasta 6 cuotas.</span></li>
              </ul>
            </div>
            <div>
              <SectionLabel>Flujo de trabajo</SectionLabel>
              <h3 className="font-display text-2xl md:text-3xl font-semibold mt-3">¿Cómo trabajo?</h3>
              <ol className="mt-6 space-y-4">
                {["Abonás la seña del 50% para empezar el diseño.", "Realizo una demostración funcional de la web.", "Indicás qué modificar, quitar o agregar.", "Entrega final con el 50% restante abonado."].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm"><span className="w-6 h-6 rounded-full glass text-[11px] font-mono flex items-center justify-center shrink-0 text-accent">{i + 1}</span><span className="text-muted-foreground">{step}</span></li>
                ))}
              </ol>
            </div>
          </div>
          <div className="relative mt-10 border-t border-border/50 pt-8">
            <SectionLabel>Para empezar</SectionLabel>
            <h4 className="mt-3 font-display text-xl font-semibold md:text-2xl">
              Hoja de ruta y material necesario
            </h4>
            <p className="mt-2 text-sm text-muted-foreground">
              Para comenzar el proyecto y organizar los plazos, necesitaremos:
            </p>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projectRequirements.map((requirement, index) => (
                <li
                  key={requirement}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/10 p-3 text-xs leading-relaxed text-muted-foreground"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/30 text-[10px] font-mono text-accent">
                    {index + 1}
                  </span>
                  <span>{requirement}</span>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
