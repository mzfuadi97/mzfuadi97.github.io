"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "id" | "en";
/** Teks dua bahasa. */
export type Text = { id: string; en: string };

const STORAGE_KEY = "lang";

const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: "id",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "en") setLangState("en");
    } catch {
      // penyimpanan diblokir browser: pakai bahasa bawaan
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // pilihan tetap berlaku selama halaman terbuka
    }
  };

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const { lang, setLang } = useContext(LangContext);
  return { lang, setLang, t: (text: Text) => text[lang] };
}

/** Menampilkan teks sesuai bahasa aktif; bisa dipakai di server component. */
export function T(props: Text) {
  return <>{props[useContext(LangContext).lang]}</>;
}
