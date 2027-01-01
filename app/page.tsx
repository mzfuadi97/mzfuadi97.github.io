import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Marquee } from "@/components/marquee";
import { ProjectCard } from "@/components/project-card";
import { ExperiencePipeline } from "@/components/experience-pipeline";
import { Partners } from "@/components/partners";
import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { T, type Text } from "@/lib/i18n";
import { Period } from "@/components/period";
import { education, projects, site } from "@/lib/data";

function SectionHeading({ eyebrow, title, text }: { eyebrow: Text; title: Text; text?: Text }) {
  return (
    <div className="line-clear mx-auto mb-8 max-w-2xl px-6 py-4 text-center">
      <p className="mb-2 text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground"><T {...eyebrow} /></p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl"><T {...title} /></h2>
      {text ? <p className="mt-3 text-muted-foreground"><T {...text} /></p> : null}
    </div>
  );
}

export default function Home() {
  const latestProjects = projects.slice(0, 5);

  return (
    <div className="relative">
      <Hero />
      <About />

      <section id="career" className="scroll-mt-16 py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <div data-line="right">
            <SectionHeading
              eyebrow={{ id: "Karier", en: "Career" }}
              title={{ id: "Pengalaman Kerja", en: "Work Experience" }}
              text={{ id: "Empat peran utama, dari yang paling awal hingga terbaru.", en: "Four key roles, from earliest to most recent." }}
            />
            <ExperiencePipeline />
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-16">
        <div data-line="left">
          <SectionHeading eyebrow={{ id: "Belajar", en: "Learning" }} title={{ id: "Pendidikan", en: "Education" }} />
          <div className="grid gap-6 md:grid-cols-2">
            {education.map((ed) => (
              <div key={ed.degree.en} className="rounded-xl border border-border bg-card p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground"><Period value={ed.period} /></p>
                <h3 className="mt-2 text-lg font-semibold"><T {...ed.degree} /></h3>
                <p className="text-sm text-muted-foreground"><T {...ed.school} /></p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground"><T {...ed.note} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div className="line-clear -mx-3 px-3 py-2">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground"><T id="Karya" en="Work" /></p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl"><T id="Proyek Terbaru" en="Latest Projects" /></h2>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link href="/projects" className="line-clear -mx-3 inline-flex shrink-0 items-center gap-1 px-3 py-2 text-sm font-medium hover:underline">
              <T id="Semua proyek" en="All projects" /> <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={site.portfolio}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#ffc400] px-4 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-[#ffd23d]"
            >
              <T id="Portofolio" en="Portfolio" /> <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div data-line="right" className="grid gap-6 md:grid-cols-6">
          {latestProjects.map((p, i) => (
            <div key={p.slug} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
              <ProjectCard project={p} compact />
            </div>
          ))}
        </div>
      </section>

      <Partners />
    </div>
  );
}