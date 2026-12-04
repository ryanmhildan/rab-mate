import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { IconCheck } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { LinkButton } from "@/components/ui";
import { HeroDemo } from "./hero-demo";
import { KopPreview } from "./kop-preview";
import { Logo } from "./logo";
import BrandSlider, { type BrandList } from "@/components/ui/hero-01-utils/brand-slider";
import Header, { type NavigationSection } from "@/components/ui/hero-01-utils/header";
import HeroSection, { type AvatarList } from "@/components/ui/hero-01-utils/hero";

export const metadata: Metadata = {
  title: { absolute: "RAB Mate: aplikasi RAB, invoice, dan BAST untuk kontraktor" },
  description: "Susun RAB per kelompok pekerjaan, tagih per termin, dan cetak BAST di A4 dengan kop serta cap perusahaan Anda.",
};

/* ikon garis sederhana yang relevan per fitur (aria-hidden; judul kartu yang memberi makna) */
const icon = {
  table: <path d="M4 5h16v14H4zM4 10h16M10 10v9" />,
  receipt: <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />,
  check: <path d="M5 4h14v16H5zM8.5 12.5l2.5 2.5 4.5-5" />,
  stamp: <path d="M9 4h6v6l3 3H6l3-3zM5 17h14M7 20h10" />,
  hash: <path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16" />,
  lock: <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />,
};

function FeatureIcon({ d }: { d: ReactNode }) {
  return (
    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_8px_18px_-8px_rgb(37_99_235/0.7)]">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {d}
      </svg>
    </span>
  );
}

const features = [
  {
    icon: icon.receipt,
    title: "Invoice per termin",
    body: "Ketik 30 untuk DP 30%. Nilainya diambil dari RAB, PPN ditambahkan, rekening bank tercetak otomatis.",
  },
  {
    icon: icon.check,
    title: "BAST dari item RAB",
    body: "Rincian pekerjaan, pihak pertama dan kedua, serta hari dan tanggal serah terima terisi sendiri.",
  },
  {
    icon: icon.stamp,
    title: "Kop, cap, tanda tangan",
    body: "Unggah sekali. Cap dan tanda tangan bisa dimatikan per dokumen sebelum dicetak.",
  },
  {
    icon: icon.hash,
    title: "Nomor dokumen otomatis",
    body: "Format 001/RAB/KODE/XI/2026 untuk RAB, invoice, dan BAST. Tetap bisa Anda ubah.",
  },
  {
    icon: icon.lock,
    title: "Data per perusahaan",
    body: "Proyek, dokumen, dan gambar cap hanya bisa dibuka oleh akun perusahaan Anda.",
  },
];

const steps = [
  { n: "1", title: "Susun RAB", body: "Kelompok pekerjaan A, B, C dengan volume, satuan, dan harga satuan. Total dan terbilang dihitung otomatis." },
  { n: "2", title: "Tagih per termin", body: "Buat invoice DP, termin, dan pelunasan dari RAB yang sama. Pantau yang sudah ditagih dan lunas." },
  { n: "3", title: "Serahkan dengan BAST", body: "Cetak berita acara serah terima dari item RAB, lengkap dengan cap dan tanda tangan." },
];

const faqs = [
  ["Apakah PDF-nya memakai kop perusahaan saya?", "Ya. Kop dari logo dan data perusahaan, atau gambar kop utuh yang Anda unggah, tercetak di setiap RAB, invoice, dan BAST."],
  ["Bagaimana menyimpan dokumen sebagai PDF?", "Buka halaman cetak, lalu pilih Simpan sebagai PDF di dialog cetak browser. Kertas A4 dan marginnya sudah diatur."],
  ["Berapa PPN yang dipakai?", "11% secara bawaan. Anda bisa mengubahnya di pengaturan perusahaan atau per dokumen, termasuk 0%."],
  ["Kalau RAB berubah setelah invoice dibuat?", "Invoice lama tidak ikut berubah. Ubah barisnya, atau buat invoice baru dari RAB terbaru."],
  ["Apakah ada analisa harga satuan (AHSP)?", "Belum. Harga satuan diisi per item, dan volume boleh desimal, misalnya 85,5 m2."],
];

const svg = (d: ReactNode, size = 20) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const navigationData: NavigationSection[] = [
  { title: "Beranda", href: "#top", isActive: true, icon: svg(<><path d="M3.5 11.2 12 4l8.5 7.2" /><path d="M6 9.6V20h12V9.6" /><path className="nv-door" d="M10 20v-5h4v5Z" /></>, 18), fx: "glow" },
  { title: "Fitur", href: "#fitur", icon: svg(<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />, 18), fx: "pop" },
  { title: "Cara kerja", href: "#alur", icon: svg(<path d="M5 6h9a3 3 0 0 1 0 6H10a3 3 0 0 0 0 6h9M17 15l3 3-3 3" />, 18), fx: "spin" },
  { title: "Kop & cap", href: "#kop", icon: svg(icon.stamp, 18), fx: "drop" },
  { title: "FAQ", href: "#faq", icon: svg(<><circle cx="12" cy="12" r="8.5" /><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.3M12 16.6v.4" /></>, 18), fx: "wave" },
];

// pengganti avatar: tiga dokumen yang dihasilkan dari satu RAB
const avatarList: AvatarList[] = [
  { label: "RAB", icon: svg(icon.table), tone: "bg-gradient-to-br from-brand-500 to-brand-700" },
  { label: "Invoice", icon: svg(icon.receipt), tone: "bg-gradient-to-br from-orange-400 to-orange-600" },
  { label: "BAST", icon: svg(icon.check), tone: "bg-gradient-to-br from-emerald-500 to-emerald-700" },
];

// pengganti logo klien: fitur nyata
const brandList: BrandList[] = [
  { name: "PPN 11% otomatis", icon: svg(icon.receipt, 18) },
  { name: "Terbilang otomatis", icon: svg(icon.table, 18) },
  { name: "Kop surat sendiri", icon: svg(icon.stamp, 18) },
  { name: "Cap & tanda tangan", icon: svg(icon.check, 18) },
  { name: "Invoice per termin", icon: svg(icon.receipt, 18) },
  { name: "Cetak A4 siap PDF", icon: svg(icon.table, 18) },
  { name: "Nomor dokumen otomatis", icon: svg(icon.hash, 18) },
  { name: "Data per perusahaan", icon: svg(icon.lock, 18) },
];

export default function Home() {
  return (
    <div className="overflow-x-clip pb-24 md:pb-0">
      <Header navigationData={navigationData} />

      <main id="top" className="scroll-mt-24">
        <HeroSection avatarList={avatarList} />
        <BrandSlider brandList={brandList} />

        {/* Coba langsung: demo RAB yang bisa diubah */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:py-28">
          <Reveal>
            <p className="text-sm font-semibold text-brand-700">Coba langsung</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-[40px] sm:leading-tight">Ubah volume, totalnya dihitung ulang</h2>
            <p className="mt-4 text-lg text-slate-600">
              Ini contoh RAB dengan rumus yang sama dengan aplikasinya. Ketik volume baru, lalu lihat total, PPN, dan invoice termin 30% ikut berubah.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-700">
              {["PPN dan terbilang otomatis", "Cetak A4 siap PDF", "Kop dan cap sendiri"].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-white"><IconCheck width={12} height={12} /></span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="pb-16 pt-10 sm:pb-20">
            <HeroDemo />
          </div>
        </section>

        {/* Fitur */}
        <section id="fitur" className="scroll-mt-24 mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-700">Fitur</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-[40px] sm:leading-tight">Semua dokumen proyek, satu sumber angka</h2>
            <p className="mt-4 text-lg text-slate-600">Ubah volume di RAB, dan nilai kontrak, termin, serta BAST mengikuti.</p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {/* kartu utama: editor RAB, lebih besar karena paling sering dipakai */}
            <Reveal className="md:col-span-2 md:row-span-2">
              <article className="glass group h-full rounded-[22px] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                <FeatureIcon d={icon.table} />
                <h3 className="mt-5 text-xl font-bold text-ink">Editor RAB per kelompok pekerjaan</h3>
                <p className="mt-2 max-w-lg text-slate-600">Uraian, volume, satuan, dan harga satuan. Subtotal, diskon, PPN 11%, dan terbilang dihitung saat Anda mengetik.</p>
                <div className="mt-6 overflow-hidden rounded-2xl bg-surface ring-1 ring-line" aria-hidden="true">
                  {[
                    ["A", "Pekerjaan persiapan", "4.380.000"],
                    ["B", "Pekerjaan lantai", "27.370.000"],
                    ["C", "Plafon dan dinding", "14.050.000"],
                  ].map(([k, n, v]) => (
                    <div key={k} className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-sm last:border-0">
                      <span className="flex items-center gap-3">
                        <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-50 text-xs font-bold text-brand-700">{k}</span>
                        <span className="font-medium text-slate-800">{n}</span>
                      </span>
                      <span className="font-semibold tabular text-ink">{v}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between bg-brand-600 px-4 py-3 text-sm text-white">
                    <span className="font-semibold">Total + PPN 11%</span>
                    <span className="text-base font-bold tabular">Rp 50.838.000</span>
                  </div>
                </div>
              </article>
            </Reveal>
            {features.map((f, i) => (
              <Reveal key={f.title} delay={0.05 * (i + 1)}>
                <article className="glass h-full rounded-[22px] p-6 transition-transform duration-300 hover:-translate-y-1">
                  <FeatureIcon d={f.icon} />
                  <h3 className="mt-5 text-lg font-bold text-ink">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{f.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Cara kerja */}
        <section id="alur" className="scroll-mt-24 mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-700">Cara kerja</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-[40px] sm:leading-tight">Dari RAB sampai serah terima</h2>
          </Reveal>
          <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-[38px] hidden h-0.5 bg-gradient-to-r from-brand-200 via-brand-500 to-brand-200 md:block" aria-hidden="true" />
            {steps.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={0.1 * i}>
                  <div className="glass relative h-full rounded-[22px] p-6 pt-5">
                    <span className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl bg-surface text-lg font-extrabold text-brand-700 shadow-[0_6px_18px_-8px_rgb(37_99_235/0.6)] ring-1 ring-brand-100">
                      {s.n}
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* Kop & cap */}
        <section id="kop" className="scroll-mt-24 mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <Reveal>
            <p className="text-sm font-semibold text-brand-700">Kop & cap</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-[40px] sm:leading-tight">Dokumen yang terlihat resmi, dengan identitas Anda</h2>
            <p className="mt-4 text-lg text-slate-600">
              Unggah logo atau gambar kop utuh, cap, dan tanda tangan sekali di pengaturan. Setiap dokumen tercetak di A4 dengan identitas itu.
            </p>
            <ul className="mt-6 space-y-3 text-slate-700">
              {["PNG, JPG, atau WEBP, maksimal 2 MB per gambar", "Kop otomatis dari logo, atau gambar kop Anda sendiri", "Simpan sebagai PDF lewat dialog cetak browser"].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700"><IconCheck width={12} height={12} /></span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <KopPreview />
          </Reveal>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:py-28">
          <Reveal>
            <p className="text-sm font-semibold text-brand-700">FAQ</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-[40px] sm:leading-tight">Pertanyaan yang sering diajukan</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="glass divide-y divide-line/80 rounded-[22px] px-2">
              {faqs.map(([q, a]) => (
                <details key={q} className="group px-4 py-1 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-ink">
                    {q}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg>
                    </span>
                  </summary>
                  <p className="pb-4 pr-10 leading-relaxed text-slate-600">{a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 px-6 py-14 text-white sm:px-12 sm:py-16">
              <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-sky-400/30 blur-3xl" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-surface/10 blur-3xl" aria-hidden="true" />
              <div className="relative flex flex-wrap items-center justify-between gap-8">
                <div className="max-w-xl">
                  <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Mulai dari RAB proyek berikutnya</h2>
                  <p className="mt-3 text-lg text-blue-100">Daftar gratis dengan nama perusahaan Anda, lengkapi kop dan cap, lalu buat proyek pertama.</p>
                </div>
                <LinkButton href="/register" variant="cta" className="min-h-13 px-7 py-3.5 text-base">Coba gratis</LinkButton>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-white/60 bg-surface/50 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-slate-600 sm:px-8">
          <span className="flex items-center gap-2.5">
            <Logo size={24} />
            <span className="font-semibold text-ink">RAB Mate</span>
            <span>© {new Date().getFullYear()}</span>
          </span>
          <nav aria-label="Footer" className="flex flex-wrap gap-5">
            <a href="#fitur" className="hover:text-ink">Fitur</a>
            <a href="#alur" className="hover:text-ink">Cara kerja</a>
            <a href="#faq" className="hover:text-ink">FAQ</a>
            <Link href="/privasi" className="hover:text-ink">Privasi</Link>
            <Link href="/syarat" className="hover:text-ink">Syarat</Link>
            <Link href="/login" className="hover:text-ink">Masuk</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
