"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, useTransition } from "react";
import { IconButton, SaveBar, cellInput, rowMotion, useUnsavedGuard, type SaveMsg } from "@/components/editor-kit";
import { IconClose, IconDown, IconPlus, IconUp } from "@/components/icons";
import { AnimatedRupiah, DimLine, easeOut } from "@/components/motion";
import { NumberInput } from "@/components/number-input";
import { Button, Card, Field, Input, Textarea } from "@/components/ui";
import { lineTotal, summarize } from "@/lib/calc";
import { money, terbilang } from "@/lib/format";
import { saveRab, type RabPayload } from "./actions";
import { ImportRabButton, type ImportedSection } from "./import-dialog";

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
  // baris hasil impor AI yang ditandai "periksa"; tanda hilang begitu baris itu diubah
  const [flagged, setFlagged] = useState<Set<string>>(() => new Set());
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState<SaveMsg>(null);
  const [pending, startTransition] = useTransition();
  useUnsavedGuard(dirty);

  const touch = () => {
    setDirty(true);
    setMsg(null);
  };
  const setM = <K extends keyof typeof meta>(k: K, v: (typeof meta)[K]) => {
    setMeta((m) => ({ ...m, [k]: v }));
    touch();
  };
  const updSections = (fn: (s: Section[]) => Section[]) => {
    setSections(fn);
    touch();
  };
  const updSection = (si: number, fn: (s: Section) => Section) => updSections((all) => all.map((s, i) => (i === si ? fn(s) : s)));
  const updItem = (si: number, ii: number, patch: Partial<Item>) => {
    const key = sections[si]?.items[ii]?.key;
    if (key && flagged.has(key)) setFlagged((f) => { const n = new Set(f); n.delete(key); return n; });
    updSection(si, (s) => ({ ...s, items: s.items.map((it, i) => (i === ii ? { ...it, ...patch } : it)) }));
  };

  function applyImport(imported: ImportedSection[], mode: "append" | "replace") {
    const marks = new Set<string>();
    const next: Section[] = imported.map((s) => ({
      key: uid(),
      name: s.name,
      items: s.items.map(({ uncertain, ...it }) => {
        const key = uid();
        if (uncertain) marks.add(key);
        return { ...it, key };
      }),
    }));
    setFlagged((f) => (mode === "replace" ? marks : new Set([...f, ...marks])));
    updSections((all) => (mode === "replace" ? next : [...all, ...next]));
  }
  const hasItems = sections.some((s) => s.items.some((i) => i.description.trim()));

  const totals = summarize(sections.flatMap((s) => s.items), meta.discountAmount, meta.taxPercent);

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
    <div className="space-y-8 pb-32">
      <Card className="grid gap-4 p-5 sm:grid-cols-[2fr_1.4fr_1fr]">
        <Field label="Judul dokumen">
          <Input value={meta.title} onChange={(e) => setM("title", e.target.value)} />
        </Field>
        <Field label="Nomor RAB">
          <Input value={meta.number} onChange={(e) => setM("number", e.target.value)} />
        </Field>
        <Field label="Tanggal">
          <Input type="date" value={meta.date} onChange={(e) => setM("date", e.target.value)} />
        </Field>
      </Card>

      <datalist id="units">
        {UNITS.map((u) => (
          <option key={u} value={u} />
        ))}
      </datalist>

      <AnimatePresence initial={false}>
        {sections.map((s, si) => {
          const subtotal = s.items.reduce((sum, it) => sum + lineTotal(it), 0);
          return (
            <motion.section
              key={s.key}
              layout="position"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.18 } }}
              transition={{ duration: 0.35, ease: easeOut }}
              aria-label={`Kelompok ${ALPHA[si] ?? si + 1}`}
            >
              <Card className="overflow-hidden">
                <div className="flex items-center gap-2 border-b border-line bg-paper px-3 py-2 sm:px-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-semibold text-white">
                    {ALPHA[si] ?? si + 1}
                  </span>
                  <input
                    value={s.name}
                    onChange={(e) => updSection(si, (x) => ({ ...x, name: e.target.value }))}
                    placeholder="Nama kelompok pekerjaan"
                    aria-label="Nama kelompok pekerjaan"
                    className={`${cellInput} flex-1 text-[15px] font-bold`}
                  />
                  <div className="flex items-center">
                    <IconButton label="Naikkan kelompok" disabled={si === 0} onClick={() => updSections((a) => move(a, si, -1))}><IconUp /></IconButton>
                    <IconButton label="Turunkan kelompok" disabled={si === sections.length - 1} onClick={() => updSections((a) => move(a, si, 1))}><IconDown /></IconButton>
                    <IconButton
                      label="Hapus kelompok"
                      tone="danger"
                      onClick={() => {
                        if (s.items.length === 0 || confirm(`Hapus kelompok "${s.name || "tanpa nama"}" beserta ${s.items.length} item?`)) {
                          updSections((a) => a.filter((_, i) => i !== si));
                        }
                      }}
                    >
                      <IconClose />
                    </IconButton>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[780px] text-sm">
                    <thead className="text-left text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="w-10 px-4 pb-1 pt-3 font-semibold">No</th>
                        <th className="px-2 pb-1 pt-3 font-semibold">Uraian pekerjaan</th>
                        <th className="w-24 px-2 pb-1 pt-3 text-right font-semibold">Volume</th>
                        <th className="w-20 px-2 pb-1 pt-3 font-semibold">Satuan</th>
                        <th className="w-36 px-2 pb-1 pt-3 text-right font-semibold">Harga satuan</th>
                        <th className="w-36 px-2 pb-1 pt-3 text-right font-semibold">Jumlah</th>
                        <th className="w-24" />
                      </tr>
                    </thead>
                    <tbody>
                      <AnimatePresence initial={false}>
                        {s.items.map((it, ii) => (
                          <motion.tr key={it.key} {...rowMotion} className={`group border-t border-line/70 ${flagged.has(it.key) ? "bg-amber-50" : ""}`} title={flagged.has(it.key) ? "Hasil baca AI kurang yakin. Periksa baris ini." : undefined}>
                            <td className="px-4 py-1 text-slate-600 tabular">
                              {flagged.has(it.key) ? <span className="font-bold text-amber-800" aria-label={`${ii + 1}, perlu diperiksa`}>{ii + 1}!</span> : ii + 1}
                            </td>
                            <td className="px-1 py-1">
                              <input
                                value={it.description}
                                onChange={(e) => updItem(si, ii, { description: e.target.value })}
                                placeholder="Uraian pekerjaan"
                                aria-label={`Uraian item ${ALPHA[si] ?? si + 1}${ii + 1}`}
                                className={cellInput}
                              />
                            </td>
                            <td className="px-1 py-1">
                              <NumberInput aria-label={`Volume item ${ALPHA[si] ?? si + 1}${ii + 1}`} decimals={3} value={it.volume} onChange={(v) => updItem(si, ii, { volume: v })} />
                            </td>
                            <td className="px-1 py-1">
                              <input list="units" value={it.unit} onChange={(e) => updItem(si, ii, { unit: e.target.value })} aria-label={`Satuan item ${ALPHA[si] ?? si + 1}${ii + 1}`} className={cellInput} />
                            </td>
                            <td className="px-1 py-1">
                              <NumberInput aria-label={`Harga satuan item ${ALPHA[si] ?? si + 1}${ii + 1}`} value={it.unitPrice} onChange={(v) => updItem(si, ii, { unitPrice: v })} />
                            </td>
                            <td className="px-2 py-1 text-right font-semibold tabular">{money(lineTotal(it))}</td>
                            <td className="px-2 py-1">
                              <div className="flex justify-end opacity-70 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                                <IconButton label={`Naikkan item ${ALPHA[si] ?? si + 1}${ii + 1}`} disabled={ii === 0} onClick={() => updSection(si, (x) => ({ ...x, items: move(x.items, ii, -1) }))}><IconUp /></IconButton>
                                <IconButton label={`Turunkan item ${ALPHA[si] ?? si + 1}${ii + 1}`} disabled={ii === s.items.length - 1} onClick={() => updSection(si, (x) => ({ ...x, items: move(x.items, ii, 1) }))}><IconDown /></IconButton>
                                <IconButton label={`Hapus item ${ALPHA[si] ?? si + 1}${ii + 1}`} tone="danger" onClick={() => updSection(si, (x) => ({ ...x, items: x.items.filter((_, i) => i !== ii) }))}><IconClose /></IconButton>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-2.5">
                  <button
                    type="button"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-[5px] px-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
                    onClick={() => updSection(si, (x) => ({ ...x, items: [...x.items, blankItem()] }))}
                  >
                    <IconPlus /> Tambah item
                  </button>
                  <p className="text-sm text-slate-600">
                    Subtotal {ALPHA[si] ?? si + 1} <AnimatedRupiah value={subtotal} className="ml-2 font-bold text-ink tabular" />
                  </p>
                </div>
              </Card>
            </motion.section>
          );
        })}
      </AnimatePresence>

      {sections.length === 0 && (
        <p className="rounded-card border border-dashed border-slate-300 px-6 py-8 text-center text-sm text-slate-600">
          Belum ada kelompok pekerjaan. Tambahkan kelompok pertama, misalnya Pekerjaan Persiapan, atau impor dari foto penawaran lama.
        </p>
      )}

      {flagged.size > 0 && (
        <p role="status" className="rounded-card border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-white/10">
          <b>{flagged.size} baris hasil impor perlu diperiksa</b> (bertanda kuning). Tanda hilang setelah baris diubah.{" "}
          <button type="button" className="font-semibold underline underline-offset-2" onClick={() => setFlagged(new Set())}>Tandai semua sudah benar</button>
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="secondary" onClick={() => updSections((a) => [...a, { key: uid(), name: "", items: [blankItem()] }])}>
          <IconPlus /> Tambah kelompok pekerjaan
        </Button>
        <ImportRabButton projectId={projectId} hasItems={hasItems} onApply={applyImport} />
      </div>

      <div className="grid gap-6 *:min-w-0 lg:grid-cols-[1fr_400px]">
        <Card className="p-5">
          <Field label="Catatan dan ketentuan" hint="Tampil di bawah tabel RAB, misalnya masa berlaku penawaran atau cara pembayaran.">
            <Textarea rows={6} value={meta.notes} onChange={(e) => setM("notes", e.target.value)} />
          </Field>
        </Card>
        <Card className="p-5 text-sm">
          <dl className="space-y-2">
            <div className="flex justify-between"><dt className="text-slate-600">Jumlah</dt><dd className="tabular">{money(totals.subtotal)}</dd></div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-600">Diskon (Rp)</dt>
              <dd className="w-40 rounded-ctl border border-line"><NumberInput aria-label="Diskon dalam rupiah" value={meta.discountAmount} onChange={(v) => setM("discountAmount", v)} /></dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-600">PPN (%)</dt>
              <dd className="w-40 rounded-ctl border border-line"><NumberInput aria-label="PPN dalam persen" decimals={2} value={meta.taxPercent} onChange={(v) => setM("taxPercent", v)} /></dd>
            </div>
            <div className="flex justify-between"><dt className="text-slate-600">PPN</dt><dd className="tabular">{money(totals.tax)}</dd></div>
          </dl>
          <div className="mt-4 border-t border-line pt-4">
            <p className="font-semibold text-slate-700">Total RAB</p>
            <AnimatedRupiah value={totals.total} className="mt-1 block text-3xl font-semibold tracking-tight text-brand-700 tabular" />
            <DimLine className="mt-2" />
            <p className="mt-2 text-xs italic leading-snug text-slate-600">Terbilang: {terbilang(totals.total)}</p>
          </div>
        </Card>
      </div>

      <SaveBar
        total={totals.total}
        totalLabel="Total RAB"
        printHref={`/print/rab/${projectId}`}
        dirty={dirty}
        msg={msg}
        pending={pending}
        onSave={save}
        saveLabel="Simpan RAB"
      />
    </div>
  );
}
