"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { AnimatedRupiah, easeOut } from "@/components/motion";
import { NumberInput } from "@/components/number-input";
import { lineTotal, summarize } from "@/lib/calc";
import { money } from "@/lib/format";

// Contoh RAB (diberi label "Contoh"). Dihitung dengan fungsi yang sama dengan aplikasi.
const START = [
  { id: "a", g: "A", desc: "Bongkar keramik lama", unit: "m2", volume: 64, price: 45000 },
  { id: "b", g: "B", desc: "Pasang granit 60x60", unit: "m2", volume: 64, price: 385000 },
  { id: "c", g: "C", desc: "Plafon gypsum 9 mm", unit: "m2", volume: 58, price: 165000 },
  { id: "d", g: "C", desc: "Cat dinding 2 lapis", unit: "m2", volume: 140, price: 32000 },
];

export function HeroDemo() {
  const [rows, setRows] = useState(START);
  const t = summarize(rows.map((r) => ({ volume: r.volume, unitPrice: r.price })), 0, 11);
  const termin = Math.round(t.afterDiscount * 0.3);
  const terminTotal = termin + Math.round(termin * 0.11);

  return (
    <div className="relative mx-auto w-full max-w-[540px] lg:mr-0">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: easeOut, delay: 0.15 }}
        className="glass-strong relative z-10 rounded-[22px] p-2"
      >
        <div className="rounded-[16px] bg-surface/90 ring-1 ring-line">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
            <div>
              <p className="text-xs font-semibold text-brand-700">Contoh RAB · bisa diubah</p>
              <p className="font-bold text-ink">Renovasi ruko Dago</p>
            </div>
            <span className="rounded-full bg-brand-50 px-2.5 py-1 font-mono text-xs font-medium text-brand-700">001/RAB/XI/2026</span>
          </div>

          <table className="w-full text-[13px]">
            <caption className="sr-only">Item pekerjaan contoh; ubah volume untuk menghitung ulang total</caption>
            <thead>
              <tr className="text-left text-xs text-slate-600">
                <th className="py-2 pl-5 font-medium">Uraian</th>
                <th className="py-2 text-right font-medium">Volume</th>
                <th className="py-2 pl-2 pr-5 text-right font-medium">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <motion.tr
                  key={r.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: easeOut, delay: 0.45 + i * 0.08 }}
                  className="border-t border-line/70"
                >
                  <td className="py-1.5 pl-5 pr-2">
                    <span className="mr-2 inline-grid h-5 w-5 place-items-center rounded-md bg-brand-50 text-[11px] font-bold text-brand-700">{r.g}</span>
                    <span className="text-slate-800">{r.desc}</span>
                  </td>
                  <td className="py-1">
                    <div className="flex items-center justify-end gap-1">
                      <div className="w-[68px] rounded-lg border border-line bg-surface">
                        <NumberInput
                          aria-label={`Volume ${r.desc}`}
                          value={r.volume}
                          decimals={2}
                          onChange={(v) => setRows((all) => all.map((x) => (x.id === r.id ? { ...x, volume: v } : x)))}
                        />
                      </div>
                      <span className="w-6 text-[11px] text-slate-600">{r.unit}</span>
                    </div>
                  </td>
                  <td className="py-1.5 pl-2 pr-5 text-right font-semibold tabular text-ink">{money(lineTotal({ volume: r.volume, unitPrice: r.price }))}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          <div className="m-2 rounded-xl bg-gradient-to-br from-brand-600 to-brand-700 px-4 py-3.5 text-white">
            <div className="flex justify-between text-xs text-blue-100">
              <span>Jumlah {money(t.subtotal)}</span>
              <span>PPN 11% {money(t.tax)}</span>
            </div>
            <div className="mt-1 flex items-end justify-between gap-3">
              <span className="text-sm font-semibold">Total RAB</span>
              <AnimatedRupiah value={t.total} className="text-2xl font-extrabold tracking-tight tabular" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* kartu kaca kecil: hasil turunan dari RAB yang sama */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeOut, delay: 0.9 }}
        className="glass-strong absolute -bottom-20 -left-4 z-20 hidden w-60 rounded-2xl p-4 sm:block lg:-left-14"
        aria-hidden="true"
      >
        <p className="text-xs font-semibold text-slate-600">Invoice termin 1 · 30%</p>
        <AnimatedRupiah value={terminTotal} className="mt-0.5 block text-lg font-bold tabular text-ink" />
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-100">
          <motion.div className="h-full rounded-full bg-cta" initial={{ width: 0 }} animate={{ width: "30%" }} transition={{ duration: 0.9, delay: 1.2, ease: easeOut }} />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1.05 }}
        className="glass-strong absolute -right-3 -top-14 z-20 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:flex lg:-right-8"
        aria-hidden="true"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-double border-brand-600 text-[10px] font-bold leading-none text-brand-700">CAP</span>
        <span className="text-xs font-semibold leading-tight text-slate-700">
          Kop & cap
          <br />
          perusahaan Anda
        </span>
      </motion.div>
    </div>
  );
}
