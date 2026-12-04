<div align="center">

# RAB Mate

**RAB, invoice, dan BAST dalam satu alur, dengan kop dan cap perusahaan Anda sendiri.**

Aplikasi web untuk kontraktor dan jasa interior: susun Rencana Anggaran Biaya, tagih per termin, lalu serahkan pekerjaan dengan Berita Acara Serah Terima. Semuanya tercetak rapi di kertas A4 dengan identitas perusahaan masing-masing.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white)

[Tangkapan layar](#tangkapan-layar) · [Fitur](#fitur) · [Tech stack](#tech-stack) · [Memulai](#memulai) · [Arsitektur](#arsitektur) · [Roadmap](#roadmap)

<img src="docs/screenshots/landing.png" alt="Halaman depan RAB Mate" width="900" />

</div>

---

## Tentang

Banyak kontraktor kecil masih menyusun RAB di spreadsheet, lalu mengetik ulang angka yang sama untuk invoice dan BAST. Setiap salin-tempel membuka peluang salah hitung, dan setiap dokumen perlu kop, cap, serta tanda tangan yang ditempel manual.

RAB Mate membalik alurnya: **RAB adalah sumber data**. Invoice termin dan BAST diturunkan langsung dari RAB, sehingga volume, harga satuan, PPN, dan terbilang selalu konsisten. Setiap perusahaan mengunggah kop, logo, cap, dan tanda tangannya sekali, lalu semua dokumen tercetak dengan identitas itu.

> **Coba langsung:** jalankan secara lokal (lihat [Memulai](#memulai)), daftar akun, isi kop & cap, lalu buat proyek pertama. Halaman depan juga memuat demo RAB interaktif yang bisa dicoba tanpa akun.

## Tangkapan layar

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/dashboard.png" alt="Ringkasan tagihan" /><br /><b>Ringkasan</b> — total belum lunas lengkap dengan terbilang, proyek aktif, dan tagihan yang perlu ditindaklanjuti.</td>
    <td width="50%"><img src="docs/screenshots/rab-editor.png" alt="Editor RAB" /><br /><b>Editor RAB</b> — kelompok pekerjaan, item, volume, dan harga satuan; total dihitung ulang seketika.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/project.png" alt="Halaman proyek" /><br /><b>Proyek</b> — satu RAB, lalu invoice termin dan BAST yang diturunkan darinya.</td>
    <td width="50%"><img src="docs/screenshots/settings.png" alt="Pengaturan kop dan cap" /><br /><b>Kop &amp; cap</b> — data perusahaan, rekening, penandatangan, serta unggah logo, kop, cap, dan tanda tangan.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/invoice-print.png" alt="Cetak invoice" /><br /><b>Invoice A4</b> — siap cetak atau simpan sebagai PDF, dengan cap dan tanda tangan.</td>
    <td width="50%"><img src="docs/screenshots/bast-print.png" alt="Cetak BAST" /><br /><b>BAST A4</b> — pihak pertama dan kedua terisi otomatis dari data proyek.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/landing-dark.png" alt="Halaman depan mode gelap" /><br /><b>Mode gelap</b> — tema terang dan gelap, tersimpan per perangkat.</td>
    <td width="50%"><img src="docs/screenshots/rab-editor-dark.png" alt="Editor RAB mode gelap" /><br /><b>Editor RAB, mode gelap</b> — dokumen cetak tetap berlatar putih.</td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/features.png" alt="Bagian fitur di halaman depan" /><br /><b>Halaman depan</b> — fitur, alur kerja, pratinjau kop, dan FAQ.</td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/landing-mobile.png" alt="Halaman depan di ponsel" width="260" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/dashboard-mobile.png" alt="Ringkasan di ponsel" width="260" />
  <br />
  <sub>Tampilan ponsel: navigasi pindah ke bilah bawah.</sub>
</p>

## Fitur

### Dokumen

- **RAB bertingkat** — kelompok pekerjaan (A, B, C, ...) berisi item dengan uraian, volume, satuan, dan harga satuan. Subtotal, diskon, PPN, total, dan terbilang dihitung otomatis.
- **Invoice per termin** — buat dari persentase RAB (mis. DP 30%), salin semua item RAB, atau mulai kosong. Status Draft, Terkirim, Lunas, dan Batal, dengan ringkasan sudah ditagih dan sudah lunas per proyek.
- **BAST** — berita acara serah terima dengan pihak pertama (perusahaan) dan pihak kedua (klien); item terisi dari RAB.
- **Penomoran otomatis** — format `001/RAB/KODE/XI/2026`, `001/INV/...`, `001/BAST/...`, tetap bisa diedit.

### Impor RAB dengan AI

- **Foto atau PDF jadi RAB** — unggah penawaran lama, BoQ dari klien, atau nota toko bangunan. Gemini membaca tabelnya menjadi kelompok dan item.
- **Keluaran terstruktur yang divalidasi** — model diminta JSON sesuai skema Zod, lalu hasilnya divalidasi ulang di server sebelum dipakai.
- **Manusia tetap memutuskan** — hasil tampil sebagai pratinjau, masuk ke editor sebagai draf, dan baris yang kurang yakin ditandai kuning sampai diperiksa. Tidak ada yang tersimpan sebelum pengguna menekan Simpan RAB.
- **Cek silang otomatis** — jumlah hasil baca dibandingkan dengan jumlah yang tercetak di dokumen.
- **Hemat biaya** — foto diperkecil di browser sebelum diunggah, ada batas impor per jam per perusahaan, dan setiap panggilan mencatat model, latensi, serta jumlah token.

### Identitas perusahaan

- **Kop surat sendiri** — pakai kop utuh berupa gambar, atau susun dari logo dan data perusahaan.
- **Cap dan tanda tangan** — diunggah sekali (PNG, JPG, atau WEBP, maks. 2 MB), bisa dinyalakan atau dimatikan saat mencetak.
- **Rekening dan penandatangan** — tampil otomatis di invoice dan blok tanda tangan.

### Cetak

- **A4 siap PDF** — halaman cetak khusus untuk RAB, invoice, dan BAST, lewat dialog cetak browser.
- **Selalu terang** — dokumen tetap hitam di atas putih walau aplikasi dalam mode gelap.

### Pengalaman pakai

- **Multi-tenant** — setiap akun terikat ke satu perusahaan; semua data terisolasi per perusahaan.
- **Simpan dengan aman** — bilah simpan melayang menampilkan total dan status, dan browser memperingatkan bila ada perubahan belum disimpan.
- **Responsif** — navigasi atas di desktop, bilah bawah di ponsel, target sentuh minimal 44 px.
- **Mode terang dan gelap** — tanpa kedip saat memuat halaman, mengikuti preferensi sistem pada kunjungan pertama.

## Tech stack

| Lapisan | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Actions, `proxy.ts`) |
| UI | React 19, Tailwind CSS 4, Motion |
| Bahasa | TypeScript 5 |
| Database | PostgreSQL 17 (Docker), Prisma 7 dengan `@prisma/adapter-pg` |
| Autentikasi | Sesi JWT (`jose`) di cookie httpOnly, kata sandi `bcryptjs` |
| Validasi | Zod 4 |
| AI | Google Gemini (`@google/genai`), keluaran JSON terstruktur |
| Penyimpanan berkas | Kolom `Bytes` di Postgres, disajikan lewat `/api/assets/[id]` |

## Memulai

### Prasyarat

- Node.js 20 atau lebih baru
- Docker (untuk PostgreSQL lokal)

### Instalasi

```bash
# 1. Kloning repositori
git clone https://github.com/ryanmhildan/rab-mate.git
cd rab-mate

# 2. Siapkan variabel lingkungan, lalu isi SESSION_SECRET
cp .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Opsional: isi GEMINI_API_KEY untuk fitur impor RAB dari foto/PDF

# 3. Pasang dependensi (otomatis menjalankan prisma generate)
npm install

# 4. Jalankan PostgreSQL 17 di port 5433
npm run db:up

# 5. Terapkan migrasi database
npx prisma migrate dev

# 6. Jalankan server pengembangan
npm run dev
```

Buka [http://localhost:4280](http://localhost:4280), daftar akun, lalu lengkapi **Kop & cap** sebelum membuat proyek.

### Script

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan di port 4280 |
| `npm run build` | Build produksi |
| `npm run start` | Jalankan hasil build di port 4280 |
| `npm run lint` | Pemeriksaan ESLint |
| `npm run typecheck` | Pemeriksaan tipe TypeScript |
| `npm run db:up` | Nyalakan container PostgreSQL |
| `npm run db:migrate` | Buat dan terapkan migrasi Prisma |

## Arsitektur

```
rab-mate/
├── prisma/
│   └── schema.prisma          # Company, Asset, Client, Project, Rab, Invoice, Bast, ...
├── src/
│   ├── proxy.ts               # Penjaga rute: /app dan /print wajib masuk
│   ├── app/
│   │   ├── (site)/            # Halaman depan, demo RAB, pratinjau kop
│   │   ├── (product)/
│   │   │   ├── (auth)/        # Masuk dan daftar
│   │   │   ├── app/           # Ringkasan, proyek + editor RAB, invoice, BAST, klien, kop & cap
│   │   │   └── print/         # Halaman cetak A4 untuk RAB, invoice, BAST
│   │   └── api/assets/[id]/   # Menyajikan logo, kop, cap, tanda tangan
│   ├── components/
│   │   ├── doc/kop.tsx        # Kop surat dan blok tanda tangan + cap
│   │   ├── editor-kit.tsx     # Bilah simpan, tombol ikon, penjaga perubahan
│   │   └── ui/                # Navbar, hero, komponen dasar
│   └── lib/
│       ├── ai/extract-rab.ts  # Ekstraksi RAB dari foto/PDF dengan Gemini
│       ├── auth.ts            # requireSession
│       ├── calc.ts            # Subtotal, diskon, PPN, total
│       ├── format.ts          # Rupiah, tanggal, terbilang
│       └── numbering.ts       # Penomoran dokumen per perusahaan
└── docker-compose.yml         # PostgreSQL 17 di port 5433
```

### Keputusan desain

- **RAB sebagai satu sumber data.** Invoice dan BAST menyalin item dari RAB saat dibuat, lalu bisa diedit sendiri. Revisi RAB tidak mengubah dokumen yang sudah terbit.
- **Uang disimpan sebagai angka desimal, dihitung di satu tempat.** Semua total lewat `src/lib/calc.ts`, sehingga layar dan dokumen cetak tidak pernah berbeda.
- **Server Actions, tanpa REST API.** Mutasi berjalan di server dan selalu memeriksa `companyId` dari sesi, bukan dari input.
- **Gambar di database.** Untuk MVP, kop dan cap disimpan sebagai `Bytes` agar deploy cukup satu Postgres. Pindah ke object storage tercatat di roadmap.
- **AI sebagai pembuat draf, bukan penentu.** Impor tidak pernah menulis ke database. Hasilnya masuk ke state editor, sehingga validasi, penyimpanan, dan peringatan perubahan yang sudah ada ikut berlaku.
- **Cetak lewat browser.** Halaman `/print/...` memakai CSS `@page A4`, jadi hasil "Simpan sebagai PDF" sama persis dengan yang dicetak.

> **Catatan:** proyek ini memakai Next.js 16 yang punya perubahan besar dibanding versi sebelumnya (mis. `middleware.ts` menjadi `proxy.ts`, `params` asinkron). Baca dokumentasi di `node_modules/next/dist/docs/` sebelum mengubah kode.

## Roadmap

- [x] RAB bertingkat dengan PPN, diskon, dan terbilang
- [x] Invoice termin dan BAST yang diturunkan dari RAB
- [x] Kop, logo, cap, dan tanda tangan per perusahaan
- [x] Cetak A4 siap PDF
- [x] Mode terang dan gelap, tampilan ponsel
- [ ] Paket langganan dan payment gateway (Midtrans / Xendit)
- [ ] Undang anggota tim ke satu perusahaan
- [x] Impor RAB dari foto/PDF dengan Gemini
- [ ] Set evaluasi akurasi ekstraksi impor RAB
- [ ] RAG: saran harga satuan dari AHSP dengan pgvector
- [ ] Ekspor PDF di server dan kirim invoice lewat email
- [ ] Master harga satuan dan AHSP, duplikasi serta revisi RAB
- [ ] Penyimpanan gambar di object storage (S3 / R2)
- [x] Halaman Kebijakan Privasi dan Syarat Layanan
