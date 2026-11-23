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
    <div className="no-print sticky top-0 z-10 bg-gradient-to-r from-brand-700 to-brand-900 font-sans text-white">
      <div className="mx-auto flex max-w-[210mm] flex-wrap items-center gap-x-5 gap-y-2 px-3 py-2.5 text-sm">
        <a href={backHref} className="inline-flex min-h-10 items-center font-semibold text-white/80 hover:text-white">
          ← Kembali ke editor
        </a>
        <label className={`flex min-h-10 items-center gap-2 ${hasStamp ? "" : "opacity-50"}`} title={hasStamp ? "" : "Unggah cap di Kop & cap perusahaan"}>
          <input type="checkbox" checked={hasStamp && showStamp} disabled={!hasStamp} onChange={(e) => toggle("cap", e.target.checked)} className="h-4 w-4" />
          Cap
        </label>
        <label className={`flex min-h-10 items-center gap-2 ${hasSignature ? "" : "opacity-50"}`} title={hasSignature ? "" : "Unggah tanda tangan di Kop & cap perusahaan"}>
          <input type="checkbox" checked={hasSignature && showSig} disabled={!hasSignature} onChange={(e) => toggle("ttd", e.target.checked)} className="h-4 w-4" />
          Tanda tangan
        </label>
        <span className="hidden text-xs text-white/70 lg:inline">Pilih &ldquo;Simpan sebagai PDF&rdquo; di dialog cetak untuk mengunduh PDF.</span>
        <button
          onClick={() => window.print()}
          className="ml-auto inline-flex min-h-10 items-center rounded-ctl bg-brand-600 px-4 font-semibold text-white hover:bg-brand-700 active:scale-[0.98]"
        >
          Cetak / Simpan PDF
        </button>
      </div>
    </div>
  );
}
