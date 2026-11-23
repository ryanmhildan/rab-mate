"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, useTransition } from "react";
import { IconButton, SaveBar, cellInput, rowMotion, useUnsavedGuard, type SaveMsg } from "@/components/editor-kit";
import { IconClose, IconPlus } from "@/components/icons";
import { NumberInput } from "@/components/number-input";
import { Card, Field, Input, SectionTitle, Textarea } from "@/components/ui";
import { saveBast, type BastPayload } from "../actions";

type Item = BastPayload["items"][number] & { key: string };
const uid = () => Math.random().toString(36).slice(2, 10);

export function BastEditor({ id, initial }: { id: string; initial: BastPayload }) {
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
    <div className="space-y-8 pb-32">
      <Card className="grid gap-4 p-5 sm:grid-cols-3">
        <Field label="Judul" className="sm:col-span-3">
          <Input value={meta.title} onChange={(e) => set("title", e.target.value)} />
        </Field>
        <Field label="Nomor BAST">
          <Input value={meta.number} onChange={(e) => set("number", e.target.value)} />
        </Field>
        <Field label="Tanggal serah terima" hint="Nama hari dicetak otomatis.">
          <Input type="date" value={meta.date} onChange={(e) => set("date", e.target.value)} />
        </Field>
        <Field label="Progres pekerjaan (%)">
          <div className="rounded-ctl border border-line bg-surface">
            <NumberInput aria-label="Progres pekerjaan dalam persen" decimals={2} value={meta.progressPercent} onChange={(v) => set("progressPercent", v)} />
          </div>
        </Field>
      </Card>

      <section>
        <SectionTitle>Pihak kedua (penerima)</SectionTitle>
        <Card className="grid gap-4 p-5 sm:grid-cols-[2fr_1fr]">
          <Field label="Nama">
            <Input value={meta.secondPartyName} onChange={(e) => set("secondPartyName", e.target.value)} placeholder="Nama penanggung jawab klien" />
          </Field>
          <Field label="Jabatan">
            <Input value={meta.secondPartyTitle} onChange={(e) => set("secondPartyTitle", e.target.value)} placeholder="Jabatan" />
          </Field>
          <Field label="Pernyataan pembuka" className="sm:col-span-2">
            <Textarea rows={3} value={meta.statement} onChange={(e) => set("statement", e.target.value)} />
          </Field>
        </Card>
      </section>

      <section>
        <SectionTitle>Rincian pekerjaan yang diserahkan</SectionTitle>
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="text-left text-xs font-semibold text-slate-600">
                <tr>
                  <th className="w-10 px-4 pb-1 pt-3 font-semibold">No</th>
                  <th className="px-2 pb-1 pt-3 font-semibold">Uraian pekerjaan</th>
                  <th className="w-24 px-2 pb-1 pt-3 text-right font-semibold">Volume</th>
                  <th className="w-20 px-2 pb-1 pt-3 font-semibold">Satuan</th>
                  <th className="w-44 px-2 pb-1 pt-3 font-semibold">Keterangan</th>
                  <th className="w-12" />
                </tr>
              </thead>
              <tbody>
                <AnimatePresence initial={false}>
                  {items.map((it, i) => (
                    <motion.tr key={it.key} {...rowMotion} className="border-t border-line/70">
                      <td className="px-4 py-1 text-slate-600 tabular">{i + 1}</td>
                      <td className="px-1 py-1"><input className={cellInput} aria-label={`Uraian baris ${i + 1}`} value={it.description} onChange={(e) => upd(i, { description: e.target.value })} /></td>
                      <td className="px-1 py-1"><NumberInput aria-label={`Volume baris ${i + 1}`} decimals={3} value={it.volume} onChange={(v) => upd(i, { volume: v })} /></td>
                      <td className="px-1 py-1"><input className={cellInput} aria-label={`Satuan baris ${i + 1}`} value={it.unit} onChange={(e) => upd(i, { unit: e.target.value })} /></td>
                      <td className="px-1 py-1"><input className={cellInput} aria-label={`Keterangan baris ${i + 1}`} value={it.remark} onChange={(e) => upd(i, { remark: e.target.value })} /></td>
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
          {items.length === 0 && <p className="px-5 py-6 text-center text-sm text-slate-600">Tidak ada rincian. BAST tetap bisa dicetak hanya dengan pernyataan.</p>}
          <div className="border-t border-line px-4 py-2.5">
            <button
              type="button"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-[5px] px-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
              onClick={() => updItems((a) => [...a, { key: uid(), description: "", volume: 1, unit: "ls", remark: "Selesai 100%" }])}
            >
              <IconPlus /> Tambah baris
            </button>
          </div>
        </Card>
      </section>

      <Card className="p-5">
        <Field label="Penutup">
          <Textarea rows={3} value={meta.notes} onChange={(e) => set("notes", e.target.value)} />
        </Field>
      </Card>

      <SaveBar printHref={`/print/bast/${id}`} dirty={dirty} msg={msg} pending={pending} onSave={save} saveLabel="Simpan BAST" />
    </div>
  );
}
