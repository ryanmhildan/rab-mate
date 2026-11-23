"use client";

import { useActionState } from "react";
import type { Company } from "@/generated/prisma/client";
import { Button, Field, Input, Select, Textarea } from "@/components/ui";
import { updateCompany, type FormState } from "./actions";

type Props = { company: Omit<Company, "defaultTaxPercent"> & { defaultTaxPercent: number } };

export function CompanyForm({ company: c }: Props) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateCompany, undefined);

  return (
    <form action={action} className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2">
        <h2 className="font-semibold sm:col-span-2">Data perusahaan</h2>
        <Field label="Nama perusahaan" className="sm:col-span-2">
          <Input name="name" defaultValue={c.name} required />
        </Field>
        <Field label="Alamat" className="sm:col-span-2">
          <Textarea name="address" defaultValue={c.address} rows={2} />
        </Field>
        <Field label="Kota" hint='Untuk baris "Kota, tanggal" di tanda tangan'>
          <Input name="city" defaultValue={c.city} />
        </Field>
        <Field label="Telepon">
          <Input name="phone" defaultValue={c.phone} />
        </Field>
        <Field label="Email">
          <Input name="email" defaultValue={c.email} />
        </Field>
        <Field label="Website">
          <Input name="website" defaultValue={c.website} />
        </Field>
        <Field label="NPWP">
          <Input name="npwp" defaultValue={c.npwp} />
        </Field>
        <Field label="Kode nomor dokumen" hint="Contoh: 001/RAB/KODE/XI/2026">
          <Input name="docCode" defaultValue={c.docCode} required maxLength={10} />
        </Field>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <h2 className="font-semibold sm:col-span-2">Penandatangan</h2>
        <Field label="Nama">
          <Input name="signerName" defaultValue={c.signerName} />
        </Field>
        <Field label="Jabatan">
          <Input name="signerTitle" defaultValue={c.signerTitle} />
        </Field>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <h2 className="font-semibold sm:col-span-3">Rekening pembayaran (tampil di invoice)</h2>
        <Field label="Bank">
          <Input name="bankName" defaultValue={c.bankName} placeholder="BCA" />
        </Field>
        <Field label="No. rekening">
          <Input name="bankAccount" defaultValue={c.bankAccount} />
        </Field>
        <Field label="Atas nama">
          <Input name="bankHolder" defaultValue={c.bankHolder} />
        </Field>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <h2 className="font-semibold sm:col-span-2">Dokumen</h2>
        <Field label="Jenis kop">
          <Select name="kopMode" defaultValue={c.kopMode}>
            <option value="GENERATED">Otomatis (logo + data perusahaan)</option>
            <option value="IMAGE" disabled={!c.kopImageId}>
              Gambar kop yang diunggah{!c.kopImageId ? " (belum diunggah)" : ""}
            </option>
          </Select>
        </Field>
        <Field label="PPN default (%)">
          <Input name="defaultTaxPercent" type="number" step="0.01" min={0} max={100} defaultValue={c.defaultTaxPercent} />
        </Field>
      </section>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Menyimpan..." : "Simpan"}
        </Button>
        {state?.ok && <span className="text-sm text-emerald-700">Tersimpan.</span>}
        {state?.error && <span className="text-sm text-red-600">{state.error}</span>}
      </div>
    </form>
  );
}
