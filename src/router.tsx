import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router";
import { useState } from "react";
import { About } from "@/components/About";
import Clients from "@/components/Clients";
import { Comprar } from "@/components/Comprar";
import { Contact, Footer } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Pricing } from "@/components/Pricing";
import { Projects } from "@/components/Projects";
import { Proposals } from "@/components/Proposals";
import { SiteBackground } from "@/components/SiteBackground";
import { Social } from "@/components/Social";
import type { CartSummary } from "@/types";

function SiteLayout() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <SiteBackground />
      <div className="relative z-10">
        <Nav />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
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
});

const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "proyectos",
  component: Projects,
});

const clientsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "clientes",
  component: Clients,
});

const purchaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "comprar",
  component: PurchasePage,
});

const pricingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "presupuestos",
  component: Pricing,
});

const proposalsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "propuestas",
  component: Proposals,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "sobre-mi",
  component: About,
});

const socialRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "redes",
  component: Social,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "contacto",
  component: Contact,
});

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
]);

export const getRouter = () =>
  createRouter({
    routeTree,
    scrollRestoration: true,
  });

export const router = getRouter();
