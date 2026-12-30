"use client";

import { useLang } from "@/lib/i18n";

const months: Record<string, string> = { May: "Mei", Aug: "Agu", Oct: "Okt", Dec: "Des", Present: "Sekarang" };

/** Menampilkan periode seperti "Oct 2021 - Sep 2022" sesuai bahasa aktif. */
export function Period({ value }: { value: string }) {
  const { lang } = useLang();
  return <>{lang === "en" ? value : value.replace(/[A-Z][a-z]+/g, (m) => months[m] ?? m)}</>;
}
