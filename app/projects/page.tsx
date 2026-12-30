import { ProjectCard } from "@/components/project-card";
import { T } from "@/lib/i18n";
import { projects } from "@/lib/data";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-16">
      <div className="mb-10 max-w-2xl">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground"><T id="Karya" en="Work" /></p>
        <h1 className="text-4xl font-semibold tracking-tight"><T id="Semua Proyek" en="All Projects" /></h1>
        <p className="mt-3 text-muted-foreground"><T id="Proyek data, otomasi, dan web pilihan dari portofolio saya." en="Selected data, automation, and web projects from my portfolio." /></p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </div>
  );
}
