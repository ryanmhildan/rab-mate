import Link from "next/link";
import { Reveal } from "@/components/motion";
import { Logo } from "../../(site)/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen gap-3 p-3 lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 p-12 text-white lg:flex">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-400/30 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-28 -left-10 h-72 w-72 rounded-full bg-surface/10 blur-3xl" aria-hidden="true" />
        <Link href="/" className="relative flex items-center gap-2.5 text-lg font-bold tracking-tight">
          <Logo size={32} />
          RAB Mate
        </Link>
        <Reveal className="relative">
          <p className="max-w-sm text-3xl font-bold leading-tight tracking-tight">RAB, invoice termin, dan BAST dari satu sumber angka.</p>
          <p className="mt-5 max-w-sm leading-relaxed text-blue-100">Kop surat, cap, dan tanda tangan perusahaan Anda ikut tercetak di setiap dokumen.</p>
          <div className="glass mt-8 max-w-sm rounded-2xl p-4 text-ink">
            <p className="text-xs font-semibold text-slate-600">Total RAB · Renovasi ruko</p>
            <p className="mt-0.5 text-2xl font-extrabold tabular">Rp 50.838.000</p>
            <p className="mt-1 text-xs italic text-slate-600">Lima Puluh Juta Delapan Ratus Tiga Puluh Delapan Ribu Rupiah</p>
          </div>
        </Reveal>
        <Link href="/" className="relative text-sm text-blue-100 hover:text-white">
          Kembali ke beranda
        </Link>
      </aside>

      <main className="relative flex items-center justify-center px-5 py-12">
        <ThemeToggle className="absolute right-2 top-2" />
        <div className="glass w-full max-w-sm rounded-[24px] p-7">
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
