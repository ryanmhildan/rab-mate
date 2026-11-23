"use client";

import { AnimatePresence, motion } from "motion/react";
import { useActionState, useState } from "react";
import { easeOut } from "@/components/motion";
import { Button, Field, Input, cn } from "@/components/ui";
import { createInvoice, type CreateInvoiceState } from "../../invoices/actions";

type Mode = "termin" | "items" | "blank";

export function NewInvoiceForm({ projectId, hasRab }: { projectId: string; hasRab: boolean }) {
  const [state, action, pending] = useActionState<CreateInvoiceState, FormData>(createInvoice.bind(null, projectId), undefined);
  const [mode, setMode] = useState<Mode>(hasRab ? "termin" : "blank");
  const [open, setOpen] = useState(false);

  const options: { v: Mode; label: string; hint: string; disabled: boolean }[] = [
    { v: "termin", label: "Termin", hint: "Persentase dari nilai RAB", disabled: !hasRab },
    { v: "items", label: "Salin item RAB", hint: "Semua baris RAB", disabled: !hasRab },
    { v: "blank", label: "Kosong", hint: "Isi manual", disabled: false },
  ];

  return (
    <div>
      {!open && (
        <Button variant="secondary" onClick={() => setOpen(true)} aria-expanded={false} aria-controls="new-invoice">
          Buat invoice
        </Button>
      )}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="new-invoice"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="overflow-hidden"
          >
            <form action={action} className="space-y-4 rounded-card border border-line bg-surface p-5">
              <fieldset>
                <legend className="mb-2 text-[13px] font-semibold text-slate-800">Isi invoice</legend>
                <div className="grid grid-cols-3 gap-2">
                  {options.map((o) => (
                    <label
                      key={o.v}
                      className={cn(
                        "rounded-ctl border px-3 py-2.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-600",
                        mode === o.v ? "border-ink bg-paper font-bold" : "border-line hover:border-slate-400",
                        o.disabled && "pointer-events-none opacity-45",
                      )}
                    >
                      <input
                        type="radio"
                        name="mode"
                        value={o.v}
                        checked={mode === o.v}
                        disabled={o.disabled}
                        onChange={() => setMode(o.v)}
                        className="sr-only"
                      />
                      <span className="block">{o.label}</span>
                      <span className="block text-xs font-normal text-slate-600">{o.hint}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {mode === "termin" && (
                <Field label="Persentase termin (%)" hint="Misalnya 30 untuk DP 30%.">
                  <Input name="percent" type="number" step="0.01" min="0.01" max="100" defaultValue={30} required />
                </Field>
              )}
              <Field label="Judul (opsional)">
                <Input name="title" placeholder={mode === "termin" ? "Tagihan Termin 1 (30%)" : "Tagihan pekerjaan"} />
              </Field>
              {state?.error && (
                <p role="alert" className="text-sm text-red-700">
                  {state.error}
                </p>
              )}
              <div className="flex gap-2">
                <Button type="submit" disabled={pending}>{pending ? "Membuat invoice..." : "Buat invoice"}</Button>
                <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Batal</Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
