"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, useTransition } from "react";
import { IconButton, SaveBar, cellInput, rowMotion, useUnsavedGuard, type SaveMsg } from "@/components/editor-kit";
import { IconClose, IconPlus } from "@/components/icons";
import { AnimatedRupiah, DimLine } from "@/components/motion";
import { NumberInput } from "@/components/number-input";
import { Card, Field, Input, Select, Textarea } from "@/components/ui";
import { lineTotal, summarize } from "@/lib/calc";
import { money, terbilang } from "@/lib/format";
import { saveInvoice, type InvoicePayload } from "../actions";

type Item = { key: string; description: string; qty: number; unit: string; unitPrice: number };
const uid = () => Math.random().toString(36).slice(2, 10);

export function InvoiceEditor({ id, initial }: { id: string; initial: InvoicePayload }) {
  const { items: initItems, ...initMeta } = initial;
  const [meta, setMeta] = useState(initMeta);
  const [items, setItems] = useState<Item[]>(() => initItems.map((i) => ({ ...i, key: uid() })));
  const [msg, setMsg] = useState<SaveMsg>(null);
  const [dirty, setDirty] = useState(false);
  const [pending, startTransition] = useTransition();
  useUnsavedGuard(dirty);

  const touch = () => {
    setDirty(true);
    setMsg(null);
  };
  const set = <K extends keyof typeof meta>(k: K, v: (typeof meta)[K]) => {
    setMeta((m) => ({ ...m, [k]: v }));
    touch();
  };
  const updItems = (fn: (a: Item[]) => Item[]) => {
    setItems(fn);
    touch();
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
    <div className="space-y-8 pb-32">
      <Card className="grid gap-4 p-5 sm:grid-cols-3">
        <Field label="Judul" className="sm:col-span-2">
          <Input value={meta.title} onChange={(e) => set("title", e.target.value)} />
        </Field>
        <Field label="Status" hint={meta.status === "LUNAS" ? "Cap LUNAS ikut tercetak di invoice." : undefined}>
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

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="text-left text-xs font-semibold text-slate-600">
              <tr>
                <th className="w-10 px-4 pb-1 pt-3 font-semibold">No</th>
                <th className="px-2 pb-1 pt-3 font-semibold">Uraian</th>
                <th className="w-24 px-2 pb-1 pt-3 text-right font-semibold">Qty</th>
                <th className="w-20 px-2 pb-1 pt-3 font-semibold">Satuan</th>
                <th className="w-36 px-2 pb-1 pt-3 text-right font-semibold">Harga</th>
                <th className="w-36 px-2 pb-1 pt-3 text-right font-semibold">Jumlah</th>
                <th className="w-12" />
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {items.map((it, i) => (
                  <motion.tr key={it.key} {...rowMotion} className="border-t border-line/70">
                    <td className="px-4 py-1 text-slate-600 tabular">{i + 1}</td>
                    <td className="px-1 py-1">
                      <input className={cellInput} aria-label={`Uraian baris ${i + 1}`} placeholder="Uraian tagihan" value={it.description} onChange={(e) => upd(i, { description: e.target.value })} />
                    </td>
                    <td className="px-1 py-1">
                      <NumberInput aria-label={`Qty baris ${i + 1}`} decimals={3} value={it.qty} onChange={(v) => upd(i, { qty: v })} />
                    </td>
                    <td className="px-1 py-1">
                      <input className={cellInput} aria-label={`Satuan baris ${i + 1}`} value={it.unit} onChange={(e) => upd(i, { unit: e.target.value })} />
                    </td>
                    <td className="px-1 py-1">
                      <NumberInput aria-label={`Harga baris ${i + 1}`} value={it.unitPrice} onChange={(v) => upd(i, { unitPrice: v })} />
                    </td>
                    <td className="px-2 py-1 text-right font-semibold tabular">{money(lineTotal({ volume: it.qty, unitPrice: it.unitPrice }))}</td>
                    <td className="px-2 py-1">
                      <IconButton label={`Hapus baris ${i + 1}`} tone="danger" onClick={() => updItems((a) => a.filter((_, j) => j !== i))}>
                        <IconClose />
                      </IconButton>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        {items.length === 0 && <p className="px-5 py-6 text-center text-sm text-slate-600">Invoice belum punya baris tagihan. Tambahkan minimal satu baris.</p>}
        <div className="border-t border-line px-4 py-2.5">
          <button
            type="button"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-[5px] px-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
            onClick={() => updItems((a) => [...a, { key: uid(), description: "", qty: 1, unit: "ls", unitPrice: 0 }])}
          >
            <IconPlus /> Tambah baris
          </button>
        </div>
      </Card>

      <div className="grid gap-6 *:min-w-0 lg:grid-cols-[1fr_400px]">
        <Card className="p-5">
          <Field label="Catatan" hint="Rekening pembayaran diambil otomatis dari pengaturan Kop & cap perusahaan.">
            <Textarea rows={5} value={meta.notes} onChange={(e) => set("notes", e.target.value)} />
          </Field>
        </Card>
        <Card className="p-5 text-sm">
          <dl className="space-y-2">
            <div className="flex justify-between"><dt className="text-slate-600">Jumlah</dt><dd className="tabular">{money(totals.subtotal)}</dd></div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-600">Diskon (Rp)</dt>
              <dd className="w-40 rounded-ctl border border-line"><NumberInput aria-label="Diskon dalam rupiah" value={meta.discountAmount} onChange={(v) => set("discountAmount", v)} /></dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-600">PPN (%)</dt>
              <dd className="w-40 rounded-ctl border border-line"><NumberInput aria-label="PPN dalam persen" decimals={2} value={meta.taxPercent} onChange={(v) => set("taxPercent", v)} /></dd>
            </div>
            <div className="flex justify-between"><dt className="text-slate-600">PPN</dt><dd className="tabular">{money(totals.tax)}</dd></div>
          </dl>
          <div className="mt-4 border-t border-line pt-4">
            <p className="font-semibold text-slate-700">Total tagihan</p>
            <AnimatedRupiah value={totals.total} className="mt-1 block text-3xl font-semibold tracking-tight text-brand-700 tabular" />
            <DimLine className="mt-2" />
            <p className="mt-2 text-xs italic leading-snug text-slate-600">Terbilang: {terbilang(totals.total)}</p>
          </div>
        </Card>
      </div>

      <SaveBar total={totals.total} totalLabel="Total tagihan" printHref={`/print/invoice/${id}`} dirty={dirty} msg={msg} pending={pending} onSave={save} saveLabel="Simpan invoice" />
    </div>
  );
}
