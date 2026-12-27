import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MousePointerClick,
  X,
} from "lucide-react";
import { getAssetGalleryImages, type GalleryImages } from "@/lib/asset-gallery";
import bodegonDeliciaLogo from "@/assets/Logos home/Bodegon Delicia.webp";
import lrgStoreShopLogo from "@/assets/Logos home/LRG Store Shop.webp";
import mandaRemitoLogo from "@/assets/Logos home/Manda Remito.webp";
import miTurnoLogo from "@/assets/Logos home/Mi turno ya reservado.webp";
import eaArquitecturaLogo from "@/assets/Logos home/EA Arquitectura.webp";
import { BrandMark } from "./BrandMark";
import ImageGallery from "./ImageGallery";

type Project = {
  name: string;
  logo?: string;
  logoFit?: "cover" | "contain";
  type: string;
  url: string;
  images: GalleryImages;
  description: string;
  tech: string[];
  accent: string;
  available: boolean;
  stack: string;
};

type ProjectModalSection = {
  label: string;
  content: string;
  items?: string[];
};

const projectAssets = import.meta.glob<string>(
  "../assets/Proyectos/**/*.{jpg,jpeg,png,webp,avif}",
  { eager: true, import: "default" },
);

const getProjectImages = (folderName: string) =>
  getAssetGalleryImages(projectAssets, `/Proyectos/${folderName}/`);

const projects: Project[] = [
  {
    name: "Digital Commerce Hub",
    logo: undefined,
    type: "Panel web para gestionar un negocio digital.",
    url: "https://digital-commerce-hub-main.vercel.app",
    images: getProjectImages("Digital Commerce Hub"),
    description:
      "Centraliza la gestión de productos, clientes, ventas, gastos y ganancias en un mismo sistema.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    accent: "from-violet/40 to-cyan/20",
    available: true,
    stack: "dashboard",
  },
  {
    name: "Bodegón Delicia",
    logo: bodegonDeliciaLogo,
    type: "Sitio web gastronómico con menú digital.",
    url: "https://bodegon-delicia-web.vercel.app",
    images: getProjectImages("Bodegon Delicia"),
    description:
      "Presenta el menú y la propuesta del restaurante, además de información para visitar o reservar.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    accent: "from-gold/40 to-orange-500/20",
    available: true,
    stack: "",
  },
  {
    name: "Mi Turno Ya Reservado",
    logo: miTurnoLogo,
    type: "Plataforma web para gestionar turnos y reservas.",
    url: "https://mi-turno-ya-reservado.vercel.app",
    images: getProjectImages("Mi Turno Ya Reservado"),
    description:
      "Reúne en una plataforma web la gestión de turnos y profesionales.",
    tech: ["React", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS"],
    accent: "from-cyan/40 to-violet/20",
    available: true,
    stack: "",
  },
  {
    name: "Manda Remito",
    logo: mandaRemitoLogo,
    type: "Aplicación web para generar remitos digitales.",
    url: "https://manda-remito.vercel.app",
    images: getProjectImages("Manda Remito"),
    description:
      "Ayuda a organizar la emisión de remitos y consultar su estado desde un panel.",
    tech: ["React", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS"],
    accent: "from-gold/40 to-amber-500/20",
    available: true,
    stack: "",
  },
  {
    name: "Revendedor Digital",
    logo: undefined,
    type: "Catálogo web de servicios digitales.",
    url: "https://web-products-store.vercel.app",
    images: getProjectImages("Revendedor Digital"),
    description:
      "Permite explorar servicios por categoría, consultar sus detalles y precios, y coordinar pedidos por WhatsApp.",
    tech: ["React", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS"],
    accent: "from-emerald-500/30 to-cyan/20",
    available: true,
    stack: "",
  },
  {
    name: "La Banda Gaming",
    logo: undefined,
    type: "Plataforma web para organizar torneos de videojuegos.",
    url: "https://la-banda-gaming.vercel.app",
    images: getProjectImages("La Banda Gaming"),
    description:
      "Permite organizar ligas y competencias, y consultar grupos, llaves y resultados.",
    tech: ["React", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS"],
    accent: "from-violet/40 to-pink-500/20",
    available: true,
    stack: "",
  },
  {
    name: "LRG Store Shop",
    logo: lrgStoreShopLogo,
    type: "Plataforma de e-commerce con tres tiendas especializadas.",
    url: "https://lrg-store-shop.vercel.app",
    images: getProjectImages("LRG Store Shop"),
    description:
      "Reúne gaming y streaming, perfumería árabe y diseño web en tres tiendas distintas bajo un mismo dueño.",
    tech: ["React", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS"],
    accent: "from-amber-500/30 to-violet/20",
    available: true,
    stack: "",
  },
  {
    name: "EA Arquitectura",
    logo: eaArquitecturaLogo,
    logoFit: "contain",
    type: "Sitio institucional para un estudio de arquitectura.",
    url: "https://ea-arquitectura.vercel.app",
    images: getProjectImages("EA Arquitectura"),
    description:
      "Presenta servicios de diseño, proyecto y dirección de obra junto a un portafolio conceptual de viviendas, comercios y reformas.",
    tech: ["React", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS"],
    accent: "from-stone-500/30 to-amber-500/20",
    available: true,
    stack: "",
  },
];

const allSiteOrder = [
  "Bodegón Delicia",
  "Digital Commerce Hub",
  "Mi Turno Ya Reservado",
  "Manda Remito",
  "Revendedor Digital",
  "La Banda Gaming",
  "LRG Store Shop",
  "EA Arquitectura",
];
const allSites = allSiteOrder.map((projectName) => {
  const project = projects.find(({ name }) => name === projectName);
  if (!project) {
    throw new Error(`Project "${projectName}" is missing from the project catalog.`);
  }

  return {
    name: projectName === "Digital Commerce Hub" ? "Digital Commerce" : project.name,
    url: project.url,
    logo: project.logo,
    logoFit: project.logoFit,
  };
});

export function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);

  useEffect(() => {
    if (!activeProject && !showAllProjects) return;

    const previousOverflow = document.body.style.overflow;
    const appRoot = document.getElementById("root");
    const previousInert = appRoot?.inert ?? false;
    document.body.style.overflow = "hidden";
    if (appRoot) appRoot.inert = true;
    return () => {
      document.body.style.overflow = previousOverflow;
      if (appRoot) appRoot.inert = previousInert;
    };
  }, [activeProject, showAllProjects]);

  const modalSections = [
    {
      label: "Información del proyecto",
      content:
        "Consultá el resumen, las funciones y las tecnologías utilizadas en este proyecto.",
    },
  ];

  const getProjectIntro = (project: Project | null) => {
    return project?.description ?? "";
  };

  const getProjectModalSections = (
    project: Project | null,
  ): ProjectModalSection[] => {
    if (!project) return modalSections;
    if (project.name === "EA Arquitectura") {
      return [
        {
          label: "El estudio",
          content:
            "EA Arquitectura presenta una mirada integral del diseño: espacios con identidad, funcionalidad y precisión técnica, pensados para responder a las necesidades de cada cliente.",
        },
        {
          label: "Servicios",
          content:
            "El estudio acompaña distintas etapas del proyecto, desde la definición de la idea hasta su materialización.",
          items: [
            "Proyecto arquitectónico y documentación técnica.",
            "Dirección y seguimiento de obra.",
            "Interiorismo y consultoría.",
          ],
        },
        {
          label: "Proyectos seleccionados",
          content:
            "La galería muestra propuestas de viviendas, espacios comerciales e intervenciones. El sitio aclara que las imágenes son conceptuales y no representan obras ejecutadas por el estudio.",
        },
        {
          label: "Proceso de trabajo",
          content:
            "Un recorrido que ordena las decisiones y mantiene al cliente acompañado en cada etapa.",
          items: [
            "Primer encuentro y análisis del espacio.",
            "Conceptualización y desarrollo del proyecto ejecutivo.",
            "Planificación, dirección de obra y entrega.",
          ],
        },
        {
          label: "Enfoque de diseño",
          content:
            "La propuesta combina distribución, luz, materialidad y relación con el entorno para crear espacios funcionales con una identidad propia.",
        },
        {
          label: "Tecnologías",
          content: project.tech.join(", "),
        },
      ];
    }
    if (project.name === "Digital Commerce Hub") {
      return [
        {
          label: "Panel de control",
          content:
            "Centraliza la operación de un negocio digital en un tablero con resúmenes de ventas, inventario, clientes y actividad. La captura del proyecto identifica este entorno como una demostración.",
        },
        {
          label: "Productos y servicios",
          content:
            "Organiza las dos líneas principales del catálogo y permite consultar su estado.",
          items: [
            "Revisar productos y servicios disponibles.",
            "Consultar productos y servicios vendidos.",
            "Registrar nuevas entradas de productos.",
          ],
        },
        {
          label: "Ventas y operaciones",
          content:
            "Reúne las acciones necesarias para registrar ventas y mantener el seguimiento de la actividad comercial.",
          items: [
            "Registrar ventas de productos o servicios digitales.",
            "Consultar el resumen de ventas y movimientos.",
          ],
        },
        {
          label: "Reportes",
          content:
            "Incluye accesos a reportes mensuales, semanales y anuales para revisar la actividad del negocio en distintos períodos.",
        },
        {
          label: "¿A quién está dirigido?",
          content:
            "A emprendimientos que necesitan reunir en una misma herramienta la gestión de productos, servicios, clientes, ventas y resultados.",
        },
        {
          label: "Tecnologías",
          content: project.tech.join(", "),
        },
      ];
    }

    if (project.name === "Bodegón Delicia") {
      return [
        {
          label: "La propuesta",
          content:
            "Un sitio gastronómico para presentar Bodegón Delicia, su cocina casera y la información que necesitan sus comensales antes de visitarlo.",
        },
        {
          label: "Menú digital",
          content:
            "La carta y las fotografías ayudan a conocer la oferta del restaurante desde el celular o la computadora.",
          items: [
            "Platos caseros y clásicos de bodegón, como milanesas y tortillas.",
            "Imágenes para recorrer la propuesta gastronómica.",
          ],
        },
        {
          label: "Información para visitar",
          content:
            "El sitio reúne la ubicación y los datos de visita para ayudar a planificar cómo llegar al local.",
        },
        {
          label: "Recorrido del visitante",
          content:
            "Los visitantes pueden conocer el restaurante, explorar su menú y consultar la información del local antes de decidir su visita.",
        },
        {
          label: "Identidad del sitio",
          content:
            "Una presentación visual centrada en la comida y en facilitar el acceso a la carta y a los datos del restaurante.",
        },
        {
          label: "Tecnologías",
          content: project.tech.join(", "),
        },
      ];
    }

    if (project.name === "Mi Turno Ya Reservado") {
      return [
        {
          label: "La plataforma",
          content:
            "El sitio presenta Mi Turno Ya Reservado como una plataforma de turnos, bajo el mensaje «Un buen turno empieza acá».",
        },
        {
          label: "Turnos y profesionales",
          content:
            "La pantalla pública destaca la sincronización de turnos y profesionales, los dos elementos centrales de la propuesta.",
        },
        {
          label: "Experiencia digital",
          content:
            "Una propuesta web pensada para centralizar la gestión de turnos y profesionales en un mismo servicio.",
        },
        {
          label: "Tecnologías",
          content: project.tech.join(", "),
        },
      ];
    }

    if (project.name === "Manda Remito") {
      return [
        {
          label: "Panel principal",
          content:
            "El tablero resume los remitos registrados, los importes remitidos por moneda y los cobros pendientes.",
          items: [
            "Totales en pesos argentinos y dólares.",
            "Cantidad total de remitos.",
            "Importes pendientes de cobro.",
          ],
        },
        {
          label: "Gestión de remitos",
          content:
            "El menú reúne las opciones para iniciar y organizar los documentos emitidos.",
          items: [
            "Generar remitos.",
            "Consultar borradores y remitos emitidos.",
            "Acceder a la papelera.",
          ],
        },
        {
          label: "Clientes y cuenta",
          content:
            "La aplicación incluye una sección para gestionar clientes y accesos para crear una cuenta o iniciar sesión.",
        },
        {
          label: "Seguimiento de actividad",
          content:
            "El tablero permite revisar los totales por mes y consultar un resumen por métodos de pago.",
        },
        {
          label: "Tecnologías",
          content: project.tech.join(", "),
        },
      ];
    }

    if (project.name === "La Banda Gaming") {
      return [
        {
          label: "Crear un torneo",
          content:
            "La web permite iniciar torneos entre amigos y consultar los que ya fueron creados.",
        },
        {
          label: "Formatos disponibles",
          content:
            "Los organizadores pueden elegir el formato que mejor se adapte a su competencia.",
          items: ["Liga", "Eliminación", "Fase de grupos"],
        },
        {
          label: "Resultados y posiciones",
          content:
            "El sistema reúne los resultados de los encuentros y ayuda a seguir el avance de los participantes en el torneo.",
        },
        {
          label: "Estadísticas",
          content:
            "Las métricas disponibles se ajustan al tipo de competencia e incluyen goles, eliminaciones, sets y posiciones.",
        },
        {
          label: "Compartir el torneo",
          content:
            "La plataforma ofrece opciones para compartir la competencia y sus resultados.",
          items: ["PDF", "PNG", "Código QR", "WhatsApp"],
        },
        {
          label: "Ideal para",
          content:
            "Amigos, comunidades y organizadores que quieren armar una competencia, registrar resultados y compartir el avance.",
        },
        {
          label: "Tecnologías",
          content: project.tech.join(", "),
        },
      ];
    }

    if (project.name === "Revendedor Digital") {
      return [
        {
          label: "Catálogo de servicios",
          content:
            "Presenta servicios digitales organizados por categorías. Cada ficha puede incluir imagen, descripción, características y precio.",
        },
        {
          label: "Búsqueda y filtros",
          content:
            "Permite buscar por nombre, descripción o categoría, filtrar por categoría y ordenar los resultados por precio o nombre.",
        },
        {
          label: "Detalles y carrito",
          content:
            "Cada servicio tiene una página de detalle. Los visitantes pueden agregar opciones al carrito, ajustar cantidades y revisar un total estimado.",
        },
        {
          label: "Pedidos por WhatsApp",
          content:
            "El pedido se coordina directamente con el vendedor por WhatsApp; el precio final se confirma en esa conversación. También se puede consultar por un servicio individual.",
        },
        {
          label: "Experiencia del catálogo",
          content:
            "Una experiencia enfocada en descubrir servicios, revisar sus características y facilitar la consulta antes de confirmar el pedido.",
        },
        {
          label: "Tecnologías",
          content: project.tech.join(", "),
        },
      ];
    }

    if (project.name === "LRG Store Shop") {
      return [
        {
          label: "Tres tiendas, un mismo dueño",
          content:
            "La plataforma reúne tres tiendas con identidad y catálogo propios: LRG Arcade para gaming y streaming, LRG Scents para perfumería árabe y LRG Web Developer para diseño de páginas web.",
        },
        {
          label: "Experiencia por marca",
          content:
            "Desde la portada, cada visitante puede elegir el sector que le interesa. La navegación continúa dentro de la tienda correspondiente y adapta la experiencia a esa marca.",
        },
        {
          label: "Catálogo y carrito",
          content:
            "Cada tienda ofrece navegación por productos, herramientas para explorar el catálogo y acceso a los detalles de cada artículo. Los productos se pueden agregar al carrito para organizar la compra.",
        },
        {
          label: "Panel del cliente",
          content:
            "Cada cliente puede acceder a su cuenta para consultar sus compras y guardar productos favoritos.",
        },
        {
          label: "Panel de administración",
          content:
            "El administrador puede gestionar ventas, productos, proveedores y clientes, además de acceder a la papelera y administrar copias de seguridad.",
        },
        {
          label: "Reseñas",
          content:
            "La portada presenta opiniones de clientes y accesos para consultar o dejar reseñas en Trustpilot.",
        },
        {
          label: "Tecnologías",
          content: project.tech.join(", "),
        },
      ];
    }

    return modalSections;
  };

  const navigateProject = (direction: -1 | 1) => {
    if (!activeProject) return;

    const currentIndex = projects.findIndex(
      (project) => project.name === activeProject.name,
    );
    const nextIndex =
      (currentIndex + direction + projects.length) % projects.length;
    setActiveProject(projects[nextIndex]);
    setExpandedSection(null);
  };

  return (
    <section id="projects" className="relative pt-20 pb-12 px-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 .w-[800px] .h-[800px] rounded-full bg-violet/5 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
            Web de <span className="text-gradient">alto rendimiento</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Páginas web construidas con intención: rápidas, escalables y
            diseñadas para convertir un resultado de negocio tangible en cada
            visita.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mb-12">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              role="button"
              tabIndex={0}
              onClick={() => {
                setActiveProject(p);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  setActiveProject(p);
                }
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative glass rounded-3xl overflow-hidden hover:border-accent/30 transition-all flex flex-col h-full min-h-104 cursor-pointer"
            >
              <div className="relative">
                <div className="relative aspect-16/10 overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    width={1280}
                    height={832}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <BrandMark
                  name={p.name}
                  logo={p.logo}
                  fit={p.logoFit}
                  className="absolute left-1/2 top-full z-20 h-18 w-18 -translate-x-1/2 -translate-y-1/2"
                />
              </div>

              <div className="flex flex-1 flex-col px-6 pb-6 pt-12">
                <div className="flex flex-1 flex-col gap-3">
                  <h3 className="min-h-14 font-display text-xl font-semibold tracking-tight">
                    {p.name}
                  </h3>
                  <p className="min-h-20 flex-1 text-sm text-muted-foreground leading-relaxed">
                    {p.description}
                  </p>
                  <span className="min-h-10 text-xs text-accent font-mono uppercase tracking-wider">
                    {p.type}
                  </span>
                </div>

                <div className="min-h-14 flex flex-wrap content-start gap-1.5 mt-4">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 grid gap-3">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={(e) => e.stopPropagation()}
                    className="flex w-full items-center justify-center rounded-3xl border border-amber-400/40 bg-linear-to-r from-amber-500/15 via-orange-500/10 to-transparent px-4 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200 transition-all hover:border-amber-300/60 hover:bg-linear-to-r hover:from-amber-500/25 hover:via-orange-500/15 hover:to-transparent"
                  >
                    Ver página web
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveProject(p);
                    }}
                    className="flex w-full items-center justify-center rounded-3xl border border-amber-400/40 bg-linear-to-r from-amber-500/15 via-orange-500/10 to-transparent px-4 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200 transition-all hover:border-amber-300/60 hover:bg-linear-to-r hover:from-amber-500/25 hover:via-orange-500/15 hover:to-transparent"
                  >
                    Más información
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mb-10">
          <button
            type="button"
            onClick={() => setShowAllProjects((prev) => !prev)}
            className="inline-flex min-w-48 rounded-3xl border border-white/10 bg-white/5 px-8 py-4 items-center justify-center whitespace-nowrap text-center text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
          >
            {showAllProjects ? "Cerrar listado" : "Mostrar listado"}
          </button>
        </div>

        {activeProject &&
          createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/40 px-4 py-2 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <div
              key={activeProject.name}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="scrollbar-brand relative max-h-[calc(100dvh-1rem)] w-full max-w-2xl overflow-x-hidden overflow-y-auto overscroll-contain rounded-4xl border border-white/10 bg-slate-950/95 p-6 shadow-[0_35px_90px_-30px_rgba(0,0,0,0.85)] backdrop-blur-xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-20 -mx-6 -mt-6 mb-2 flex items-center justify-between gap-2 border-b border-white/10 bg-slate-950/95 px-3 py-2 backdrop-blur-xl">
                <button
                  type="button"
                  aria-label="Proyecto anterior"
                  onClick={() => navigateProject(-1)}
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-muted-foreground transition hover:bg-white/10 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>
                <span className="text-xs text-muted-foreground">
                  {projects.findIndex(
                    (project) => project.name === activeProject.name,
                  ) + 1}{" "}
                  / {projects.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Proyecto siguiente"
                    onClick={() => navigateProject(1)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-muted-foreground transition hover:bg-white/10 hover:text-white"
                  >
                    <span className="hidden sm:inline">Siguiente</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Cerrar modal"
                    autoFocus
                    onClick={() => setActiveProject(null)}
                    className="rounded-full border border-white/10 bg-white/5 p-2 text-muted-foreground transition hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="mt-8 mb-4 text-xs leading-relaxed uppercase tracking-[0.22em] text-accent font-mono">
                Información detallada
              </div>
              <div className="flex min-w-0 items-center gap-3">
                <BrandMark
                  name={activeProject.name}
                  logo={activeProject.logo}
                  fit={activeProject.logoFit}
                  className="h-14 w-14"
                />
                <h3
                  id="project-modal-title"
                  className="min-w-0 break-words font-display text-2xl font-semibold tracking-tight"
                >
                  {activeProject.name}
                </h3>
              </div>
              <div className="mt-1 space-y-1 text-sm leading-relaxed text-muted-foreground">
                <p>{activeProject.type}</p>
                {getProjectIntro(activeProject) ? (
                  <p className="whitespace-pre-line">
                    {getProjectIntro(activeProject)}
                  </p>
                ) : null}
              </div>

              <ImageGallery
                key={activeProject.name}
                images={activeProject.images}
                title={activeProject.name}
                showFrame={false}
              />

              <div className="mt-6 flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground overflow-hidden">
                {getProjectModalSections(activeProject).map((section) => (
                  <div key={section.label} className="space-y-2">
                    <button
                      type="button"
                      aria-expanded={expandedSection === section.label}
                      onClick={() =>
                        setExpandedSection((current) =>
                          current === section.label ? null : section.label,
                        )
                      }
                      className="flex w-full items-center justify-center rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-all hover:border-white/20 hover:bg-slate-900"
                    >
                      {section.label}
                    </button>
                    {expandedSection === section.label ? (
                      <div className="rounded-3xl border border-white/10 bg-slate-950/95 px-5 py-4 text-left text-sm leading-relaxed text-muted-foreground">
                        <p>{section.content}</p>
                        {section.items && (
                          <ul className="mt-3 space-y-2">
                            {section.items.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ) : null}
                  </div>
                ))}

                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex w-full items-center justify-center rounded-3xl border border-amber-400/40 bg-linear-to-r from-amber-500/15 via-orange-500/10 to-transparent px-4 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200 transition-all hover:border-amber-300/60 hover:bg-linear-to-r hover:from-amber-500/25 hover:via-orange-500/15 hover:to-transparent"
                >
                  VER PÁGINA WEB
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )}

        {showAllProjects &&
          createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/50 px-4 py-4 backdrop-blur-sm"
            onClick={() => setShowAllProjects(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="projects-list-title"
              className="scrollbar-brand max-h-[calc(100dvh-2rem)] w-full max-w-5xl overflow-x-hidden overflow-y-auto overscroll-contain rounded-3xl border border-border bg-background shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-border bg-background/95 p-6 backdrop-blur md:p-8">
                <div className="min-w-0 flex-1">
                  <div className="break-words text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                    Listado completo
                  </div>
                  <h3
                    id="projects-list-title"
                    className="mt-2 break-words font-display text-2xl font-semibold tracking-tight md:text-3xl"
                  >
                    Todos mis proyectos
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Cerrar listado de proyectos"
                  autoFocus
                  onClick={() => setShowAllProjects(false)}
                  className="shrink-0 rounded-full border border-white/10 bg-white/5 p-2 text-muted-foreground transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="divide-y divide-border">
                {allSites.map((s) => (
                  <div
                    key={s.name}
                    className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-white/3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 md:px-8"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <BrandMark
                        name={s.name}
                        logo={s.logo}
                        fit={s.logoFit}
                        className="h-11 w-11"
                      />
                      <div className="break-words font-medium">{s.name}</div>
                    </div>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full glass px-4 py-2 text-xs font-medium transition-all hover:border-accent/40 hover:bg-white/8 sm:w-auto"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Ver Página Web
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>,
          document.body,
        )}
      </div>
    </section>
  );
}
