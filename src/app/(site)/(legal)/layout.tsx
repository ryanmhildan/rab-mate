import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Logo } from "../logo";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate min-h-screen">
      {/* sapuan pastel tipis, sama dengan hero landing */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px]" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,#e8f0ff_0%,#f6f8fc_45%,#fdf6ea_100%)] dark:bg-[linear-gradient(115deg,#0d1b36_0%,#0b1120_50%,#1a1508_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-paper" />
      </div>

      <header className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink" aria-label="RAB Mate, beranda">
          <Logo size={32} />
          RAB Mate
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/register"
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-slate-900 px-5 text-sm font-semibold text-slate-50 transition-transform hover:-translate-y-px"
          >
            Coba gratis
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8 sm:pt-14">{children}</main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-slate-600 sm:px-8">
          <span>© {new Date().getFullYear()} RAB Mate</span>
          <nav aria-label="Dokumen hukum" className="flex flex-wrap gap-5">
            <Link href="/" className="hover:text-ink">Beranda</Link>
            <Link href="/privasi" className="hover:text-ink">Kebijakan Privasi</Link>
            <Link href="/syarat" className="hover:text-ink">Syarat Layanan</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
