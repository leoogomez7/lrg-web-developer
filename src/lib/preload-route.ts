const routeLoaders: Record<string, () => Promise<unknown>> = {
  "/proyectos": () => import("@/components/Projects"),
  "/clientes": () => import("@/components/Clients"),
  "/comprar": () => import("@/components/Comprar"),
  "/presupuestos": () => import("@/components/Pricing"),
  "/propuestas": () => import("@/components/Proposals"),
  "/sobre-mi": () => import("@/components/About"),
  "/redes": () => import("@/components/Social"),
  "/contacto": () => import("@/components/Contact"),
  "/mas-informacion": () => import("@/components/MoreInformation"),
};

export function preloadRoute(path: string) {
  const loadRoute = routeLoaders[path];
  if (!loadRoute) return;

  void loadRoute().catch((error: unknown) => {
    console.error(`No se pudo precargar la ruta "${path}".`, error);
  });
}
