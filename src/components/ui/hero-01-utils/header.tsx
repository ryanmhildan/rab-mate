"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/app/(site)/logo";
import { ThemeToggle, useIsDark } from "@/components/theme-toggle";
import { LiquidNavbar, type NimbusFx } from "@/components/ui/liquid-navbar";

export type NavigationSection = {
  title: string;
  href: string;
  isActive?: boolean;
  icon?: ReactNode;
  fx?: NimbusFx;
};

/** Bagian yang sedang dibaca: anchor terakhir yang puncaknya sudah melewati 35% tinggi layar. */
function useActiveSection(hrefs: string[], fallback: number) {
  const [active, setActive] = useState(fallback);
  useEffect(() => {
    const ids = hrefs.map((h) => (h.startsWith("#") ? h.slice(1) : ""));
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let idx = 0;
      ids.forEach((id, i) => {
        const el = id ? document.getElementById(id) : null;
        if (el && i > 0 && el.getBoundingClientRect().top <= line) idx = i;
      });
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [hrefs]);
  return [active, setActive] as const;
}

/** Header landing: logo, Liquid Navbar (Nimbus UI) di tengah, toggle tema dan CTA di kanan; di ponsel (di bawah 768px) navbar jadi bilah bawah. */
export default function Header({ navigationData }: { navigationData: NavigationSection[] }) {
  const dark = useIsDark();
  const [hrefs] = useState(() => navigationData.map((n) => n.href));
  const initial = Math.max(0, navigationData.findIndex((n) => n.isActive));
  const [active, setActive] = useActiveSection(hrefs, initial);

  const items = navigationData.map((n) => ({ label: n.title, href: n.href, icon: n.icon, fx: n.fx }));
  const tone = dark ? "dark" : "light";

  return (
    <>
      {/* tanpa latar: hanya navbar kaca yang terlihat; area kosong header tidak menahan klik */}
      <header className="pointer-events-none sticky top-0 z-50 -mb-20">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 [&>*]:pointer-events-auto">
          <Link href="/" className="flex items-center gap-2.5" aria-label="RAB Mate, beranda">
            <Logo size={32} />
            <span className="whitespace-nowrap text-lg font-bold tracking-tight text-slate-900">RAB Mate</span>
          </Link>

          {/* laptop besar: label lengkap; tablet sampai laptop kecil: ikon saja agar tidak patah baris */}
          <div className="hidden xl:block">
            <LiquidNavbar className="rm-liquid" items={items} active={active} onChange={(i) => setActive(i)} tone={tone} ariaLabel="Utama" />
          </div>
          <div className="hidden md:block xl:hidden">
            <LiquidNavbar className="rm-liquid" items={items} active={active} onChange={(i) => setActive(i)} tone={tone} compact ariaLabel="Utama" />
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/login"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-surface/70 hover:text-slate-900 sm:inline-flex"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-slate-900 px-5 text-sm font-semibold text-slate-50 transition-transform hover:-translate-y-px active:translate-y-0"
            >
              Coba gratis
            </Link>
          </div>
        </div>
      </header>

      {/* ponsel saja: navbar air sebagai bilah bawah, ikon saja */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="pointer-events-auto">
          <LiquidNavbar
            className="rm-liquid"
            items={items}
            active={active}
            onChange={(i) => setActive(i)}
            tone={tone}
            compact
            ariaLabel="Navigasi bagian"
          />
        </div>
      </div>
    </>
  );
}
