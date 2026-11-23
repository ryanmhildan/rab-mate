"use client";

import { motion } from "motion/react";
import { easeOut } from "@/components/motion";
import { rupiah } from "@/lib/format";

/** Proporsi nilai RAB yang sudah lunas dan sudah ditagih. Mengisi saat halaman dibuka agar posisi tagihan terbaca sekilas. */
export function BillingProgress({ total, billed, paid }: { total: number; billed: number; paid: number }) {
  const pct = (v: number) => (total > 0 ? Math.min(100, (v / total) * 100) : 0);
  const rest = Math.max(0, total - billed);

  return (
    <div>
      <div
        className="relative h-3 overflow-hidden rounded-[3px] bg-paper-deep"
        role="img"
        aria-label={`Sudah ditagih ${Math.round(pct(billed))} persen, sudah lunas ${Math.round(pct(paid))} persen dari nilai RAB`}
      >
        <motion.div
          className="absolute inset-y-0 left-0 bg-slate-400"
          initial={{ width: 0 }}
          animate={{ width: `${pct(billed)}%` }}
          transition={{ duration: 0.9, ease: easeOut, delay: 0.15 }}
        />
        <motion.div
          className="absolute inset-y-0 left-0 bg-brand-600"
          initial={{ width: 0 }}
          animate={{ width: `${pct(paid)}%` }}
          transition={{ duration: 0.9, ease: easeOut, delay: 0.35 }}
        />
      </div>
      <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-brand-600" aria-hidden="true" />
          <dt className="text-slate-600">Lunas</dt>
          <dd className="font-bold tabular">{rupiah(paid)}</dd>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-slate-400" aria-hidden="true" />
          <dt className="text-slate-600">Ditagih ({Math.round(pct(billed))}%)</dt>
          <dd className="font-bold tabular">{rupiah(billed)}</dd>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 border border-slate-400 bg-paper-deep" aria-hidden="true" />
          <dt className="text-slate-600">Belum ditagih</dt>
          <dd className="font-bold tabular">{rupiah(rest)}</dd>
        </div>
      </dl>
    </div>
  );
}
