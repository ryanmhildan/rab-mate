import Link from "next/link";
import { Reveal } from "@/components/motion";
import { Logo } from "../../(site)/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen gap-3 p-3 lg:grid-cols-[1fr_1.1fr]">
      {/* panel kiri: pastel biru ke krem dan headline ber-aksen serif, sama dengan hero landing */}
      <aside className="relative isolate hidden flex-col justify-between overflow-hidden rounded-[28px] border border-line p-12 lg:flex">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,#e8f0ff_0%,#f6f8fc_45%,#fdf6ea_100%)] dark:bg-[linear-gradient(115deg,#0d1b36_0%,#0b1120_50%,#1a1508_100%)]" aria-hidden="true" />
        <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink">
          <Logo size={32} />
          RAB Mate
        </Link>
        <Reveal>
          <p className="max-w-md text-4xl font-semibold leading-[1.1] tracking-tight text-ink">
            RAB, invoice, dan BAST <span className="font-serif font-normal italic text-slate-700">dari satu sumber angka.</span>
          </p>
          <p className="mt-5 max-w-sm leading-relaxed text-slate-600">Kop surat, cap, dan tanda tangan perusahaan Anda ikut tercetak di setiap dokumen.</p>
          <div className="mt-8 max-w-sm rounded-2xl border border-line bg-surface p-4">
            <p className="text-xs font-semibold text-slate-600">Contoh total RAB · renovasi ruko</p>
            <p className="mt-0.5 text-2xl font-bold tabular text-ink">Rp 50.838.000</p>
            <p className="mt-1 font-serif text-sm italic text-slate-600">Lima Puluh Juta Delapan Ratus Tiga Puluh Delapan Ribu Rupiah</p>
          </div>
        </Reveal>
        <Link href="/" className="w-fit text-sm font-semibold text-slate-600 hover:text-ink">
          ← Kembali ke beranda
        </Link>
      </aside>

      <main className="relative flex items-center justify-center px-5 py-12">
        <ThemeToggle className="absolute right-2 top-2" />
        <div className="w-full max-w-sm rounded-[24px] border border-line bg-surface p-7">
          <Link href="/" className="mb-8 flex items-center gap-2 text-xl font-bold tracking-tight text-ink lg:hidden">
            <Logo size={30} />
            RAB Mate
          </Link>
          <Reveal>{children}</Reveal>
        </div>
      </main>
    </div>
  );
}
