"use client";

import { useActionState, useState } from "react";
import { Button, Field, Input } from "@/components/ui";
import { createInvoice, type CreateInvoiceState } from "../../invoices/actions";

export function NewInvoiceForm({ projectId, hasRab }: { projectId: string; hasRab: boolean }) {
  const [state, action, pending] = useActionState<CreateInvoiceState, FormData>(createInvoice.bind(null, projectId), undefined);
  const [mode, setMode] = useState<"termin" | "items" | "blank">(hasRab ? "termin" : "blank");
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <Button variant="secondary" onClick={() => setOpen(true)}>
        + Buat invoice
      </Button>
    );
  }

  return (
    <form action={action} className="space-y-3 rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
      <fieldset className="space-y-2 text-sm">
        <legend className="mb-1 font-medium">Isi invoice</legend>
        {[
          { v: "termin", label: "Termin (% dari nilai RAB)", disabled: !hasRab },
          { v: "items", label: "Salin semua item RAB", disabled: !hasRab },
          { v: "blank", label: "Kosong, isi manual", disabled: false },
        ].map((o) => (
          <label key={o.v} className={`flex items-center gap-2 ${o.disabled ? "opacity-50" : ""}`}>
            <input type="radio" name="mode" value={o.v} checked={mode === o.v} disabled={o.disabled} onChange={() => setMode(o.v as typeof mode)} />
            {o.label}
          </label>
        ))}
      </fieldset>
      {mode === "termin" && (
        <Field label="Persentase termin (%)" hint="Mis. 30 untuk DP 30%">
          <Input name="percent" type="number" step="0.01" min="0.01" max="100" defaultValue={30} required />
        </Field>
      )}
      <Field label="Judul (opsional)">
        <Input name="title" placeholder={mode === "termin" ? "Tagihan Termin 1 (30%)" : "Tagihan pekerjaan"} />
      </Field>
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <div className="flex gap-2">
        <Button type="submit" disabled={pending}>{pending ? "Membuat..." : "Buat invoice"}</Button>
        <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Batal</Button>
      </div>
    </form>
  );
}
