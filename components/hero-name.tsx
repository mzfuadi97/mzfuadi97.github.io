"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const FIRST = "Muhammad";
const LAST = "Zaki";

function Letters({ text, offset = 0, onAvatarClick }: { text: string; offset?: number; onAvatarClick?: () => void }) {
  const { t } = useLang();
  return (
    <>
      {text.split("").map((char, i) => {
        const style = { ["--i" as string]: i + offset };
        return char === "i" ? (
          <span key={i} className="ci ci-i" style={style}>
            <span className="ci-stem" />
            <button type="button" className="ci-dot" onClick={onAvatarClick} aria-label={t({ id: "Lihat foto asli Zaki", en: "View Zaki's real photo" })} aria-haspopup="dialog">
              <img src="/images/avatar.png" alt="" />
            </button>
          </span>
        ) : (
          <span key={i} className="ci" style={style} aria-hidden="true">
            {char}
          </span>
        );
      })}
    </>
  );
}

/** Nama dua baris; `children` mengisi ruang di samping baris kedua. */
export function HeroName({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 80);
      // 0 di posisi atas, 1 setelah scroll satu tinggi layar
      const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      ref.current?.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={cn("hero-name", scrolled && "scrolled")}>
      <h1 className="contents">
        <span className="sr-only">{`${FIRST} ${LAST}`}</span>
        <span className="hero-line hero-line-first">
          <Letters text={FIRST} />
        </span>
        <span className="hero-line hero-line-last">
          <Letters text={LAST} offset={FIRST.length} onAvatarClick={() => dialog.current?.showModal()} />
        </span>
      </h1>
      <div className="hero-side">{children}</div>

      <dialog
        ref={dialog}
        aria-label={t({ id: "Foto asli Muhammad Zaki", en: "Photo of Muhammad Zaki" })}
        className="photo-dialog"
        // Klik di luar foto (backdrop) menutup modal
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <img src="/images/profile-photo.jpg" alt={t({ id: "Muhammad Zaki tersenyum, mengenakan jas dan dasi", en: "Muhammad Zaki smiling, wearing a suit and tie" })} width={545} height={545} />
        <button type="button" onClick={() => dialog.current?.close()} aria-label={t({ id: "Tutup foto", en: "Close photo" })}>
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </dialog>
    </div>
  );
}
