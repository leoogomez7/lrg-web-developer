import React, { useState, useEffect } from 'react';
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from 'lucide-react';
import { getAssetGalleryImages, type GalleryImages } from "@/lib/asset-gallery";
import dyNLogo from "@/assets/Logos home/DyN.webp";
import maDesignLogo from "@/assets/Logos home/MA Design Arq.webp";
import wilsonArquitecturaLogo from "@/assets/Logos home/Wilson Arquitectura.webp";
import { BrandMark } from "./BrandMark";
import ImageGallery from "./ImageGallery";
import { motion, AnimatePresence } from "framer-motion";

const clientAssets = import.meta.glob<string>(
  "../assets/Clientes/**/*.{jpg,jpeg,png,webp,avif}",
  { eager: true, import: "default" },
);

const getClientImages = (
  folderName: string,
  opinions = false,
): GalleryImages | null => {
  const folderPath = `/Clientes/${folderName}/`;
  const filteredAssets = Object.fromEntries(
    Object.entries(clientAssets).filter(([path]) => {
      if (!path.includes(folderPath)) return false;
      const isOpinion = /opinion/i.test(path.split(/[\\/]/).pop() ?? "");
      return opinions ? isOpinion : !isOpinion;
    }),
  );
  const imagePaths = Object.keys(filteredAssets);

  if (imagePaths.length === 0) {
    if (opinions) return null;
    throw new Error(`No website images found for client "${folderName}".`);
  }

  return getAssetGalleryImages(filteredAssets, folderPath);
};

const getWebsiteImages = (folderName: string): GalleryImages => {
  const images = getClientImages(folderName);
  if (!images) {
    throw new Error(`No website images found for client "${folderName}".`);
  }
  return images;
};

// Corregido: Nombre de interfaz en singular para evitar conflictos
interface ClientData {
  name: string;
  logo: string;
  logoFit?: "contain" | "contain-tight";
  type: string;
  url: string;
  images: GalleryImages;
  reviewImages?: GalleryImages;
  description: string;
  tech: string[];
  accent: string;
  budgetUrl: string; 
  reviewImageUrl?: string;
}

type ClientListItem = Pick<
  ClientData,
  "name" | "logo" | "url" | "budgetUrl" | "reviewImageUrl"
>;

type ClientModalSection = {
  label: string;
  content: string;
  items?: string[];
};

function ClientGallerySwitcher({ client }: { client: ClientData }) {
  const [selectedGallery, setSelectedGallery] = useState<"website" | "review">(
    "website",
  );
  const images =
    selectedGallery === "website" ? client.images : client.reviewImages;

  return (
    <div>
      {images ? (
        <ImageGallery
          key={`${client.name}-${selectedGallery}`}
          images={images}
          showFrame={false}
          title={
            selectedGallery === "website"
              ? `Imágenes sobre la web: ${client.name}`
              : `Opinión del cliente: ${client.name}`
          }
        />
      ) : (
        <div className="mt-6 flex min-h-64 items-center justify-center rounded-3xl border border-white/10 bg-slate-900/50 px-5 text-center text-sm text-muted-foreground">
          Todavía no hay una opinión publicada para este cliente.
        </div>
      )}

      <div
        className="mt-3 grid grid-cols-2 gap-3"
        role="group"
        aria-label="Tipo de imágenes del cliente"
      >
        <button
          type="button"
          aria-pressed={selectedGallery === "website"}
          onClick={() => setSelectedGallery("website")}
          className={`rounded-2xl border px-3 py-3 text-center text-xs font-semibold uppercase tracking-wider transition ${
            selectedGallery === "website"
              ? "border-cyan/50 bg-cyan/10 text-cyan"
              : "border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white"
          }`}
        >
          Imágenes sobre la web
        </button>
        <button
          type="button"
          aria-pressed={selectedGallery === "review"}
          onClick={() => setSelectedGallery("review")}
          className={`rounded-2xl border px-3 py-3 text-center text-xs font-semibold uppercase tracking-wider transition ${
            selectedGallery === "review"
              ? "border-cyan/50 bg-cyan/10 text-cyan"
              : "border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white"
          }`}
        >
          Opinión del cliente
        </button>
      </div>
    </div>
  );
}

export default function Clients() {
  const dynImages = getWebsiteImages("Dyn");
  const dynReviewImages = getClientImages("Dyn", true);
  const wilsonImages = getWebsiteImages("Wilson Arquitectura");
  const wilsonReviewImages = getClientImages("Wilson Arquitectura", true);
  const maImages = getWebsiteImages("MA Arquitecta");
  const clientsList: ClientData[] = [
    {
      name: "D&N Estudio Jurídico",
      logo: dyNLogo,
      type: "Sitio institucional para un estudio jurídico.",
      url: "https://dyn-estudio-juridico.vercel.app",
      images: dynImages,
      reviewImages: dynReviewImages ?? undefined,
      description:
        "Presenta las áreas de práctica de D&N y facilita el contacto para consultas legales.",
      tech: ["React", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS"],
      accent: "from-amber-500/20 via-amber-600/5 to-transparent",
      budgetUrl: "https://drive.google.com/file/d/1exN4b1llXtnUtzMrR_0J9J80ddBIoqLr/view?usp=drivesdk",
      reviewImageUrl: dynReviewImages?.[0],
    },
    {
      name: "Wilson Arquitectura",
      logo: wilsonArquitecturaLogo,
      logoFit: "contain",
      type: "Sitio institucional y portafolio de arquitectura.",
      url: "https://wilsonarquitectura.com.ar",
      images: wilsonImages,
      reviewImages: wilsonReviewImages ?? undefined,
      description:
        "Muestra los servicios y obras del estudio, con galerías de proyectos y contacto directo.",
      tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      accent: "from-sky-500/20 via-sky-600/5 to-transparent",
      budgetUrl: "https://drive.google.com/file/d/1UJtskcJ5IwhUZ1ss2Y6DipnEZ-zEiYzM/view?usp=sharing",
      reviewImageUrl: wilsonReviewImages?.[0],
    },
    {
      name: "MA Arquitecta",
      logo: maDesignLogo,
      type: "Sitio institucional de arquitectura e interiorismo.",
      url: "https://ma-arquitecta.vercel.app",
      images: maImages,
      description:
        "Presenta los servicios del estudio y sus proyectos de viviendas, interiorismo y refacciones.",
      tech: ["React", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS"],
      accent: "from-stone-500/20 via-amber-600/5 to-transparent",
      budgetUrl:
        "https://drive.google.com/file/d/1_JFMH53w8fXqU55ISWFTyZ3_cDbPXuSl/view?usp=sharing",
    }
  ];
  const allClients: ClientListItem[] = clientsList;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeClient, setActiveClient] = useState<ClientData | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [showAllClients, setShowAllClients] = useState(false);

  const clientModalSections = [
    {
      label: "Información del sitio",
      content:
        "Consultá el propósito, el contenido y las tecnologías utilizadas en este sitio.",
    },
  ];

  const getClientModalSections = (
    client: ClientData | null,
  ): ClientModalSection[] => {
    if (!client) return clientModalSections;

    if (client.name === "MA Arquitecta") {
      return [
        {
          label: "El estudio",
          content:
            "MA Arquitecta presenta su trabajo en arquitectura e interiorismo, con una mirada contemporánea que combina creatividad y funcionalidad.",
        },
        {
          label: "Viviendas",
          content:
            "La sección de viviendas muestra proyectos residenciales del estudio.",
          items: ["Lote 610", "Lote 629"],
        },
        {
          label: "Refacciones y ampliaciones",
          content:
            "Presenta intervenciones para transformar espacios existentes y adaptarlos a nuevas necesidades.",
        },
        {
          label: "Interiorismo",
          content:
            "Incluye imágenes de ambientes y detalles que comunican el enfoque de diseño interior del estudio.",
        },
        {
          label: "Contacto",
          content:
            "El formulario permite describir una idea de proyecto y completar datos como ubicación y superficie. Al enviarlo, prepara la consulta para continuar por WhatsApp.",
        },
        {
          label: "Tecnologías",
          content: client.tech.join(", "),
        },
      ];
    }

    if (client.name === "Wilson Arquitectura") {
      return [
        {
          label: "El estudio",
          content:
            "Wilson Arquitectura es un estudio de Pilar, Buenos Aires, que integra diseño, planificación y gestión para transformar ideas en espacios funcionales.",
        },
        {
          label: "Servicios",
          content:
            "El sitio presenta el acompañamiento del estudio a lo largo del desarrollo de una obra.",
          items: [
            "Proyecto arquitectónico.",
            "Dirección de obra.",
            "Ejecución de obra.",
          ],
        },
        {
          label: "Casas y proyectos",
          content:
            "El portafolio reúne trabajos residenciales y comerciales con imágenes, nombre del proyecto, año y ubicación.",
          items: [
            "Viviendas unifamiliares como Casa Scott, Casa Coffee y Casa Inti.",
            "Proyectos comerciales como Proyecto Carla y Proyecto Salem.",
          ],
        },
        {
          label: "Concepto de diseño",
          content:
            "La propuesta combina diseño, funcionalidad y calidad, con espacios pensados para responder al estilo y las necesidades de cada cliente.",
        },
        {
          label: "Contacto y asesoramiento",
          content:
            "Los accesos del sitio permiten explorar los proyectos o solicitar asesoramiento al estudio.",
        },
        {
          label: "Tecnologías",
          content: client.tech.join(", "),
        },
      ];
    }

    if (
      client.name === "D&N Estudio Jurídico" ||
      client.name.toLowerCase().includes("dyn") ||
      client.url?.includes("dyn-estudio")
    ) {
      return [
        {
          label: "El estudio",
          content:
            "D&N Estudio Jurídico Integral es un estudio de abogados con atención en Merlo, Buenos Aires. El sitio funciona como su presentación institucional y punto de partida para conocer sus servicios.",
        },
        {
          label: "Áreas de práctica",
          content:
            "La web organiza la información legal del estudio para que cada visitante pueda identificar el área relacionada con su consulta.",
        },
        {
          label: "A quién está dirigido",
          content:
            "A personas y organizaciones que buscan orientación jurídica y quieren conocer el estudio antes de comunicarse.",
        },
        {
          label: "Contacto",
          content:
            "El sitio facilita el acceso a los canales de consulta del estudio para que los visitantes puedan solicitar información o coordinar el siguiente paso.",
        },
        {
          label: "Recorrido del visitante",
          content:
            "La información se presenta de forma institucional: conocer el estudio, revisar sus servicios y acceder a las vías de contacto.",
        },
        {
          label: "Tecnologías",
          content: client.tech.join(", "),
        },
      ];
    }

    return clientModalSections;
  };

  const getClientIntro = (client: ClientData | null) => {
    return client?.description ?? "";
  };

  // Rota las imágenes de las tarjetas cada dos segundos.
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => prevIndex + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!activeClient && !showAllClients) return;

    const previousOverflow = document.body.style.overflow;
    const appRoot = document.getElementById("root");
    const previousInert = appRoot?.inert ?? false;
    document.body.style.overflow = "hidden";
    if (appRoot) appRoot.inert = true;
    return () => {
      document.body.style.overflow = previousOverflow;
      if (appRoot) appRoot.inert = previousInert;
    };
  }, [activeClient, showAllClients]);

  const navigateClient = (direction: -1 | 1) => {
    if (!activeClient) return;

    const currentIndex = clientsList.findIndex(
      (client) => client.name === activeClient.name,
    );
    const nextIndex =
      (currentIndex + direction + clientsList.length) % clientsList.length;
    setActiveClient(clientsList[nextIndex]);
    setExpandedSection(null);
  };

  return (
    <section id="clients" className="pt-20 pb-12 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título de Clientes */}
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
            Mis clientes y <span className="text-gradient">su devolución</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Las páginas web de nuestros clientes y opiniones reales de quienes confiaron en nuestro servicio para llevar sus ideas al siguiente nivel digital.
          </p>
        </div>

        {/* Grilla de Clientes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clientsList.map((client, index) => {
            return (
              <motion.div
                key={client.name}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setActiveClient(client);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setActiveClient(client);
                  }
                }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative glass rounded-3xl overflow-hidden hover:border-accent/30 transition-all flex flex-col h-full w-full max-w-full text-left cursor-pointer"
              >
                {/* Contenedor de Imagen con transición automática */}
                <div className="relative w-full">
                  <div className="relative aspect-video overflow-hidden bg-black/20">
                    <div className={`absolute inset-0 bg-linear-to-br ${client.accent} opacity-50 group-hover:opacity-30 transition-opacity z-10 mix-blend-overlay`} />
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentImageIndex % client.images.length}
                        src={client.images[currentImageIndex % client.images.length]}
                        alt={client.name}
                        loading="lazy"
                        decoding="async"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </AnimatePresence>
                  </div>
                  <BrandMark
                    name={client.name}
                    logo={client.logo}
                    fit={client.logoFit ?? "contain-tight"}
                    className="absolute left-1/2 top-full z-20 h-18 w-18 -translate-x-1/2 -translate-y-1/2"
                  />
                </div>
                
                {/* Cuerpo del Proyecto */}
                <div className="relative z-10 flex flex-1 flex-col px-6 pb-6 pt-12">
                  <h3 className="min-h-14 text-xl font-bold text-foreground mb-2 transition-colors">
                    {client.name}
                  </h3>
                  
                  <p className="min-h-20 text-muted-foreground text-sm mb-4 flex-1 leading-relaxed">
                    {client.description}
                  </p>

                  {/* Tipo de proyecto */}
                  <span className="min-h-10 text-xs text-accent font-mono uppercase tracking-wider block">
                    {client.type}
                  </span>

                  {/* Bloque de Tecnologías */}
                  <div className="min-h-14 flex flex-wrap content-start gap-1.5 mt-4">
                    {client.tech.map((technology) => (
                      <span
                        key={technology}
                        className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Bloque de enlace inferior */}
                  <div className="mt-5 grid gap-3">
                    <a
                      href={client.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      onClick={(event) => event.stopPropagation()}
                      className="flex w-full items-center justify-center rounded-3xl border border-amber-400/40 bg-linear-to-r from-amber-500/15 via-orange-500/10 to-transparent px-4 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200 transition-all hover:border-amber-300/60 hover:bg-linear-to-r hover:from-amber-500/25 hover:via-orange-500/15 hover:to-transparent"
                    >
                      Ver página web
                    </a>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setActiveClient(client);
                      }}
                      className="flex w-full items-center justify-center rounded-3xl border border-amber-400/40 bg-linear-to-r from-amber-500/15 via-orange-500/10 to-transparent px-4 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200 transition-all hover:border-amber-300/60 hover:bg-linear-to-r hover:from-amber-500/25 hover:via-orange-500/15 hover:to-transparent"
                    >
                      Más información
                    </button>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-center mb-10 mt-10">
          <button
            type="button"
            onClick={() => setShowAllClients((prev) => !prev)}
            className="inline-flex min-w-48 rounded-3xl border border-white/10 bg-white/5 px-8 py-4 items-center justify-center whitespace-nowrap text-center text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
          >
            {showAllClients ? "Cerrar listado" : "Mostrar listado"}
          </button>
        </div>

        {activeClient &&
          createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/40 px-4 py-2 backdrop-blur-sm"
            onClick={() => setActiveClient(null)}
          >
            <div
              key={activeClient.name}
              role="dialog"
              aria-modal="true"
              aria-labelledby="client-modal-title"
              className="scrollbar-brand relative max-h-[calc(100dvh-1rem)] w-full max-w-2xl overflow-x-hidden overflow-y-auto overscroll-contain rounded-4xl border border-white/10 bg-slate-950/95 p-6 shadow-[0_35px_90px_-30px_rgba(0,0,0,0.85)] backdrop-blur-xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-20 -mx-6 -mt-6 mb-2 flex items-center justify-between gap-2 border-b border-white/10 bg-slate-950/95 px-3 py-2 backdrop-blur-xl">
                <button
                  type="button"
                  aria-label="Cliente anterior"
                  onClick={() => navigateClient(-1)}
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-muted-foreground transition hover:bg-white/10 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>
                <span className="text-xs text-muted-foreground">
                  {clientsList.findIndex(
                    (client) => client.name === activeClient.name,
                  ) + 1}{" "}
                  / {clientsList.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Cliente siguiente"
                    onClick={() => navigateClient(1)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-muted-foreground transition hover:bg-white/10 hover:text-white"
                  >
                    <span className="hidden sm:inline">Siguiente</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Cerrar modal"
                    autoFocus
                    onClick={() => setActiveClient(null)}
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
                  name={activeClient.name}
                  logo={activeClient.logo}
                  fit={activeClient.logoFit ?? "contain-tight"}
                  className="h-14 w-14"
                />
                <h3
                  id="client-modal-title"
                  className="min-w-0 break-words font-display text-2xl font-semibold tracking-tight"
                >
                  {activeClient.name}
                </h3>
              </div>
              <div className="mt-1 space-y-1 text-sm leading-relaxed text-muted-foreground">
                <p>{activeClient.type}</p>
                {getClientIntro(activeClient) ? (
                  <p>{getClientIntro(activeClient)}</p>
                ) : null}
              </div>

              <ClientGallerySwitcher
                key={activeClient.name}
                client={activeClient}
              />

              <div className="mt-6 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground overflow-hidden">
                {getClientModalSections(activeClient).map((section) => (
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
                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={activeClient.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex w-full items-center justify-center rounded-3xl border border-amber-400/40 bg-linear-to-r from-amber-500/15 via-orange-500/10 to-transparent px-4 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200 transition-all hover:border-amber-300/60 hover:bg-linear-to-r hover:from-amber-500/25 hover:via-orange-500/15 hover:to-transparent"
                  >
                    Ver página web
                  </a>
                  <a
                    href={activeClient.budgetUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex w-full items-center justify-center rounded-3xl border border-amber-400/40 bg-linear-to-r from-amber-500/15 via-orange-500/10 to-transparent px-4 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200 transition-all hover:border-amber-300/60 hover:bg-linear-to-r hover:from-amber-500/25 hover:via-orange-500/15 hover:to-transparent"
                  >
                    Ver presupuesto
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}

        {showAllClients &&
          createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/50 px-4 py-4 backdrop-blur-sm"
            onClick={() => setShowAllClients(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="clients-list-title"
              className="scrollbar-brand max-h-[calc(100dvh-2rem)] w-full max-w-5xl overflow-x-hidden overflow-y-auto overscroll-contain rounded-3xl border border-border bg-background shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-border bg-background/95 p-6 backdrop-blur md:p-8">
                <div className="min-w-0 flex-1">
                  <div className="break-words text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                    Listado completo
                  </div>
                  <h3
                    id="clients-list-title"
                    className="mt-2 break-words font-display text-2xl font-semibold tracking-tight md:text-3xl"
                  >
                    Todos mis clientes
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Cerrar listado de clientes"
                  autoFocus
                  onClick={() => setShowAllClients(false)}
                  className="shrink-0 rounded-full border border-white/10 bg-white/5 p-2 text-muted-foreground transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="divide-y divide-border">
                {allClients.map((s) => (
                <div
                  key={s.name}
                  // Cambiado a flex-col en celular y flex-row en escritorio
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-6 md:px-8 py-5 hover:bg-white/3 transition-colors"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <BrandMark
                      name={s.name}
                      logo={s.logo}
                      fit={s.logoFit ?? "contain-tight"}
                      className="h-11 w-11"
                    />
                    <div className="break-words font-medium text-base md:text-lg">{s.name}</div>
                  </div>
                  {/* Contenedor de botones adaptado para celulares */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto shrink-0">

                                  
                  {/* Botón 1: Ver Opinion */}
                  {s.reviewImageUrl && (
                    <a
                      href={s.reviewImageUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 glass rounded-full px-4 py-2 text-xs font-medium hover:bg-white/8 hover:border-accent/40 transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Ver opinion
                    </a>
                  )}

                  {/* Botón 2: Ver Presupuesto */}
                  <a
                    href={s.budgetUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 glass rounded-full px-4 py-2 text-xs font-medium hover:bg-white/8 hover:border-accent/40 transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Ver presupuesto
                  </a>

                  {/* Botón 3: Ver Página Web */}
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 glass rounded-full px-4 py-2 text-xs font-medium hover:bg-white/8 hover:border-accent/40 transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Ver página web
                  </a>
                  
                </div>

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
