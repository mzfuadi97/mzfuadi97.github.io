"use client";

import { useLang, type Text } from "@/lib/i18n";

/** Menampilkan teks dua bahasa; bagian di antara **...** diberi highlight kuning. */
export function Highlight({ text }: { text: Text }) {
  const { t } = useLang();
  return (
    <>
      {t(text)
        .split("**")
        .map((part, i) =>
          i % 2 ? (
            <mark
              key={i}
              className="box-decoration-clone rounded-sm bg-[#ffc400]/50 px-1 font-medium text-foreground dark:bg-transparent dark:px-0 dark:text-[#ffc400]"
            >
              {part}
            </mark>
          ) : (
            part
          )
        )}
    </>
  );
}
