"use client";

import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t({ id: "Bahasa", en: "Language" })} className="flex items-center text-sm">
      {(["en", "id"] as const).map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="px-0.5 text-border">/</span>}
          <button
            type="button"
            aria-pressed={lang === code}
            aria-label={code === "en" ? "English" : "Bahasa Indonesia"}
            onClick={() => setLang(code)}
            className={cn(
              "rounded-md px-2 py-1.5 leading-none transition-colors",
              lang === code ? "bg-[#ffc400] font-semibold text-neutral-950" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {code.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
