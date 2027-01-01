import { Code2, Database, Map, Rocket, ChevronDown } from "lucide-react";
import { careerSteps, otherExperience } from "@/lib/data";
import { T } from "@/lib/i18n";
import { Period } from "@/components/period";
import { cn } from "@/lib/utils";

const icons = { code: Code2, database: Database, map: Map, rocket: Rocket } as const;

export function ExperiencePipeline() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <ol className="isolate grid gap-10 lg:grid-cols-4 lg:gap-8">
        {careerSteps.map((step, i) => {
          const Icon = icons[step.icon];
          const isLatest = i === careerSteps.length - 1;
          return (
            <li
              key={step.company}
              className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center"
              style={{ ["--step" as string]: i }}
            >
              {/* Di desktop garis berawal dari ujung kiri, sebelum ikon pertama */}
              {i === 0 && (
                <span className="pipe-line pipe-line-start" aria-hidden="true">
                  <span className="pipe-dot" />
                </span>
              )}
              {/* Garis menuju peran berikutnya; titiknya berjalan pada giliran peran itu */}
              {!isLatest && (
                <span className="pipe-line" style={{ ["--step" as string]: i + 1 }} aria-hidden="true">
                  <span className="pipe-dot" />
                </span>
              )}
              <span
                className={cn(
                  "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
                  isLatest
                    ? "border-[#ffc400] bg-[#ffc400] text-neutral-950"
                    : "border-border bg-background text-foreground"
                )}
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" />
                {/* Garis tepi kuning yang tergambar saat titik tiba, sebelum titik lanjut berjalan */}
                <svg className="pipe-ring" viewBox="0 0 60 60" fill="none">
                  <rect x="1.5" y="1.5" width="57" height="57" rx="20" pathLength={1} />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground"><Period value={step.period} /></p>
                <h3 className="mt-1 text-lg font-semibold leading-snug"><T {...step.title} /></h3>
                <p className="text-sm text-muted-foreground">{step.company}</p>
                <p className="mt-3 text-sm font-medium leading-6"><T {...step.result} /></p>
                <p className="mt-2 text-sm text-muted-foreground">{step.tools.join(", ")}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <details className="group mt-10 rounded-2xl bg-secondary/60">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
          <span>
            {otherExperience.length} <T id="peran singkat lainnya" en="other short-term roles" />
          </span>
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ul className="divide-y divide-border px-6 pb-2">
          {otherExperience.map((job) => (
            <li key={job.company} className="flex flex-col gap-x-6 py-3 text-sm sm:flex-row sm:justify-between">
              <span>
                <span className="font-medium"><T {...job.title} /></span>
                <span className="text-muted-foreground">, {job.company}</span>
              </span>
              <span className="shrink-0 text-muted-foreground"><Period value={job.period} /></span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
