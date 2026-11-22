"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui";

const links = [
  { href: "/app", label: "Dashboard", exact: true },
  { href: "/app/projects", label: "Proyek" },
  { href: "/app/invoices", label: "Invoice" },
  { href: "/app/clients", label: "Klien" },
  { href: "/app/settings", label: "Kop & Cap Perusahaan" },
];

export function NavLinks({ horizontal }: { horizontal?: boolean }) {
  const path = usePathname();
  return (
    <nav className={cn(horizontal ? "flex gap-1 overflow-x-auto px-2 py-2" : "flex flex-col gap-0.5 px-3")}>
      {links.map((l) => {
        const active = l.exact ? path === l.href : path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              "whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium",
              active ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-100",
            )}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
