"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui";

const groups = [
  {
    label: "Pekerjaan",
    links: [
      { href: "/app", label: "Ringkasan", exact: true },
      { href: "/app/projects", label: "Proyek & RAB" },
      { href: "/app/invoices", label: "Invoice" },
    ],
  },
  {
    label: "Data",
    links: [
      { href: "/app/clients", label: "Klien" },
      { href: "/app/settings", label: "Kop & cap perusahaan" },
    ],
  },
];

/** Penanda aktif = blok terang + teks tebal (bukan warna saja), bergeser antar item untuk orientasi. */
export function NavLinks({ id, onNavigate }: { id: string; onNavigate?: () => void }) {
  const path = usePathname();
  const isActive = (href: string, exact?: boolean) =>
    exact ? path === href : path.startsWith(href) || (href === "/app/projects" && path.startsWith("/app/bast"));

  return (
    <nav aria-label="Menu aplikasi" className="flex flex-col gap-6 px-3">
      {groups.map((g) => (
        <div key={g.label}>
          <p className="mb-1.5 px-3 text-xs font-semibold text-slate-500">{g.label}</p>
          <ul className="flex flex-col gap-0.5">
            {g.links.map((l) => {
              const active = isActive(l.href, l.exact);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex min-h-11 items-center rounded-ctl px-3 text-sm transition-colors",
                      active ? "font-semibold text-white" : "font-medium text-slate-700 hover:bg-surface/80 hover:text-ink",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId={`nav-active-${id}`}
                        className="absolute inset-0 rounded-ctl bg-gradient-to-r from-brand-600 to-brand-500 shadow-[0_8px_18px_-8px_rgb(37_99_235/0.7)]"
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                    {active && <span className="relative ml-auto h-1.5 w-1.5 rounded-full bg-surface" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
