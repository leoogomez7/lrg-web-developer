import logo from "@/assets/logo.png";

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
