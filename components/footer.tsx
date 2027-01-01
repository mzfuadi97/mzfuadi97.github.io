"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { T } from "@/lib/i18n";
import { site } from "@/lib/data";
import { useLineArrived } from "@/components/scroll-path";
import { cn } from "@/lib/utils";

const contacts = [
  { label: "LinkedIn", href: "https://www.linkedin.com/messaging/compose/?recipient=mzfuadi97&body=Halo%20Zaki%2C%20Saya%20punya%20masalah.%20Bisakah%20kamu%20bantu%20saya", icon: Linkedin },
  { label: "GitHub", href: site.github, icon: Github },
  { label: "Email", href: `mailto:${site.email}`, icon: Mail },
];

export function Footer() {
  const arrived = useLineArrived();
  return (
    <footer data-line="end" className="border-t border-border pb-12 pt-24">
      <div className="container mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center">
        <h2 className="text-2xl font-semibold"><T id="Hubungi Saya" en="Get In Touch" /></h2>
        <p className="max-w-md text-sm text-muted-foreground">
          <T id="Terbuka untuk peluang dan kolaborasi. Jika anda punya masalah maka saya solousinya." en="Open to opportunities and collaboration. If you have a problem, I'm your solution." />
        </p>
        <div className="flex items-center gap-4">
          {/* Logo menjadi kuning saat garis scroll sampai di sini */}
          {contacts.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
              className={cn(
                "grid h-11 w-11 place-items-center rounded-full border transition-colors duration-500 hover:border-[#ffc400]",
                arrived
                  ? "border-[#ffc400] bg-[#ffc400] text-neutral-950"
                  : "border-border bg-background text-muted-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">© {new Date().getFullYear()} {site.name}.</p>
      </div>
    </footer>
  );
}
