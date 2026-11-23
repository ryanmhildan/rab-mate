"use client";

import { useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";

/** Pengganti logo klien: fitur nyata RAB Mate yang bergerak sebagai marquee. */
export type BrandList = { name: string; icon: ReactNode };

/** Marquee ala hero-01 (shadcnspace, MIT). Berhenti saat di-hover, punya tombol jeda, dan diam di reduced motion. */
export default function BrandSlider({ brandList, title = "Semua yang Anda butuhkan untuk dokumen proyek" }: { brandList: BrandList[]; title?: string }) {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const still = reduce || paused;
  const loop = [...brandList, ...brandList];

  return (
    <section aria-label="Fitur RAB Mate" className="bg-surface pb-16 pt-4">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-6 flex items-center justify-center gap-3">
          <p className="text-sm font-medium text-slate-600">{title}</p>
          {!reduce && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={paused ? "Jalankan geseran fitur" : "Jeda geseran fitur"}
              className="grid h-8 w-8 place-items-center rounded-full text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 hover:text-slate-900"
            >
              {paused ? (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 2l7 4-7 4z" /></svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 2h2v8H3zM7 2h2v8H7z" /></svg>
              )}
            </button>
          )}
        </div>

        <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          {still ? (
            <ul className="flex flex-wrap justify-center gap-3">
              {brandList.map((b) => (
                <Chip key={b.name} {...b} />
              ))}
            </ul>
          ) : (
            <ul className="flex w-max animate-[hero-marquee_32s_linear_infinite] gap-3 group-hover:[animation-play-state:paused]" aria-hidden="false">
              {loop.map((b, i) => (
                <Chip key={`${b.name}-${i}`} {...b} hidden={i >= brandList.length} />
              ))}
            </ul>
          )}
        </div>
      </div>
      <style>{`@keyframes hero-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </section>
  );
}

function Chip({ name, icon, hidden }: BrandList & { hidden?: boolean }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-2.5 rounded-full bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200"
    >
      <span className="text-brand-600">{icon}</span>
      {name}
    </li>
  );
}
