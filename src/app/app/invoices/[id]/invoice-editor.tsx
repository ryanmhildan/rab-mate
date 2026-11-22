"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { NumberInput } from "@/components/number-input";
import { Button, Card, Field, Input, Select, Textarea } from "@/components/ui";
import { lineTotal, summarize } from "@/lib/calc";
import { rupiah, terbilang } from "@/lib/format";
import { saveInvoice, type InvoicePayload } from "../actions";

type Item = { key: string; description: string; qty: number; unit: string; unitPrice: number };
const uid = () => Math.random().toString(36).slice(2, 10);
const cellInput =
  "w-full rounded-md bg-transparent px-2 py-1.5 outline-none ring-1 ring-transparent hover:ring-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500";

export function InvoiceEditor({ id, initial }: { id: string; initial: InvoicePayload }) {
  const { items: initItems, ...initMeta } = initial;
  const [meta, setMeta] = useState(initMeta);
  const [items, setItems] = useState<Item[]>(() => initItems.map((i) => ({ ...i, key: uid() })));
  const [msg, setMsg] = useState<{ ok?: boolean; error?: string } | null>(null);
  const [dirty, setDirty] = useState(false);
  const [pending, startTransition] = useTransition();

  const set = <K extends keyof typeof meta>(k: K, v: (typeof meta)[K]) => {
    setMeta((m) => ({ ...m, [k]: v }));
    setDirty(true);
    setMsg(null);
  };
  const updItems = (fn: (a: Item[]) => Item[]) => {
    setItems(fn);
    setDirty(true);
    setMsg(null);
  };
  const upd = (i: number, patch: Partial<Item>) => updItems((a) => a.map((it, j) => (j === i ? { ...it, ...patch } : it)));

  const totals = summarize(items.map((i) => ({ volume: i.qty, unitPrice: i.unitPrice })), meta.discountAmount, meta.taxPercent);

  function save() {
    startTransition(async () => {
      const res = await saveInvoice(id, {
        ...meta,
        items: items.filter((i) => i.description.trim()).map(({ description, qty, unit, unitPrice }) => ({ description, qty, unit, unitPrice })),
      });
      setMsg(res);
      if (res.ok) setDirty(false);
    });
  }

  return (
    <div className="space-y-6 pb-24">
      <Card className="grid gap-4 p-5 sm:grid-cols-3">
        <Field label="Judul" className="sm:col-span-2">
          <Input value={meta.title} onChange={(e) => set("title", e.target.value)} />
        </Field>
        <Field label="Status">
          <Select value={meta.status} onChange={(e) => set("status", e.target.value as InvoicePayload["status"])}>
            <option value="DRAFT">Draft</option>
            <option value="TERKIRIM">Terkirim</option>
            <option value="LUNAS">Lunas</option>
            <option value="BATAL">Batal</option>
          </Select>
        </Field>
        <Field label="Nomor invoice">
          <Input value={meta.number} onChange={(e) => set("number", e.target.value)} />
        </Field>
        <Field label="Tanggal">
          <Input type="date" value={meta.date} onChange={(e) => set("date", e.target.value)} />
        </Field>
        <Field label="Jatuh tempo">
          <Input type="date" value={meta.dueDate} onChange={(e) => set("dueDate", e.target.value)} />
        </Field>
      </Card>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="w-10 px-3 py-2 font-medium">No</th>
              <th className="px-2 py-2 font-medium">Uraian</th>
              <th className="w-24 px-2 py-2 text-right font-medium">Qty</th>
              <th className="w-20 px-2 py-2 font-medium">Satuan</th>
              <th className="w-36 px-2 py-2 text-right font-medium">Harga</th>
              <th className="w-36 px-2 py-2 text-right font-medium">Jumlah</th>
              <th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={it.key} className="border-t border-slate-100">
                <td className="px-3 py-1 text-slate-500">{i + 1}</td>
                <td className="px-1 py-1">
                  <input className={cellInput} aria-label="Uraian" value={it.description} onChange={(e) => upd(i, { description: e.target.value })} />
                </td>
                <td className="px-1 py-1">
                  <NumberInput aria-label="Qty" decimals={3} value={it.qty} onChange={(v) => upd(i, { qty: v })} />
                </td>
                <td className="px-1 py-1">
                  <input className={cellInput} aria-label="Satuan" value={it.unit} onChange={(e) => upd(i, { unit: e.target.value })} />
                </td>
                <td className="px-1 py-1">
                  <NumberInput aria-label="Harga" value={it.unitPrice} onChange={(v) => upd(i, { unitPrice: v })} />
                </td>
                <td className="px-3 py-1 text-right font-medium tabular-nums">{rupiah(lineTotal({ volume: it.qty, unitPrice: it.unitPrice }))}</td>
                <td className="px-2 text-slate-400">
                  <button type="button" title="Hapus" className="rounded px-1 hover:bg-red-50 hover:text-red-600" onClick={() => updItems((a) => a.filter((_, j) => j !== i))}>✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="border-t border-slate-200 px-3 py-2">
          <button
            type="button"
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
            onClick={() => updItems((a) => [...a, { key: uid(), description: "", qty: 1, unit: "ls", unitPrice: 0 }])}
          >
            + Tambah baris
          </button>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <Card className="p-5">
          <Field label="Catatan" hint="Rekening pembayaran diambil otomatis dari Pengaturan perusahaan.">
            <Textarea rows={4} value={meta.notes} onChange={(e) => set("notes", e.target.value)} />
          </Field>
        </Card>
        <Card className="space-y-2 p-5 text-sm">
          <div className="flex justify-between"><span className="text-slate-600">Jumlah</span><span className="tabular-nums">{rupiah(totals.subtotal)}</span></div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-600">Diskon (Rp)</span>
            <div className="w-40 rounded-md ring-1 ring-slate-200"><NumberInput aria-label="Diskon" value={meta.discountAmount} onChange={(v) => set("discountAmount", v)} /></div>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-600">PPN (%)</span>
            <div className="w-40 rounded-md ring-1 ring-slate-200"><NumberInput aria-label="PPN" decimals={2} value={meta.taxPercent} onChange={(v) => set("taxPercent", v)} /></div>
          </div>
          <div className="flex justify-between"><span className="text-slate-600">PPN</span><span className="tabular-nums">{rupiah(totals.tax)}</span></div>
          <div className="border-t border-slate-200 pt-2">
            <div className="flex justify-between"><span className="font-semibold">Total tagihan</span><span className="text-lg font-semibold tabular-nums">{rupiah(totals.total)}</span></div>
            <p className="mt-1 text-xs italic text-slate-500">Terbilang: {terbilang(totals.total)}</p>
          </div>
        </Card>
      </div>

      <div className="no-print fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white/95 backdrop-blur md:left-60">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-8">
          <div className="text-sm">
            <span className="text-slate-500">Total </span>
            <span className="font-semibold tabular-nums">{rupiah(totals.total)}</span>
            {msg?.error && <span className="ml-3 text-red-600">{msg.error}</span>}
            {msg?.ok && <span className="ml-3 text-emerald-700">Tersimpan</span>}
            {dirty && !msg && <span className="ml-3 text-amber-600">Belum disimpan</span>}
          </div>
          <div className="flex gap-2">
            <Link
              href={`/print/invoice/${id}`}
              target="_blank"
              className="inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"
              onClick={(e) => {
                if (dirty && !confirm("Ada perubahan yang belum disimpan. Tetap buka pratinjau?")) e.preventDefault();
              }}
            >
              Cetak / PDF
            </Link>
            <Button onClick={save} disabled={pending}>{pending ? "Menyimpan..." : "Simpan invoice"}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
