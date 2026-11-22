import Link from "next/link";
import { LinkButton } from "@/components/ui";

const features = [
  {
    title: "RAB per kelompok pekerjaan",
    body: "Susun uraian, volume, satuan, dan harga satuan. Subtotal, diskon, PPN, dan terbilang dihitung otomatis.",
  },
  {
    title: "Invoice termin dari RAB",
    body: "Tagih DP 30%, termin 2, atau pelunasan langsung dari nilai RAB. Pantau berapa yang sudah ditagih dan dibayar.",
  },
  {
    title: "BAST siap tanda tangan",
    body: "Berita acara serah terima terisi otomatis dari item RAB, lengkap dengan data pihak pertama dan kedua.",
  },
  {
    title: "Kop, cap, dan tanda tangan Anda",
    body: "Unggah kop surat atau logo, cap perusahaan, dan tanda tangan. Semua dokumen tercetak dengan identitas Anda.",
  },
];

export default function Home() {
  return (
    <div className="bg-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="text-lg font-semibold tracking-tight">
          RAB<span className="text-brand-600">Mate</span>
        </span>
        <nav className="flex items-center gap-2">
          <Link href="/login" className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900">Masuk</Link>
          <LinkButton href="/register">Daftar gratis</LinkButton>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-12 md:pt-20">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
          RAB, invoice, dan BAST proyek Anda, dengan kop dan cap sendiri.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-600">
          Untuk kontraktor, interior, dan jasa teknik. Susun anggaran sekali, lalu terbitkan tagihan termin dan berita acara serah terima dari data yang sama.
        </p>
        <div className="mt-8 flex gap-3">
          <LinkButton href="/register" className="px-5 py-2.5 text-base">Mulai sekarang</LinkButton>
          <LinkButton href="/login" variant="secondary" className="px-5 py-2.5 text-base">Saya sudah punya akun</LinkButton>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title}>
              <h2 className="font-semibold text-slate-900">{f.title}</h2>
              <p className="mt-2 text-slate-600">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-6 py-8 text-sm text-slate-500">© {new Date().getFullYear()} RAB Mate</footer>
    </div>
  );
}
