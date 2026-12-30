import { Github, Linkedin, Mail } from "lucide-react";
import { T } from "@/lib/i18n";
import { site } from "@/lib/data";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center">
        <h2 className="text-2xl font-semibold"><T id="Hubungi Saya" en="Get In Touch" /></h2>
        <p className="max-w-md text-sm text-muted-foreground">
          <T id="Terbuka untuk peluang dan kolaborasi. Hubungi saya, pasti saya balas." en="Open to opportunities and collaboration. Reach out and I will reply." />
        </p>
        <div className="flex items-center gap-4">
          <a href={site.linkedin} aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground"><Linkedin className="h-5 w-5" /></a>
          <a href={site.github} aria-label="GitHub" className="text-muted-foreground hover:text-foreground"><Github className="h-5 w-5" /></a>
          <a href={site.x} aria-label="X" className="text-muted-foreground hover:text-foreground"><XIcon className="h-5 w-5" /></a>
          <a href={`mailto:${site.email}`} aria-label="Email" className="text-muted-foreground hover:text-foreground"><Mail className="h-5 w-5" /></a>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">© {new Date().getFullYear()} {site.name}. <T id="Dibuat dengan Next.js." en="Built with Next.js." /></p>
      </div>
    </footer>
  );
}
