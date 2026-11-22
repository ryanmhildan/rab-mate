"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { NumberInput } from "@/components/number-input";
import { Button, Card, Field, Input, Textarea } from "@/components/ui";
import { saveBast, type BastPayload } from "../actions";

type Item = BastPayload["items"][number] & { key: string };
const uid = () => Math.random().toString(36).slice(2, 10);
const cellInput =
  "w-full rounded-md bg-transparent px-2 py-1.5 outline-none ring-1 ring-transparent hover:ring-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500";

export function BastEditor({ id, initial }: { id: string; initial: BastPayload }) {
  const { items: initItems, ...initMeta } = initial;
  const [meta, setMeta] = useState(initMeta);
  const [items, setItems] = useState<Item[]>(() => initItems.map((i) => ({ ...i, key: uid() })));
  const [msg, setMsg] = useState<{ ok?: boolean; error?: string } | null>(null);
  const [dirty, setDirty] = useState(false);
  const [pending, startTransition] = useTransition();

  const touch = () => (setDirty(true), setMsg(null));
  const set = <K extends keyof typeof meta>(k: K, v: (typeof meta)[K]) => (setMeta((m) => ({ ...m, [k]: v })), touch());
  const updItems = (fn: (a: Item[]) => Item[]) => (setItems(fn), touch());
  const upd = (i: number, patch: Partial<Item>) => updItems((a) => a.map((it, j) => (j === i ? { ...it, ...patch } : it)));

  function save() {
    startTransition(async () => {
      const res = await saveBast(id, {
        ...meta,
        items: items.filter((i) => i.description.trim()).map(({ description, volume, unit, remark }) => ({ description, volume, unit, remark })),
      });
      setMsg(res);
      if (res.ok) setDirty(false);
    });
  }

  return (
    <div className="space-y-6 pb-24">
      <Card className="grid gap-4 p-5 sm:grid-cols-3">
        <Field label="Judul" className="sm:col-span-3">
          <Input value={meta.title} onChange={(e) => set("title", e.target.value)} />
        </Field>
        <Field label="Nomor BAST">
          <Input value={meta.number} onChange={(e) => set("number", e.target.value)} />
        </Field>
        <Field label="Tanggal serah terima">
          <Input type="date" value={meta.date} onChange={(e) => set("date", e.target.value)} />
        </Field>
        <Field label="Progres pekerjaan (%)">
          <div className="rounded-lg ring-1 ring-slate-300">
            <NumberInput aria-label="Progres" decimals={2} value={meta.progressPercent} onChange={(v) => set("progressPercent", v)} />
          </div>
        </Field>
        <Field label="Pihak kedua (penerima) — nama" className="sm:col-span-2">
          <Input value={meta.secondPartyName} onChange={(e) => set("secondPartyName", e.target.value)} placeholder="Nama penanggung jawab klien" />
        </Field>
        <Field label="Jabatan">
          <Input value={meta.secondPartyTitle} onChange={(e) => set("secondPartyTitle", e.target.value)} />
        </Field>
        <Field label="Pernyataan pembuka" className="sm:col-span-3">
          <Textarea rows={3} value={meta.statement} onChange={(e) => set("statement", e.target.value)} />
        </Field>
      </Card>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="w-10 px-3 py-2 font-medium">No</th>
              <th className="px-2 py-2 font-medium">Uraian pekerjaan</th>
              <th className="w-24 px-2 py-2 text-right font-medium">Volume</th>
              <th className="w-20 px-2 py-2 font-medium">Satuan</th>
              <th className="w-44 px-2 py-2 font-medium">Keterangan</th>
              <th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={it.key} className="border-t border-slate-100">
                <td className="px-3 py-1 text-slate-500">{i + 1}</td>
                <td className="px-1 py-1"><input className={cellInput} aria-label="Uraian" value={it.description} onChange={(e) => upd(i, { description: e.target.value })} /></td>
                <td className="px-1 py-1"><NumberInput aria-label="Volume" decimals={3} value={it.volume} onChange={(v) => upd(i, { volume: v })} /></td>
                <td className="px-1 py-1"><input className={cellInput} aria-label="Satuan" value={it.unit} onChange={(e) => upd(i, { unit: e.target.value })} /></td>
                <td className="px-1 py-1"><input className={cellInput} aria-label="Keterangan" value={it.remark} onChange={(e) => upd(i, { remark: e.target.value })} /></td>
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
            onClick={() => updItems((a) => [...a, { key: uid(), description: "", volume: 1, unit: "ls", remark: "Selesai 100%" }])}
          >
            + Tambah baris
          </button>
        </div>
      </Card>

      <Card className="p-5">
        <Field label="Penutup">
          <Textarea rows={3} value={meta.notes} onChange={(e) => set("notes", e.target.value)} />
        </Field>
      </Card>

      <div className="no-print fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white/95 backdrop-blur md:left-60">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-3 px-4 py-3 md:px-8">
          <div className="mr-auto text-sm">
            {msg?.error && <span className="text-red-600">{msg.error}</span>}
            {msg?.ok && <span className="text-emerald-700">Tersimpan</span>}
            {dirty && !msg && <span className="text-amber-600">Belum disimpan</span>}
          </div>
          <Link
            href={`/print/bast/${id}`}
            target="_blank"
            className="inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"
            onClick={(e) => {
              if (dirty && !confirm("Ada perubahan yang belum disimpan. Tetap buka pratinjau?")) e.preventDefault();
            }}
          >
            Cetak / PDF
          </Link>
          <Button onClick={save} disabled={pending}>{pending ? "Menyimpan..." : "Simpan BAST"}</Button>
        </div>
      </div>
    </div>
  );
}
