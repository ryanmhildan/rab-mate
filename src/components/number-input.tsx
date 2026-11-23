"use client";

import { useState } from "react";
import { cn } from "./ui";

const fmt = (n: number, max: number) => new Intl.NumberFormat("id-ID", { maximumFractionDigits: max }).format(n);

/** Parse "1.250.000,5" (format Indonesia) maupun "1250000.5" */
export function parseIdNumber(raw: string) {
  const s = raw.trim();
  if (!s) return 0;
  const normalized = s.includes(",") ? s.replace(/\./g, "").replace(",", ".") : /^\d{1,3}(\.\d{3})+$/.test(s) ? s.replace(/\./g, "") : s;
  const n = Number(normalized.replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

/** Input angka berformat ribuan Indonesia; tampil terformat saat tidak fokus. */
export function NumberInput({
  value,
  onChange,
  decimals = 0,
  className,
  ...rest
}: {
  value: number;
  onChange: (n: number) => void;
  decimals?: number;
  className?: string;
  "aria-label"?: string;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <input
      {...rest}
      inputMode="decimal"
      value={draft ?? (value ? fmt(value, decimals) : "")}
      onFocus={() => setDraft(value ? String(value).replace(".", ",") : "")}
      onChange={(e) => {
        setDraft(e.target.value);
        onChange(parseIdNumber(e.target.value));
      }}
      onBlur={() => setDraft(null)}
      className={cn(
        "w-full min-h-9 rounded-[5px] border border-transparent bg-transparent px-2 py-1.5 text-right text-sm text-ink tabular-nums transition-colors hover:border-line focus:border-brand-600 focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-600/20",
        className,
      )}
    />
  );
}
