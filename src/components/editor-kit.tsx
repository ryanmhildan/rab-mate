"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, type ComponentProps, type ReactNode } from "react";
import { IconCheck, IconPrint } from "./icons";
import { AnimatedRupiah } from "./motion";
import { Button, cn } from "./ui";

export const cellInput =
  "w-full min-h-9 rounded-[5px] border border-transparent bg-transparent px-2 py-1.5 text-sm text-ink transition-colors hover:border-line focus:border-brand-600 focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-600/20 placeholder:text-slate-600";

/** Tombol ikon kecil; label wajib untuk pembaca layar. */
export function IconButton({ label, tone = "neutral", className, children, ...p }: ComponentProps<"button"> & { label: string; tone?: "neutral" | "danger" }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "grid h-8 w-8 place-items-center rounded-[5px] text-slate-600 transition-colors active:scale-95 disabled:opacity-30",
        tone === "danger" ? "hover:bg-red-50 hover:text-red-700" : "hover:bg-paper-deep hover:text-ink",
        className,
      )}
      {...p}
    >
      {children}
    </button>
  );
}

/** Animasi baris tabel: masuk dari atas, keluar memudar, bergeser saat diurutkan ulang. */
export const rowMotion = {
  layout: "position" as const,
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, transition: { duration: 0.15 } },
  transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const },
};

export type SaveMsg = { ok?: boolean; error?: string } | null;

/** Bilah simpan melayang (satu-satunya elemen dengan bayangan di editor: ia mengambang di atas konten). */
export function SaveBar({
  total,
  totalLabel = "Total",
  printHref,
  dirty,
  msg,
  pending,
  onSave,
  saveLabel,
  extra,
}: {
  total?: number;
  totalLabel?: string;
  printHref: string;
  dirty: boolean;
  msg: SaveMsg;
  pending: boolean;
  onSave: () => void;
  saveLabel: string;
  extra?: ReactNode;
}) {
  return (
    <div className="no-print fixed inset-x-0 bottom-24 z-20 md:bottom-0">
      <div className="mx-auto max-w-7xl px-3 pb-3 sm:px-8">
        <div className="flex items-center gap-3 rounded-2xl bg-[#0f172a] px-4 py-3 text-white dark:bg-[#17233d] shadow-[0_16px_36px_-18px_rgb(15_23_42/0.55)] ring-1 ring-white/10 sm:px-5">
          {total !== undefined && (
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-white/60">{totalLabel}</p>
              <AnimatedRupiah value={total} className="block text-lg font-semibold tabular sm:text-xl" />
              {/* ponsel: status singkat di bawah total, agar bilah tetap satu baris */}
              <p className="truncate text-[11px] font-semibold sm:hidden" aria-live="polite">
                {msg?.error ? <span className="text-red-300">Gagal disimpan</span> : msg?.ok ? <span className="text-emerald-300">Tersimpan</span> : dirty ? <span className="text-amber-200">Belum disimpan</span> : null}
              </p>
            </div>
          )}
          <div className="hidden min-w-0 flex-1 text-sm sm:block" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {msg?.error ? (
                <motion.span key="err" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-semibold text-red-300">
                  {msg.error}
                </motion.span>
              ) : msg?.ok ? (
                <motion.span key="ok" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                  <IconCheck /> Tersimpan
                </motion.span>
              ) : dirty ? (
                <motion.span key="dirty" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-amber-200">
                  Ada perubahan belum disimpan
                </motion.span>
              ) : null}
            </AnimatePresence>
          </div>
          {extra}
          <Link
            href={printHref}
            target="_blank"
            aria-label="Cetak"
            className="ml-auto inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-white/25 px-3 text-sm font-semibold hover:border-white/60 hover:bg-white/5 sm:ml-0 sm:px-4"
            onClick={(e) => {
              if (dirty && !confirm("Ada perubahan yang belum disimpan. Tetap buka pratinjau cetak?")) e.preventDefault();
            }}
          >
            <IconPrint /> <span className="hidden sm:inline">Cetak</span>
          </Link>
          <Button onClick={onSave} disabled={pending || (!dirty && !msg?.error)} className="shrink-0 !bg-brand-600 !text-white hover:!bg-brand-700">
            {pending ? "Menyimpan..." : saveLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** Peringatan sebelum menutup tab bila ada perubahan belum disimpan. */
export function useUnsavedGuard(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);
}
