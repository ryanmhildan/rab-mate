// Loading state: menyebut apa yang dimuat, kerangka mengikuti tata letak judul + daftar yang memang dipakai halaman.
export default function Loading() {
  return (
    <div role="status" aria-live="polite">
      <p className="sr-only">Memuat data perusahaan Anda...</p>
      <div className="mb-8 space-y-3" aria-hidden="true">
        <div className="h-4 w-40 animate-pulse rounded-[4px] bg-paper-deep" />
        <div className="h-9 w-72 max-w-full animate-pulse rounded-[4px] bg-paper-deep" />
      </div>
      <div className="space-y-2" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-16 animate-pulse rounded-card border border-line bg-surface" />
        ))}
      </div>
    </div>
  );
}
