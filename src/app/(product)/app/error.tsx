"use client";

import { Button, LinkButton } from "@/components/ui";

// Error state: menyebut apa yang gagal dan dua langkah berikutnya.
export default function AppError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert" className="rounded-card border border-red-200 bg-surface px-6 py-10">
      <h1 className="text-xl font-semibold tracking-tight">Halaman ini gagal dimuat</h1>
      <p className="mt-2 max-w-lg text-sm text-slate-700">
        Data tidak berhasil diambil dari server. Biasanya karena koneksi terputus atau database sedang tidak berjalan. Perubahan yang sudah
        disimpan sebelumnya tidak hilang.
      </p>
      {error.digest && <p className="mt-2 text-xs text-slate-600">Kode kesalahan: {error.digest}</p>}
      <div className="mt-6 flex flex-wrap gap-2">
        <Button onClick={reset}>Coba muat ulang</Button>
        <LinkButton href="/app" variant="secondary">Kembali ke ringkasan</LinkButton>
      </div>
    </div>
  );
}
