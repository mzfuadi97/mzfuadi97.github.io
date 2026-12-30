"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/data";
import { LangToggle } from "@/components/lang-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { T, useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const links = [
  { label: { id: "Beranda", en: "Home" }, href: "/" },
  { label: { id: "Tentang", en: "About" }, href: "/#about" },
  { label: { id: "Karya", en: "Work" }, href: "/projects" },
  { label: { id: "Karier", en: "Career" }, href: "/#career" },
  { label: { id: "Mitra", en: "Partners" }, href: "/#partners" },
];

export function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto w-full max-w-6xl px-4 py-2">
        <div
          className={cn(
            "mx-auto flex h-14 items-center justify-between gap-3 rounded-full border transition-all duration-500 ease-out motion-reduce:transition-none",
            scrolled
              ? "max-w-[46rem] border-border bg-background/80 pl-6 pr-2.5 shadow-lg shadow-black/5 backdrop-blur-xl"
              : "max-w-6xl border-transparent bg-transparent px-0"
          )}
        >
          <Link href="/" aria-label={t({ id: "JEKDEV, kembali ke atas", en: "JEKDEV, back to top" })} className="shrink-0">
            <span className={cn("logo", scrolled && "logo-compact")} aria-hidden="true">
              <span className="logo-letters" />
              <span className="logo-dot" />
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <nav className="hidden items-center gap-1 md:flex" aria-label={t({ id: "Navigasi utama", en: "Main navigation" })}>
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {t(l.label)}
                </Link>
              ))}
            </nav>
            <LangToggle />
            <ThemeToggle />
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <T id="Mulai proyek" en="Start a project" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
