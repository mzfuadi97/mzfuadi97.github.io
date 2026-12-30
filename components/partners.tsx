import { Marquee } from "@/components/marquee";
import { T } from "@/lib/i18n";
import { partners } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Partners() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-title"
      className="container mx-auto max-w-6xl scroll-mt-16 px-4 py-16"
    >
      <h2 id="partners-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
        <T id="Pernah bekerja sama dengan" en="I've worked with" />
      </h2>
      {/* Logo memakai warna asli dengan latar transparan */}
      <div className="partners-carousel mt-8">
        <Marquee pauseOnHover duration="45s" className="p-0 [--gap:0px]">
          {partners.map((p) => (
            <img
              key={p.logo}
              src={p.logo}
              alt={p.name}
              width={480}
              height={240}
              className={cn("h-24 w-48 shrink-0 sm:h-28 sm:w-56", p.darkOutline && "logo-outline")}
            />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
