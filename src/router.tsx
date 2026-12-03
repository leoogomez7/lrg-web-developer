import {
  createRootRoute,
  createRoute,
  createRouter,
  HeadContent,
  Outlet,
} from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { SiteBackground } from "@/components/SiteBackground";
import type { CartSummary } from "@/types";

const About = lazy(() => import("@/components/About").then(({ About }) => ({ default: About })));
const Clients = lazy(() => import("@/components/Clients"));
const Comprar = lazy(() =>
  import("@/components/Comprar").then(({ Comprar }) => ({ default: Comprar })),
);
const Contact = lazy(() =>
  import("@/components/Contact").then(({ Contact }) => ({ default: Contact })),
);
const Pricing = lazy(() =>
  import("@/components/Pricing").then(({ Pricing }) => ({ default: Pricing })),
);
const Projects = lazy(() =>
  import("@/components/Projects").then(({ Projects }) => ({
    default: Projects,
  })),
);
const Proposals = lazy(() =>
  import("@/components/Proposals").then(({ Proposals }) => ({
    default: Proposals,
  })),
);
const Social = lazy(() =>
  import("@/components/Social").then(({ Social }) => ({ default: Social })),
);
const MoreInformation = lazy(() =>
  import("@/components/MoreInformation").then(({ MoreInformation }) => ({
    default: MoreInformation,
  })),
);

const siteUrl = "https://lrg-web-developer.vercel.app";

const pageHead = (path: string, title: string, description: string) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:url", content: `${siteUrl}${path}` },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ],
  links: [{ rel: "canonical", href: `${siteUrl}${path}` }],
});

function SiteLayout() {
  return (
    <>
      <HeadContent />
      <div className="relative min-h-screen bg-background text-foreground">
        <div className="relative z-10">
          <Nav />
          <main className="relative isolate">
            <SiteBackground />
            <div className="relative z-10">
              <Suspense
                fallback={
                  <div
                    className="flex min-h-[50vh] items-center justify-center px-6 text-sm text-muted-foreground"
                    role="status"
                  >
                    Cargando página…
                  </div>
                }
              >
                <Outlet />
              </Suspense>
            </div>
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}

function PurchasePage() {
  const [, setCartSummary] = useState<CartSummary | null>(null);
  return <Comprar onAddToCart={setCartSummary} />;
}

const rootRoute = createRootRoute({
  component: SiteLayout,
  notFoundComponent: () => (
    <div className="min-h-screen px-6 pt-32 text-center text-foreground">
      <h1 className="font-display text-3xl font-semibold">Página no encontrada</h1>
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Hero,
  head: () =>
    pageHead(
      "/",
      "Diseño y desarrollo web en Buenos Aires | LRG Web Developer",
      "Diseño y desarrollo de páginas web profesionales, rápidas y adaptadas a tu negocio. Conocé proyectos, servicios y opciones de contacto.",
    ),
});

const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "proyectos",
  component: Projects,
  head: () =>
    pageHead(
      "/proyectos",
      "Proyectos de diseño web | Portfolio LRG Web Developer",
      "Explorá páginas web, tiendas online y plataformas desarrolladas por LRG Web Developer para distintos negocios y clientes.",
    ),
});

const clientsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "clientes",
  component: Clients,
  head: () =>
    pageHead(
      "/clientes",
      "Clientes y opiniones | LRG Web Developer",
      "Conocé los proyectos realizados para clientes y sus opiniones sobre los sitios web diseñados y desarrollados por LRG Web Developer.",
    ),
});

const purchaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "comprar",
  component: PurchasePage,
  head: () =>
    pageHead(
      "/comprar",
      "Contratá una página web | LRG Web Developer",
      "Configurá tu proyecto web, elegí servicios y mantenimiento, y prepará los datos para avanzar con tu nueva página.",
    ),
});

const pricingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "presupuestos",
  component: Pricing,
  head: () =>
    pageHead(
      "/presupuestos",
      "Precios y presupuestos de diseño web | LRG Web Developer",
      "Consultá opciones y precios orientativos para landing pages, tiendas online, plataformas y mantenimiento web.",
    ),
});

const proposalsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "propuestas",
  component: Proposals,
  head: () =>
    pageHead(
      "/propuestas",
      "Servicios de diseño y desarrollo web | LRG Web Developer",
      "Descubrí las soluciones de diseño, desarrollo y mantenimiento web para llevar tu negocio al entorno digital.",
    ),
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "sobre-mi",
  component: AboutPage,
  head: () =>
    pageHead(
      "/sobre-mi",
      "Sobre Leonardo Gómez | LRG Web Developer",
      "Conocé a Leonardo Gómez, desarrollador web enfocado en crear sitios modernos, rápidos y adaptados a cada negocio.",
    ),
});

function AboutPage() {
  return (
    <div className="min-h-[100svh]">
      <About />
    </div>
  );
}

const socialRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "redes",
  component: Social,
  head: () =>
    pageHead(
      "/redes",
      "Redes sociales | LRG Web Developer",
      "Encontrá los perfiles y canales sociales de LRG Web Developer.",
    ),
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "contacto",
  component: ContactPage,
  head: () =>
    pageHead(
      "/contacto",
      "Contacto | Diseño y desarrollo web | LRG Web Developer",
      "Contactá a LRG Web Developer para conversar sobre tu página web, solicitar un presupuesto o iniciar un proyecto.",
    ),
});

const moreInformationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "mas-informacion",
  component: MoreInformation,
  head: () =>
    pageHead(
      "/mas-informacion",
      "Cómo trabajamos y cómo empezar | LRG Web Developer",
      "Conocé los métodos de pago, el flujo de trabajo y los materiales necesarios para iniciar tu proyecto web.",
    ),
});

function ContactPage() {
  return <Contact fullPage />;
}

const routeTree = rootRoute.addChildren([
  indexRoute,
  projectsRoute,
  clientsRoute,
  purchaseRoute,
  pricingRoute,
  proposalsRoute,
  aboutRoute,
  socialRoute,
  contactRoute,
  moreInformationRoute,
]);

export const getRouter = () =>
  createRouter({
    routeTree,
    scrollRestoration: true,
  });

export const router = getRouter();
