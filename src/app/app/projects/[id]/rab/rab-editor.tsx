"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { NumberInput } from "@/components/number-input";
import { Button, Card, Field, Input, Textarea } from "@/components/ui";
import { lineTotal, summarize } from "@/lib/calc";
import { rupiah, terbilang } from "@/lib/format";
import { saveRab, type RabPayload } from "./actions";

type Item = { key: string; description: string; volume: number; unit: string; unitPrice: number };
type Section = { key: string; name: string; items: Item[] };
export type RabInitial = Omit<RabPayload, "sections"> & { sections: { name: string; items: Omit<Item, "key">[] }[] };

const UNITS = ["ls", "m", "m'", "m2", "m3", "bh", "unit", "titik", "kg", "set", "lbr", "btg", "zak", "hari", "OH", "bln"];
const uid = () => Math.random().toString(36).slice(2, 10);
const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const blankItem = (): Item => ({ key: uid(), description: "", volume: 1, unit: "ls", unitPrice: 0 });

function move<T>(arr: T[], i: number, d: -1 | 1) {
  const j = i + d;
  if (j < 0 || j >= arr.length) return arr;
  const next = [...arr];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

export function RabEditor({ projectId, initial }: { projectId: string; initial: RabInitial }) {
  const [meta, setMeta] = useState({
    number: initial.number,
    title: initial.title,
    date: initial.date,
    discountAmount: initial.discountAmount,
    taxPercent: initial.taxPercent,
    notes: initial.notes,
  });
  const [sections, setSections] = useState<Section[]>(() =>
    initial.sections.map((s) => ({ key: uid(), name: s.name, items: s.items.map((i) => ({ ...i, key: uid() })) })),
  );
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState<{ ok?: boolean; error?: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const touch = () => {
    setDirty(true);
    setMsg(null);
  };
  const updSections = (fn: (s: Section[]) => Section[]) => {
    setSections(fn);
    touch();
  };
  const updSection = (si: number, fn: (s: Section) => Section) => updSections((all) => all.map((s, i) => (i === si ? fn(s) : s)));
  const updItem = (si: number, ii: number, patch: Partial<Item>) =>
    updSection(si, (s) => ({ ...s, items: s.items.map((it, i) => (i === ii ? { ...it, ...patch } : it)) }));

  const allLines = sections.flatMap((s) => s.items);
  const totals = summarize(allLines, meta.discountAmount, meta.taxPercent);

  function save() {
    const payload: RabPayload = {
      ...meta,
      sections: sections.map((s) => ({
        name: s.name,
        items: s.items
          .filter((i) => i.description.trim())
          .map(({ description, volume, unit, unitPrice }) => ({ description, volume, unit, unitPrice })),
      })),
    };
    startTransition(async () => {
      const res = await saveRab(projectId, payload);
      setMsg(res);
      if (res.ok) setDirty(false);
    });
  }

  return (
    <div className="space-y-6 pb-24">
      <Card className="grid gap-4 p-5 sm:grid-cols-3">
        <Field label="Judul dokumen">
          <Input value={meta.title} onChange={(e) => (setMeta({ ...meta, title: e.target.value }), touch())} />
        </Field>
        <Field label="Nomor RAB">
          <Input value={meta.number} onChange={(e) => (setMeta({ ...meta, number: e.target.value }), touch())} />
        </Field>
        <Field label="Tanggal">
          <Input type="date" value={meta.date} onChange={(e) => (setMeta({ ...meta, date: e.target.value }), touch())} />
        </Field>
      </Card>

      <datalist id="units">
        {UNITS.map((u) => (
          <option key={u} value={u} />
        ))}
      </datalist>

      {sections.map((s, si) => {
        const subtotal = s.items.reduce((sum, it) => sum + lineTotal(it), 0);
        return (
          <Card key={s.key} className="overflow-hidden">
            <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
              <span className="w-6 font-semibold text-slate-500">{ALPHA[si] ?? si + 1}.</span>
              <input
                value={s.name}
                onChange={(e) => updSection(si, (x) => ({ ...x, name: e.target.value }))}
                placeholder="Nama kelompok pekerjaan"
                aria-label="Nama kelompok pekerjaan"
                className="flex-1 rounded-md bg-transparent px-2 py-1 font-semibold outline-none ring-1 ring-transparent hover:ring-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500"
              />
              <div className="flex items-center gap-1 text-slate-400">
                <button type="button" title="Naikkan" className="rounded px-1.5 hover:bg-slate-200" onClick={() => updSections((a) => move(a, si, -1))}>↑</button>
                <button type="button" title="Turunkan" className="rounded px-1.5 hover:bg-slate-200" onClick={() => updSections((a) => move(a, si, 1))}>↓</button>
                <button
                  type="button"
                  title="Hapus kelompok"
                  className="rounded px-1.5 hover:bg-red-50 hover:text-red-600"
                  onClick={() => {
                    if (s.items.length === 0 || confirm(`Hapus kelompok "${s.name}" beserta ${s.items.length} item?`)) {
                      updSections((a) => a.filter((_, i) => i !== si));
                    }
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                <thead className="text-left text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="w-10 px-3 py-2 font-medium">No</th>
                    <th className="px-2 py-2 font-medium">Uraian pekerjaan</th>
                    <th className="w-24 px-2 py-2 text-right font-medium">Volume</th>
                    <th className="w-20 px-2 py-2 font-medium">Satuan</th>
                    <th className="w-36 px-2 py-2 text-right font-medium">Harga satuan</th>
                    <th className="w-36 px-2 py-2 text-right font-medium">Jumlah</th>
                    <th className="w-20" />
                  </tr>
                </thead>
                <tbody>
                  {s.items.map((it, ii) => (
                    <tr key={it.key} className="border-t border-slate-100">
                      <td className="px-3 py-1 text-slate-500">{ii + 1}</td>
                      <td className="px-1 py-1">
                        <input
                          value={it.description}
                          onChange={(e) => updItem(si, ii, { description: e.target.value })}
                          placeholder="mis. Pembersihan lokasi"
                          aria-label="Uraian"
                          className="w-full rounded-md bg-transparent px-2 py-1.5 outline-none ring-1 ring-transparent hover:ring-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500"
                        />
                      </td>
                      <td className="px-1 py-1">
                        <NumberInput aria-label="Volume" decimals={3} value={it.volume} onChange={(v) => updItem(si, ii, { volume: v })} />
                      </td>
                      <td className="px-1 py-1">
                        <input
                          list="units"
                          value={it.unit}
                          onChange={(e) => updItem(si, ii, { unit: e.target.value })}
                          aria-label="Satuan"
                          className="w-full rounded-md bg-transparent px-2 py-1.5 outline-none ring-1 ring-transparent hover:ring-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500"
                        />
                      </td>
                      <td className="px-1 py-1">
                        <NumberInput aria-label="Harga satuan" value={it.unitPrice} onChange={(v) => updItem(si, ii, { unitPrice: v })} />
                      </td>
                      <td className="px-3 py-1 text-right font-medium tabular-nums">{rupiah(lineTotal(it))}</td>
                      <td className="px-2 py-1 text-right text-slate-400">
                        <button type="button" title="Naikkan" className="rounded px-1 hover:bg-slate-100" onClick={() => updSection(si, (x) => ({ ...x, items: move(x.items, ii, -1) }))}>↑</button>
                        <button type="button" title="Turunkan" className="rounded px-1 hover:bg-slate-100" onClick={() => updSection(si, (x) => ({ ...x, items: move(x.items, ii, 1) }))}>↓</button>
                        <button type="button" title="Hapus item" className="rounded px-1 hover:bg-red-50 hover:text-red-600" onClick={() => updSection(si, (x) => ({ ...x, items: x.items.filter((_, i) => i !== ii) }))}>✕</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-slate-200">
                    <td colSpan={2} className="px-3 py-2">
                      <button
                        type="button"
                        className="text-sm font-medium text-brand-600 hover:text-brand-700"
                        onClick={() => updSection(si, (x) => ({ ...x, items: [...x.items, blankItem()] }))}
                      >
                        + Tambah item
                      </button>
                    </td>
                    <td colSpan={3} className="px-2 py-2 text-right text-slate-500">Subtotal {s.name || "kelompok"}</td>
                    <td className="px-3 py-2 text-right font-semibold tabular-nums">{rupiah(subtotal)}</td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          </Card>
        );
      })}

      <Button
        type="button"
        variant="secondary"
        onClick={() => updSections((a) => [...a, { key: uid(), name: "", items: [blankItem()] }])}
      >
        + Tambah kelompok pekerjaan
      </Button>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <Card className="p-5">
          <Field label="Catatan / ketentuan" hint="Tampil di bawah tabel RAB, mis. masa berlaku penawaran, cara pembayaran.">
            <Textarea rows={5} value={meta.notes} onChange={(e) => (setMeta({ ...meta, notes: e.target.value }), touch())} />
          </Field>
        </Card>
        <Card className="space-y-2 p-5 text-sm">
          <Row label="Jumlah" value={rupiah(totals.subtotal)} />
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-600">Diskon (Rp)</span>
            <div className="w-40 rounded-md ring-1 ring-slate-200">
              <NumberInput aria-label="Diskon" value={meta.discountAmount} onChange={(v) => (setMeta({ ...meta, discountAmount: v }), touch())} />
            </div>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-600">PPN (%)</span>
            <div className="w-40 rounded-md ring-1 ring-slate-200">
              <NumberInput aria-label="PPN" decimals={2} value={meta.taxPercent} onChange={(v) => (setMeta({ ...meta, taxPercent: v }), touch())} />
            </div>
          </div>
          <Row label="PPN" value={rupiah(totals.tax)} />
          <div className="border-t border-slate-200 pt-2">
            <Row label="Total" value={rupiah(totals.total)} strong />
            <p className="mt-1 text-xs italic text-slate-500">Terbilang: {terbilang(totals.total)}</p>
          </div>
        </Card>
      </div>

      <div className="no-print fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white/95 backdrop-blur md:left-60">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-8">
          <div className="text-sm">
            <span className="text-slate-500">Total RAB </span>
            <span className="font-semibold tabular-nums">{rupiah(totals.total)}</span>
            {msg?.error && <span className="ml-3 text-red-600">{msg.error}</span>}
            {msg?.ok && <span className="ml-3 text-emerald-700">Tersimpan</span>}
            {dirty && !msg && <span className="ml-3 text-amber-600">Belum disimpan</span>}
          </div>
          <div className="flex gap-2">
            <Link
              href={`/print/rab/${projectId}`}
              target="_blank"
              className="inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"
              onClick={(e) => {
                if (dirty && !confirm("Ada perubahan yang belum disimpan. Tetap buka pratinjau?")) e.preventDefault();
              }}
            >
              Cetak / PDF
            </Link>
            <Button onClick={save} disabled={pending}>
              {pending ? "Menyimpan..." : "Simpan RAB"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={strong ? "font-semibold" : "text-slate-600"}>{label}</span>
      <span className={strong ? "text-lg font-semibold tabular-nums" : "tabular-nums"}>{value}</span>
    </div>
  );
}
