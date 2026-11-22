"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function PrintToolbar({ backHref, hasStamp, hasSignature }: { backHref: string; hasStamp: boolean; hasSignature: boolean }) {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const showStamp = params.get("cap") !== "0";
  const showSig = params.get("ttd") !== "0";

  const toggle = (key: "cap" | "ttd", on: boolean) => {
    const next = new URLSearchParams(params);
    if (on) next.delete(key);
    else next.set(key, "0");
    const qs = next.toString();
    router.replace(qs ? `${path}?${qs}` : path, { scroll: false });
  };

  return (
    <div className="no-print sticky top-0 z-10 border-b border-slate-200 bg-white/95 font-sans backdrop-blur">
      <div className="mx-auto flex max-w-[210mm] flex-wrap items-center gap-4 px-2 py-3 text-sm">
        <a href={backHref} className="text-slate-600 hover:text-brand-600">← Kembali</a>
        <label className={`flex items-center gap-1.5 ${hasStamp ? "" : "opacity-40"}`} title={hasStamp ? "" : "Unggah cap di Pengaturan"}>
          <input type="checkbox" checked={hasStamp && showStamp} disabled={!hasStamp} onChange={(e) => toggle("cap", e.target.checked)} />
          Cap
        </label>
        <label className={`flex items-center gap-1.5 ${hasSignature ? "" : "opacity-40"}`} title={hasSignature ? "" : "Unggah tanda tangan di Pengaturan"}>
          <input type="checkbox" checked={hasSignature && showSig} disabled={!hasSignature} onChange={(e) => toggle("ttd", e.target.checked)} />
          Tanda tangan
        </label>
        <span className="hidden text-xs text-slate-500 sm:inline">Pilih &ldquo;Simpan sebagai PDF&rdquo; di dialog cetak untuk mengunduh PDF.</span>
        <button
          onClick={() => window.print()}
          className="ml-auto rounded-lg bg-brand-600 px-4 py-2 font-medium text-white shadow-sm hover:bg-brand-700"
        >
          Cetak / Simpan PDF
        </button>
      </div>
    </div>
  );
}
