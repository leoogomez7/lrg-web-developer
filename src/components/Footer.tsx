import { Globe, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101113] px-6 py-5 text-center text-xs text-muted-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2">
        <p>© {new Date().getFullYear()} LRG Web Developer. Todos los derechos reservados.</p>
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>
            Si querés hacer tu página web, seguinos en Instagram y conocé LRG Web Developer.
          </span>
          <a
            href="https://instagram.com/lrg.web.developer"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 underline underline-offset-2 transition-colors hover:text-foreground"
          >
            <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            Instagram
          </a>
          <a
            href="https://lrg-web-developer.vercel.app"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 underline underline-offset-2 transition-colors hover:text-foreground"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            LRG Web Developer
          </a>
        </div>
      </div>
    </footer>
  );
}
