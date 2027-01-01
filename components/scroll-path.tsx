"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const DESKTOP = 768; // sama dengan breakpoint md
const SAMPLES = 600;

type Point = { x: number; y: number };
type Layout = {
  width: number;
  height: number;
  stroke: number;
  d: string;
  /** Titik di sepanjang garis beserta porsi panjangnya (0-1). */
  samples: (Point & { length: number })[];
};

/** true saat ujung garis sudah sampai di section kontak. */
const ArrivedContext = createContext(false);
export const useLineArrived = () => useContext(ArrivedContext);

/** Kurva S: tangen tegak lurus di tiap titik, sehingga sambungannya mulus. */
function buildPath(points: Point[]) {
  return points.slice(1).reduce((d, p, i) => {
    const prev = points[i];
    const mid = (prev.y + p.y) / 2;
    return `${d} C ${prev.x} ${mid}, ${p.x} ${mid}, ${p.x} ${p.y}`;
  }, `M ${points[0].x} ${points[0].y}`);
}

/**
 * Jalur dibentuk dari elemen bertanda data-line, sesuai urutannya di halaman:
 * - "start": masuk dari pojok kanan atas elemen
 * - "left" / "right": belokan di tepi halaman, setinggi tengah elemen
 * - "end": berhenti di tengah, tepat di bawah tepi atas elemen
 * Halaman tanpa "start" tidak memiliki garis.
 */
function measure(container: HTMLElement): Layout | null {
  const width = container.offsetWidth;
  const height = container.offsetHeight;
  const stroke = window.innerWidth >= DESKTOP ? 40 : 24;
  const origin = container.getBoundingClientRect();
  const marked = Array.from(container.querySelectorAll<HTMLElement>("[data-line]"));
  if (!marked.some((el) => el.dataset.line === "start")) return null;

  const points = marked.map((el): Point => {
    const rect = el.getBoundingClientRect();
    const top = rect.top - origin.top;
    const edge = Math.max(rect.left / 2, stroke / 2 + 4);
    switch (el.dataset.line) {
      case "start":
        return { x: width + stroke, y: top };
      case "end":
        return { x: width / 2, y: top + 40 };
      case "left":
        return { x: edge, y: top + rect.height / 2 };
      default:
        return { x: width - edge, y: top + rect.height / 2 };
    }
  });
  const d = buildPath(points);

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  const total = path.getTotalLength();
  const samples = Array.from({ length: SAMPLES + 1 }, (_, i) => {
    const { x, y } = path.getPointAtLength((total * i) / SAMPLES);
    return { x, y, length: i / SAMPLES };
  });
  return { width, height, stroke, d, samples };
}

/** Titik pada garis di ketinggian y. Nilai y selalu naik di sepanjang garis. */
function pointAt(samples: Layout["samples"], y: number) {
  let lo = 0;
  let hi = samples.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].y <= y) lo = mid;
    else hi = mid;
  }
  const a = samples[lo];
  const b = samples[hi];
  const k = Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y || 1)));
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, length: a.length + (b.length - a.length) * k };
}

export function ScrollPath({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [layout, setLayout] = useState<Layout | null>(null);
  const [arrived, setArrived] = useState(false);
  const reduced = useReducedMotion();

  // Ukur ulang setiap kali halaman atau tingginya berubah (ukuran layar, bahasa, font).
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setLayout(measure(el)));
    observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  // Ujung garis mulai di 60% tinggi layar dan selalu selesai sebelum halaman habis.
  const { scrollYProgress } = useScroll({ target: container, offset: ["start 0.6", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.0005 });
  const tip = useTransform(progress, (p) =>
    layout ? pointAt(layout.samples, p * layout.height) : { x: 0, y: 0, length: 0 }
  );
  const pathLength = useTransform(tip, (t) => t.length);
  const cx = useTransform(tip, (t) => t.x);
  const cy = useTransform(tip, (t) => t.y);

  // Dihitung dari progress, bukan tip: useTransform memperbarui tip saat render,
  // sehingga setState di sana akan memicu render tanpa henti.
  const syncArrived = useCallback(
    (p: number) => setArrived(!!layout && p * layout.height >= layout.samples[SAMPLES].y - 4),
    [layout]
  );
  useMotionValueEvent(progress, "change", syncArrived);
  useEffect(() => syncArrived(progress.get()), [syncArrived, progress]);

  return (
    <div ref={container} className="scroll-path relative isolate">
      {layout && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 -z-10"
          width={layout.width}
          height={layout.height}
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          fill="none"
          strokeWidth={layout.stroke}
          strokeLinecap="round"
        >
          <path d={layout.d} className="stroke-secondary" />
          {reduced ? (
            <path d={layout.d} stroke="#ffc400" />
          ) : (
            <>
              <motion.path d={layout.d} stroke="#ffc400" style={{ pathLength }} />
              <motion.circle
                r={layout.stroke / 2 + 6}
                strokeWidth={6}
                fill="#ffc400"
                className="stroke-background"
                cx={cx}
                cy={cy}
              />
            </>
          )}
        </svg>
      )}
      <ArrivedContext.Provider value={!!layout && (!!reduced || arrived)}>{children}</ArrivedContext.Provider>
    </div>
  );
}
