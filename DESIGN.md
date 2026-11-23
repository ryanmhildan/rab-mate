# RAB Mate: arah desain

Tema "Biru glass modern", dipilih pengguna dari rekomendasi ui-ux-pro-max. Sumber lengkap: `design-system/rab-mate/MASTER.md`.

## Warna
- Latar `#F8FAFC` dengan gradasi biru lembut yang tetap di belakang (body), supaya kaca selalu punya sesuatu untuk di-blur.
- Utama biru `#2563EB` (skala `brand-*` di `globals.css`), teks `#0F172A`, teks sekunder slate-600.
- CTA oranye `#EA580C` dengan teks gelap `#0F172A` (5,0:1). Teks putih di atas oranye hanya 3,6:1, jadi tidak dipakai. Oranye hanya untuk ajakan utama di landing ("Coba gratis").

## Huruf
Plus Jakarta Sans 400 sampai 800. Dokumen cetak tetap Times (konvensi surat resmi).

## Komponen
- `.glass` dan `.glass-strong` (globals.css): putih transparan + blur 16 sampai 20px + garis putih tipis. Dipakai untuk kartu, nav, sidebar, dan panel. Ada fallback putih pekat bila browser tidak mendukung backdrop-filter.
- Sudut membulat: kontrol 10px, kartu 18 sampai 22px.
- Bilah simpan editor, panel login, toolbar cetak: gradasi biru 700 ke 900.

## Motion
Muncul bertahap saat di-scroll (Reveal), angka total bergulir, kartu naik 4px saat hover, penanda menu aktif bergeser. Semua berhenti di `prefers-reduced-motion`.
