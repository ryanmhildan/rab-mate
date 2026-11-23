import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

type Variant = "primary" | "secondary" | "ghost" | "danger" | "ink" | "cta";
// Sama dengan landing: aksi utama = pill slate-900 (terbalik otomatis di mode gelap).
// Tanpa bayangan berwarna; pill hanya untuk tombol, input dan kartu punya radius sendiri (R-11).
const variants: Record<Variant, string> = {
  primary: "bg-slate-900 text-slate-50 hover:bg-slate-800 active:bg-slate-700",
  cta: "bg-cta text-cta-ink hover:bg-cta-hover active:brightness-95",
  ink: "bg-slate-900 text-slate-50 hover:bg-slate-800 active:bg-slate-700",
  secondary: "bg-surface text-ink border border-line hover:border-slate-300 hover:bg-paper active:bg-paper-deep",
  ghost: "text-slate-700 hover:bg-slate-100 hover:text-ink active:bg-slate-200",
  danger: "bg-surface text-red-700 border border-red-200 hover:bg-red-50 hover:border-red-300 active:bg-red-100",
};
const btnBase =
  "inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] disabled:opacity-45 disabled:active:scale-100";

export function Button({ variant = "primary", className, ...p }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={cn(btnBase, variants[variant], className)} {...p} />;
}

export function LinkButton({ variant = "primary", className, ...p }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={cn(btnBase, variants[variant], className)} {...p} />;
}

const field =
  "block w-full min-h-11 rounded-ctl border border-line bg-surface px-3.5 py-2 text-sm text-ink placeholder:text-slate-500 transition-colors hover:border-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 disabled:bg-paper";

export function Input({ className, ...p }: ComponentProps<"input">) {
  return <input className={cn(field, className)} {...p} />;
}
export function Textarea({ className, ...p }: ComponentProps<"textarea">) {
  return <textarea className={cn(field, "min-h-20 leading-relaxed", className)} {...p} />;
}
export function Select({ className, ...p }: ComponentProps<"select">) {
  return <select className={cn(field, "pr-8", className)} {...p} />;
}

export function Field({ label, hint, children, className }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[13px] font-semibold text-slate-800">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-xs leading-snug text-slate-600">{hint}</span>}
    </label>
  );
}

export function Card({ className, ...p }: ComponentProps<"div">) {
  // kartu padat dengan garis tipis; kaca hanya untuk shell navigasi (R-10)
  return <div className={cn("rounded-card border border-line bg-surface", className)} {...p} />;
}

export function SectionTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h2 className="text-[15px] font-bold tracking-tight text-ink">{children}</h2>
      {aside}
    </div>
  );
}

/** Judul halaman. `accent`: satu frasa serif miring setelah judul, motif yang sama dengan headline landing. */
export function PageHeader({ title, accent, subtitle, actions }: { title: string; accent?: string; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {subtitle && <div className="mb-2 text-sm text-slate-600">{subtitle}</div>}
        <h1 className="text-[30px] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[38px]">
          {title}
          {accent && <span className="font-serif font-normal italic tracking-normal text-slate-700"> {accent}</span>}
        </h1>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

// Badge = status nyata dokumen/proyek. Warna fungsional, sudut kecil (bukan pil).
const badgeColors: Record<string, string> = {
  DRAFT: "bg-paper-deep text-slate-700",
  BERJALAN: "bg-sky-50 text-sky-800",
  SELESAI: "bg-emerald-50 text-emerald-800",
  BATAL: "bg-red-50 text-red-800",
  TERKIRIM: "bg-amber-50 text-amber-800",
  LUNAS: "bg-emerald-50 text-emerald-800",
};

export function Badge({ value }: { value: string }) {
  return (
    <span className={cn("inline-flex rounded-[4px] px-1.5 py-0.5 text-[11px] font-bold", badgeColors[value] ?? badgeColors.DRAFT)}>
      {value.charAt(0) + value.slice(1).toLowerCase()}
    </span>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-card border border-dashed border-slate-300 bg-surface/60 px-6 py-12 text-center">
      <p className="font-bold text-ink">{title}</p>
      {children && <div className="mx-auto mt-2 max-w-md text-sm text-slate-600">{children}</div>}
    </div>
  );
}
