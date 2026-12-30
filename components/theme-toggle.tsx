"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useLang } from "@/lib/i18n";

export function ThemeToggle() {
  const { t } = useLang();
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <button className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-input" aria-label={t({ id: "Ganti tema terang atau gelap", en: "Toggle light or dark theme" })} />;

  const isDark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      aria-label={t({ id: "Ganti tema terang atau gelap", en: "Toggle light or dark theme" })}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
