"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileDown } from "lucide-react";
import { HeroName } from "@/components/hero-name";
import { T, useLang } from "@/lib/i18n";
import { site, services } from "@/lib/data";

export function Hero() {
  const { t } = useLang();
  return (
    <section className="overflow-x-clip">
      <div className="container mx-auto max-w-6xl px-4 pb-16 pt-10 sm:pt-14">
        <HeroName>
          <p className="hero-rise flex items-center gap-2 text-sm font-medium" style={{ animationDelay: "0.35s" }}>
            <span className="h-2 w-2 rounded-full bg-[#ffc400]" aria-hidden="true" />
            <T id="Terbuka untuk proyek baru" en="Open to new projects" />
          </p>
          <p
            className="hero-rise mt-3 max-w-[34rem] text-base leading-7 text-muted-foreground sm:text-lg"
            style={{ animationDelay: "0.42s" }}
          >
            <strong className="font-semibold text-foreground"><T id="Saya Zaki, data analyst dan system analyst." en="I'm Zaki, a data analyst and system analyst." /></strong>{" "}
            <T
              id="Selama 4 tahun saya mengubah data, laporan, dan sistem internal menjadi keputusan bisnis yang lebih cepat dan jelas."
              en="For 4 years I have turned data, reporting, and internal systems into faster, clearer business decisions."
            />
          </p>
          <div className="hero-rise mt-5 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ animationDelay: "0.49s" }}>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#ffc400] px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-[#ffd23d]"
            >
              <T id="Mulai proyek" en="Start a project" /> <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={site.cv}
              download
              aria-label={t({ id: "Unduh CV (PDF)", en: "Download CV (PDF)" })}
              title={t({ id: "Unduh CV", en: "Download CV" })}
              className="-ml-3 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border transition-colors hover:border-[#ffc400] hover:bg-[#ffc400] hover:text-neutral-950"
            >
              <FileDown className="h-5 w-5" aria-hidden="true" />
            </a>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 py-2 text-sm font-semibold underline decoration-border decoration-2 underline-offset-8 transition-colors hover:decoration-[#ffc400]"
            >
              <T id="Lihat karya" en="See my work" />
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </HeroName>

        <ul
          aria-label={t({ id: "Yang saya kerjakan", en: "What I do" })}
          className="hero-rise mt-12 grid divide-y divide-border rounded-2xl bg-secondary/60 sm:mt-16 md:grid-cols-3 md:divide-x md:divide-y-0"
          style={{ animationDelay: "0.56s" }}
        >
          {services.map((s) => (
            <li key={s.title.en} className="px-6 py-5">
              <p className="font-semibold">{t(s.title)}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{t(s.description)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
