"use client";

import { motion } from "motion/react";
import { Instrument_Serif } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { easeOut } from "@/components/motion";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-hero-serif" });

/** Pengganti avatar: dokumen yang dihasilkan dari satu RAB (bukan foto pelanggan, karena belum ada pelanggan nyata). */
export type AvatarList = { label: string; icon: ReactNode; tone: string };

type HeroProps = {
  avatarList: AvatarList[];
  title?: string;
  highlight?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  proofTitle?: string;
  proofText?: string;
};

const blur = {
  hidden: { opacity: 0, y: 14, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

/** Hero ala hero-01 (shadcnspace, MIT): headline beranimasi dengan baris serif miring, tombol pill, baris bukti. */
export default function HeroSection({
  avatarList,
  title = "Buat RAB, invoice, dan BAST",
  highlight = "tanpa ribet hitung ulang",
  description = "RAB Mate membantu kontraktor dan jasa interior menyusun anggaran, menagih per termin, dan menyerahkan pekerjaan dengan kop serta cap perusahaan sendiri.",
  ctaLabel = "Coba gratis",
  ctaHref = "/register",
  proofTitle = "3 dokumen dari 1 RAB",
  proofText = "PPN 11% dan terbilang dihitung otomatis",
}: HeroProps) {
  const words = title.split(" ");

  return (
    <section className={`${serif.variable} relative isolate overflow-hidden`} aria-labelledby="hero-title">
      {/* latar gradasi pastel biru ke krem, seperti hero-01 */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,#e8f0ff_0%,#f6f8fc_45%,#fdf6ea_100%)] dark:bg-[linear-gradient(115deg,#0d1b36_0%,#0b1120_50%,#1a1508_100%)]" />
        <div className="absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-blue-300/30 blur-[110px] dark:bg-blue-500/20" />
        <div className="absolute -right-32 top-24 h-[420px] w-[420px] rounded-full bg-amber-200/40 blur-[110px] dark:bg-amber-500/10" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-paper" />
      </div>

      <div className="mx-auto flex max-w-5xl flex-col items-center px-5 pb-20 pt-32 text-center sm:px-8 sm:pb-24 sm:pt-40">
        <h1 id="hero-title" className="text-[40px] font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
          <motion.span className="block" initial="hidden" animate="show" transition={{ staggerChildren: 0.07 }}>
            {words.map((w, i) => (
              <motion.span key={i} variants={blur} transition={{ duration: 0.6, ease: easeOut }} className="inline-block">
                {w}
                {i < words.length - 1 && " "}
              </motion.span>
            ))}
          </motion.span>
          <motion.span
            className="mt-1 block font-[family-name:var(--font-hero-serif)] font-normal italic tracking-normal text-slate-700"
            variants={blur}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.7, ease: easeOut, delay: 0.1 + words.length * 0.07 }}
          >
            {highlight}
          </motion.span>
        </h1>

        <motion.p
          className="mt-7 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut, delay: 0.55 }}
        >
          {description}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: easeOut, delay: 0.7 }} className="mt-9">
          <Link
            href={ctaHref}
            className="group inline-flex min-h-14 items-center gap-4 rounded-full bg-slate-900 py-2 pl-7 pr-2 text-base font-semibold text-slate-50 shadow-[0_14px_30px_-12px_rgb(15_23_42/0.55)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            {ctaLabel}
            <span className="grid h-10 w-10 place-items-center rounded-full bg-surface text-slate-900 transition-transform duration-300 group-hover:rotate-45">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
              </svg>
            </span>
          </Link>
        </motion.div>

        <motion.div
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut, delay: 0.85 }}
        >
          <ul className="flex -space-x-3" aria-label="Dokumen yang dihasilkan">
            {avatarList.map((a) => (
              <li
                key={a.label}
                title={a.label}
                className={`grid h-12 w-12 place-items-center rounded-full text-white ring-4 ring-white ${a.tone}`}
              >
                <span className="sr-only">{a.label}</span>
                {a.icon}
              </li>
            ))}
          </ul>
          <div className="text-center sm:text-left">
            <p className="font-semibold text-slate-900">{proofTitle}</p>
            <p className="text-sm text-slate-600">{proofText}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
