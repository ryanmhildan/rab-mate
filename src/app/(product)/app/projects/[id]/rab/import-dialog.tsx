"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { IconButton } from "@/components/editor-kit";
import { IconClose, IconScan } from "@/components/icons";
import { Button, cn } from "@/components/ui";
import { lineTotal } from "@/lib/calc";
import { money } from "@/lib/format";
import { importRabFromFile, type ImportState } from "./import-action";

export type ImportedSection = { name: string; items: { description: string; volume: number; unit: string; unitPrice: number; uncertain: boolean }[] };

const ACCEPT = "image/jpeg,image/png,image/webp,application/pdf";
const MAX_SIDE = 2400;

/** Foto ponsel bisa 5-10 MB; perkecil ke sisi terpanjang 2400 px agar unggah cepat dan token lebih hemat. */
async function shrinkImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 2_000_000) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.88));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, ".jpg"), { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

export function ImportRabButton({
  projectId,
  hasItems,
  onApply,
  className,
}: {
  projectId: string;
  hasItems: boolean;
  onApply: (sections: ImportedSection[], mode: "append" | "replace") => void;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<ImportState | null>(null);
  const [dragging, setDragging] = useState(false);
  const [pending, start] = useTransition();

  useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);

  function reset() {
    setFile(null);
    setPreview(null);
    setResult(null);
    if (input.current) input.current.value = "";
  }
  function open() {
    reset();
    dialog.current?.showModal();
  }
  function close() {
    if (pending) return;
    dialog.current?.close();
  }
  function pick(f: File | undefined) {
    if (!f) return;
    setResult(null);
    setFile(f);
    setPreview(f.type.startsWith("image/") ? URL.createObjectURL(f) : null);
  }
  function read() {
    if (!file) return;
    start(async () => {
      const fd = new FormData();
      fd.set("file", await shrinkImage(file));
      try {
        setResult(await importRabFromFile(projectId, fd));
      } catch {
        setResult({ ok: false, error: "Unggahan gagal. Periksa koneksi lalu coba lagi." });
      }
    });
  }
  function apply(mode: "append" | "replace") {
    if (!result?.ok) return;
    onApply(result.data.sections, mode);
    dialog.current?.close();
  }

  const data = result?.ok ? result.data : null;
  const itemCount = data?.sections.reduce((n, s) => n + s.items.length, 0) ?? 0;
  const flagged = data?.sections.reduce((n, s) => n + s.items.filter((i) => i.uncertain).length, 0) ?? 0;
  const readTotal = data?.sections.reduce((sum, s) => sum + s.items.reduce((t, i) => t + lineTotal(i), 0), 0) ?? 0;
  const docTotal = data?.documentSubtotal ?? null;
  const totalMatches = docTotal !== null && Math.abs(readTotal - docTotal) <= Math.max(1, docTotal * 0.001);

  return (
    <>
      <Button type="button" variant="secondary" onClick={open} className={className}>
        <IconScan /> Impor dari foto/PDF
      </Button>

      <dialog
        ref={dialog}
        onCancel={(e) => pending && e.preventDefault()}
        onClick={(e) => e.target === dialog.current && close()}
        aria-labelledby="import-title"
        className="m-auto w-[min(760px,calc(100vw-24px))] max-h-[calc(100dvh-24px)] overflow-hidden rounded-[24px] border border-line bg-surface p-0 text-ink shadow-[0_30px_80px_-30px_rgb(15_23_42/0.6)] backdrop:bg-slate-900/50 backdrop:backdrop-blur-sm"
      >
        <div className="flex max-h-[calc(100dvh-24px)] flex-col">
          <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
            <div>
              <h2 id="import-title" className="text-lg font-semibold tracking-tight">
                Impor RAB <span className="font-serif font-normal italic text-slate-700">dari foto atau PDF</span>
              </h2>
              <p className="mt-0.5 text-sm text-slate-600">Penawaran lama, BoQ dari klien, atau nota toko. AI membaca tabelnya, Anda memeriksa sebelum disimpan.</p>
            </div>
            <IconButton label="Tutup" onClick={close} disabled={pending}><IconClose /></IconButton>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
            {!data && (
              <>
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    pick(e.dataTransfer.files[0]);
                  }}
                  className={cn(
                    "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors",
                    dragging ? "border-brand-500 bg-brand-50" : "border-slate-300 hover:border-brand-500 hover:bg-paper",
                    pending && "pointer-events-none opacity-60",
                  )}
                >
                  <input ref={input} type="file" accept={ACCEPT} className="sr-only" onChange={(e) => pick(e.target.files?.[0])} disabled={pending} />
                  {preview ? (
                    // eslint-disable-next-line @next/next/no-img-element -- pratinjau lokal dari blob URL
                    <img src={preview} alt="Pratinjau dokumen" className="max-h-56 rounded-lg border border-line object-contain" />
                  ) : (
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:text-[#93c5fd]">
                      <IconScan width={22} height={22} />
                    </span>
                  )}
                  {file ? (
                    <span className="text-sm">
                      <b className="font-semibold">{file.name}</b>
                      <span className="text-slate-600"> · {(file.size / 1024 / 1024).toFixed(1)} MB · ketuk untuk ganti</span>
                    </span>
                  ) : (
                    <span className="text-sm text-slate-600">
                      <b className="font-semibold text-ink">Pilih file</b> atau seret ke sini. JPG, PNG, WEBP, atau PDF, maks. 10 MB.
                    </span>
                  )}
                </label>

                {result && !result.ok && (
                  <p role="alert" className="mt-4 rounded-ctl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{result.error}</p>
                )}

                <p className="mt-4 text-xs leading-relaxed text-slate-600">
                  File dikirim ke Google Gemini untuk dibaca dan tidak disimpan di RAB Mate. Hasilnya masuk sebagai draf di editor; tidak ada yang tersimpan sebelum Anda menekan Simpan RAB.
                </p>
              </>
            )}

            {data && (
              <div className="space-y-5">
                <div className="grid gap-3 sm:grid-cols-3">
                  <Stat label="Terbaca" value={`${data.sections.length} kelompok, ${itemCount} item`} />
                  <Stat label="Perlu diperiksa" value={flagged === 0 ? "Tidak ada" : `${flagged} item`} tone={flagged ? "warn" : undefined} />
                  <Stat
                    label="Jumlah hasil baca"
                    value={`Rp ${money(readTotal)}`}
                    note={docTotal === null ? "Dokumen tidak mencantumkan jumlah" : totalMatches ? "Cocok dengan jumlah di dokumen" : `Dokumen: Rp ${money(docTotal)}`}
                    tone={docTotal !== null && !totalMatches ? "warn" : docTotal !== null ? "ok" : undefined}
                  />
                </div>

                {data.warnings.length > 0 && (
                  <ul className="list-disc space-y-1 rounded-2xl border border-amber-200 dark:border-white/10 bg-amber-50 py-3 pl-8 pr-4 text-sm text-amber-800">
                    {data.warnings.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                )}

                <div className="overflow-x-auto rounded-2xl border border-line">
                  <table className="w-full min-w-[560px] text-sm">
                    <thead className="bg-paper text-left text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-3 py-2">Uraian</th>
                        <th className="w-20 px-3 py-2 text-right">Volume</th>
                        <th className="w-16 px-3 py-2">Satuan</th>
                        <th className="w-32 px-3 py-2 text-right">Harga satuan</th>
                      </tr>
                    </thead>
                    {data.sections.map((s, si) => (
                      <tbody key={si}>
                        <tr className="border-t border-line bg-paper/60">
                          <th colSpan={4} className="px-3 py-1.5 text-left font-bold">{s.name}</th>
                        </tr>
                        {s.items.map((it, ii) => (
                          <tr key={ii} className={cn("border-t border-line/70", it.uncertain && "bg-amber-50")}>
                            <td className="px-3 py-1.5">
                              {it.description}
                              {it.uncertain && <span className="ml-2 rounded bg-amber-200/70 dark:bg-amber-400/20 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800">periksa</span>}
                            </td>
                            <td className="px-3 py-1.5 text-right tabular">{it.volume.toLocaleString("id-ID")}</td>
                            <td className="px-3 py-1.5">{it.unit}</td>
                            <td className="px-3 py-1.5 text-right tabular">{money(it.unitPrice)}</td>
                          </tr>
                        ))}
                      </tbody>
                    ))}
                  </table>
                </div>
                <p className="text-xs text-slate-600">
                  Dibaca oleh {result?.ok ? result.meta.model : ""} dalam {result?.ok ? (result.meta.ms / 1000).toFixed(1) : ""} detik. Baris berwarna kuning akan tetap ditandai di editor sampai Anda mengubahnya.
                </p>
              </div>
            )}
          </div>

          <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-3 sm:px-6">
            {!data ? (
              <>
                <Button type="button" variant="ghost" onClick={close} disabled={pending}>Batal</Button>
                <Button type="button" onClick={read} disabled={!file || pending} aria-live="polite">
                  {pending ? <><Spinner /> Membaca dokumen...</> : "Baca dokumen"}
                </Button>
              </>
            ) : (
              <>
                <Button type="button" variant="ghost" onClick={reset}>Pilih file lain</Button>
                {hasItems && <Button type="button" variant="secondary" onClick={() => apply("replace")}>Ganti isi RAB</Button>}
                <Button type="button" onClick={() => apply("append")}>{hasItems ? "Tambahkan ke RAB" : "Masukkan ke RAB"}</Button>
              </>
            )}
          </footer>
        </div>
      </dialog>
    </>
  );
}

function Stat({ label, value, note, tone }: { label: string; value: string; note?: string; tone?: "ok" | "warn" }) {
  return (
    <div className={cn("rounded-2xl border px-4 py-3", tone === "warn" ? "border-amber-200 bg-amber-50 dark:border-white/10" : tone === "ok" ? "border-emerald-200 bg-emerald-50 dark:border-white/10" : "border-line bg-paper")}>
      <p className="text-xs font-semibold text-slate-600">{label}</p>
      <p className="mt-0.5 font-semibold tabular">{value}</p>
      {note && <p className={cn("mt-0.5 text-xs", tone === "warn" ? "text-amber-800" : tone === "ok" ? "text-emerald-800" : "text-slate-600")}>{note}</p>}
    </div>
  );
}

function Spinner() {
  return <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" aria-hidden="true" />;
}
