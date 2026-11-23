"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Logo } from "@/app/(site)/logo";
import { ThemeToggle, useIsDark } from "@/components/theme-toggle";
import { LiquidNavbar, type LiquidNavItem } from "@/components/ui/liquid-navbar";

const ico = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const NAV: (LiquidNavItem & { href: string; exact?: boolean; also?: string })[] = [
  { label: "Ringkasan", href: "/app", exact: true, fx: "glow", icon: ico(<><path d="M3.5 11.2 12 4l8.5 7.2" /><path d="M6 9.6V20h12V9.6" /><path className="nv-door" d="M10 20v-5h4v5Z" /></>) },
  { label: "Proyek", href: "/app/projects", also: "/app/bast", fx: "pop", icon: ico(<path d="M4 5h16v14H4zM4 10h16M10 10v9" />) },
  { label: "Invoice", href: "/app/invoices", fx: "drop", icon: ico(<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />) },
  { label: "Klien", href: "/app/clients", fx: "wave", icon: ico(<><circle cx="9" cy="9" r="3.2" /><path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M16 6.5a3 3 0 0 1 0 5.8M17.5 14.8c1.6.6 2.6 2 3 4.2" /></>) },
  { label: "Kop & cap", href: "/app/settings", fx: "spin", icon: ico(<path d="M9 4h6v6l3 3H6l3-3zM5 17h14M7 20h10" />) },
];

function activeIndex(path: string) {
  const i = NAV.findIndex((n) => (n.exact ? path === n.href : path.startsWith(n.href) || (n.also ? path.startsWith(n.also) : false)));
  return i < 0 ? 0 : i;
}

/** Tautan navbar tetap <a href> asli; klik kiri biasa dialihkan ke router agar tidak memuat ulang halaman. */
function useClientNav() {
  const router = useRouter();
  return (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = a.getAttribute("href");
    if (!href?.startsWith("/")) return;
    e.preventDefault();
    router.push(href);
  };
}

export function AppHeader({ companyName, email, logoutSlot }: { companyName: string; email: string; logoutSlot: ReactNode }) {
  const path = usePathname();
  const dark = useIsDark();
  const onNav = useClientNav();
  const active = activeIndex(path);
  const tone = dark ? "dark" : "light";

  return (
    <>
      <header className="no-print pointer-events-none sticky top-0 z-40">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8 [&>*]:pointer-events-auto">
          <Link href="/app" className="flex items-center gap-2.5" aria-label="RAB Mate, ringkasan">
            <Logo size={32} />
            <span className="hidden whitespace-nowrap text-lg font-bold tracking-tight text-slate-900 sm:inline">RAB Mate</span>
          </Link>

          <div className="hidden md:block" onClickCapture={onNav}>
            <div className="hidden xl:block">
              <LiquidNavbar className="rm-liquid" items={NAV} active={active} tone={tone} ariaLabel="Menu aplikasi" />
            </div>
            <div className="xl:hidden">
              <LiquidNavbar className="rm-liquid" items={NAV} active={active} tone={tone} compact ariaLabel="Menu aplikasi" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/app/projects/new"
              className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-slate-900 px-5 text-sm font-semibold text-slate-50 transition-transform hover:-translate-y-px active:translate-y-0 sm:inline-flex"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M8 3v10M3 8h10" />
              </svg>
              Proyek baru
            </Link>
            <AccountMenu companyName={companyName} email={email} logoutSlot={logoutSlot} />
          </div>
        </div>
      </header>

      {/* ponsel: navbar air sebagai bilah bawah, sama dengan landing */}
      <div className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="pointer-events-auto" onClickCapture={onNav}>
          <LiquidNavbar className="rm-liquid" items={NAV} active={active} tone={tone} compact ariaLabel="Menu aplikasi" />
        </div>
      </div>
    </>
  );
}

/** Menu akun: inisial perusahaan sebagai pemicu; Escape dan klik di luar menutup, fokus kembali ke pemicu. */
function AccountMenu({ companyName, email, logoutSlot }: { companyName: string; email: string; logoutSlot: ReactNode }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const initial = companyName.replace(/^(PT|CV|UD)\.?\s+/i, "").charAt(0).toUpperCase() || "R";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        ref={btn}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="account-menu"
        aria-label={`Akun ${companyName}`}
        className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white ring-2 ring-surface transition-transform hover:-translate-y-px"
      >
        {initial}
      </button>
      {open && (
        <div id="account-menu" className="glass-strong absolute right-0 top-[calc(100%+8px)] w-64 rounded-2xl p-2">
          <div className="px-3 py-2">
            <p className="truncate text-sm font-semibold text-ink">{companyName}</p>
            <p className="truncate text-xs text-slate-600">{email}</p>
          </div>
          <div className="my-1 h-px bg-line" />
          <Link href="/app/settings" onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-ink">
            Kop & cap perusahaan
          </Link>
          <Link href="/app/projects/new" onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-ink sm:hidden">
            Proyek baru
          </Link>
          {logoutSlot}
        </div>
      )}
    </div>
  );
}
