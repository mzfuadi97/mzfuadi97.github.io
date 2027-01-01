"use client";

import Link from "next/link";
import { Github, Globe } from "lucide-react";
import type { Project } from "@/lib/data";
import { T, useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const { t } = useLang();
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative">
        <img
          src={project.image}
          alt={`${t({ id: "Tampilan", en: "Screenshot of" })} ${t(project.title)}`}
          width={1280}
          height={720}
          loading="lazy"
          className="aspect-video h-auto w-full border-b border-border object-cover object-top"
        />
        <span className="absolute bottom-3 left-3 rounded-md bg-neutral-950 px-2 py-1 text-xs font-semibold text-white">
          {project.year}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-lg font-semibold leading-tight">{t(project.title)}</h3>
          <p className={cn("mt-2 text-sm text-muted-foreground", compact ? "line-clamp-2" : "")}>{t(project.summary)}</p>
        </div>
        {!compact && (
          <ul className="space-y-1 text-sm text-muted-foreground">
            {project.bullets.map((b) => (
              <li key={b.en} className="flex gap-2"><span aria-hidden="true">•</span><span>{t(b)}</span></li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, compact ? 3 : undefined).map((tool) => (
            <span key={tool} className="rounded-md border border-border bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">{tool}</span>
          ))}
          {compact && project.tech.length > 3 && (
            <span className="rounded-md border border-border bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">+{project.tech.length - 3}</span>
          )}
        </div>
        {(project.demo || project.code) && (
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <T id="Website" en="Website" />
              </a>
            )}
            {project.code && (
              <a
                href={project.code}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-secondary"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <T id="GitHub" en="GitHub" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
