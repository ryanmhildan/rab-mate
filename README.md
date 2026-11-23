# RAB Mate

SaaS untuk menyusun **RAB**, menerbitkan **Invoice** (termin) dan **BAST**, dengan **kop surat, cap, dan tanda tangan** milik masing-masing perusahaan.

## Fitur MVP

- Daftar/masuk; setiap akun punya satu perusahaan (tenant). Semua data terisolasi per perusahaan.
- **Kop & Cap Perusahaan**: data perusahaan, rekening, penandatangan, unggah logo / kop utuh / cap / tanda tangan (PNG/JPG/WEBP, maks 2 MB, disimpan di database).
- **Proyek → RAB**: kelompok pekerjaan (A, B, C…), item (uraian, volume, satuan, harga satuan), subtotal, diskon, PPN, terbilang.
- **Invoice** dari RAB: termin % (mis. DP 30%), salin semua item RAB, atau kosong. Status Draft/Terkirim/Lunas/Batal; ringkasan sudah ditagih dan sudah lunas per proyek.
- **BAST** dari RAB: pihak pertama (perusahaan) & pihak kedua (klien), item terisi dari RAB.
- **Cetak / PDF** A4 lewat browser (`/print/...`), cap dan tanda tangan bisa dinyalakan/dimatikan.
- Penomoran otomatis: `001/RAB/KODE/XI/2026`, `001/INV/...`, `001/BAST/...` (tetap bisa diedit).

## Stack

Next.js 16 (App Router, Server Actions) · TypeScript · Tailwind CSS 4 · Prisma 7 + PostgreSQL · sesi JWT (`jose`) di cookie httpOnly.

## Menjalankan lokal

```bash
cp .env.example .env      # isi SESSION_SECRET
npm install
npm run db:up             # Postgres 17 via Docker di port 5433
npx prisma migrate dev
npm run dev               # http://localhost:4280
```

## Struktur

```
prisma/schema.prisma        model data (Company, Asset, Client, Project, Rab, Invoice, Bast, ...)
src/lib/                    db, sesi, auth (requireSession), format Rupiah/terbilang, kalkulasi, penomoran
src/app/(auth)/             login & register
src/app/app/                dashboard, proyek + editor RAB, invoice, BAST, klien, pengaturan
src/app/print/              halaman cetak A4 (RAB, invoice, BAST)
src/components/doc/kop.tsx  kop surat & blok tanda tangan + cap
```

## Langkah berikutnya (belum dibuat)

- Paket langganan & payment gateway (Midtrans/Xendit), batas kuota per paket.
- Undang anggota tim (model `Membership` sudah mendukung banyak user per perusahaan).
- Penyimpanan gambar di object storage (S3/R2) bila ukuran data membesar.
- Ekspor PDF di server (mis. Playwright) untuk kirim invoice via email/WhatsApp.
- Master harga satuan / AHSP, duplikasi RAB, revisi RAB.
