"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

/** Pratinjau lembar invoice dengan placeholder jujur ([Logo], "Cap Anda"); sakelarnya meniru halaman cetak di aplikasi. */
export function KopPreview() {
  const [cap, setCap] = useState(true);
  const [ttd, setTtd] = useState(true);

  return (
    <div className="glass-strong rounded-[22px] p-3 sm:p-4">
      <div className="light-island mx-auto max-w-[440px] rounded-xl bg-surface p-6 font-serif text-[12px] text-slate-900 shadow-sm ring-1 ring-line sm:p-8">
        <div className="flex items-center gap-3 border-b-[3px] border-double border-slate-900 pb-2">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-dashed border-slate-400 font-sans text-[9px] font-semibold text-slate-600">[Logo]</div>
          <div className="flex-1 text-center">
            <div className="text-[15px] font-bold uppercase tracking-wide">Nama Perusahaan Anda</div>
            <div className="text-[10px] text-slate-600">Alamat, telepon, email, dan NPWP</div>
          </div>
        </div>
        <div className="mt-3 text-center font-bold underline">INVOICE</div>
        <div className="mt-3 space-y-1.5" aria-hidden="true">
          <div className="h-1.5 w-3/4 rounded bg-slate-100" />
          <div className="h-1.5 w-1/2 rounded bg-slate-100" />
          <div className="h-1.5 w-2/3 rounded bg-slate-100" />
        </div>
        <div className="mt-6 flex justify-end">
          <div className="w-40 text-center">
            <div>Hormat kami,</div>
            <div className="relative h-20">
              <AnimatePresence>
                {cap && (
                  <motion.div
                    key="cap"
                    initial={{ opacity: 0, scale: 1.3 }}
                    animate={{ opacity: 0.9, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 380, damping: 20 }}
                    className="absolute left-0 top-1 grid h-[72px] w-[72px] place-items-center rounded-full border-[3px] border-double border-brand-600 font-sans text-[9px] font-bold text-brand-700"
                  >
                    Cap Anda
                  </motion.div>
                )}
              </AnimatePresence>
              <AnimatePresence>
                {ttd && (
                  <motion.svg key="ttd" viewBox="0 0 120 40" className="absolute left-8 top-5 h-12 w-28 text-slate-900" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <motion.path
                      d="M4 28 C 18 6, 26 34, 38 18 S 58 4, 64 22 S 86 30, 94 12 S 110 20, 116 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, ease: "easeInOut" }}
                    />
                  </motion.svg>
                )}
              </AnimatePresence>
            </div>
            <div className="font-bold underline">Nama Penandatangan</div>
            <div className="text-[10px]">Jabatan</div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-2" role="group" aria-label="Tampilkan di dokumen">
        <Toggle on={cap} onClick={() => setCap((v) => !v)} label="Cap" />
        <Toggle on={ttd} onClick={() => setTtd((v) => !v)} label="Tanda tangan" />
      </div>
    </div>
  );
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onClick}
      className="inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-surface/80 px-4 text-sm font-semibold text-slate-800 ring-1 ring-line transition-colors hover:bg-surface"
    >
      <span className={`relative h-5 w-9 rounded-full transition-colors ${on ? "bg-brand-600" : "bg-slate-300"}`} aria-hidden="true">
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-surface shadow transition-[left] duration-200 ${on ? "left-[18px]" : "left-0.5"}`} />
      </span>
      {label}
    </button>
  );
}
