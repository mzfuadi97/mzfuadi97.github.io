import { MapPin } from "lucide-react";
import { Highlight } from "@/components/highlight";
import { T } from "@/lib/i18n";
import { aboutTopics, toolGroups } from "@/lib/data";

export function About() {
  return (
    <section data-line="start" id="about" aria-labelledby="about-title" className="container mx-auto max-w-6xl scroll-mt-16 px-4 py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="about-title" className="line-clear -mx-3 px-3 py-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          <T id="Tentang saya" en="About me" />
        </h2>
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold">
          <MapPin className="h-4 w-4" aria-hidden="true" /> Banjarmasin, Kalsel
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {aboutTopics.map((topic) => (
          <div key={topic.title.en} className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold"><T {...topic.title} /></h3>
            <p className="mt-2 leading-7 text-muted-foreground"><Highlight text={topic.body} /></p>
          </div>
        ))}
      </div>

      <div data-line="left" className="mt-6 rounded-2xl bg-background">
        <div className="rounded-2xl bg-secondary/60 p-6">
          <h3 className="text-lg font-semibold"><T id="Alat yang saya pakai" en="Tools I use" /></h3>
          <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {toolGroups.map((group) => (
              <div key={group.title.en}>
                <dt className="text-sm text-muted-foreground"><T {...group.title} /></dt>
                <dd className="mt-1 font-medium leading-7">{group.tools.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
