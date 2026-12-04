import type { Metadata } from "next";
import { LEGAL } from "@/lib/legal";
import { LegalDoc, type LegalSection } from "../legal-doc";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Data apa yang dikumpulkan RAB Mate, untuk apa dipakai, dan hak Anda atas data tersebut.",
};

const sections: LegalSection[] = [
  {
    id: "ruang-lingkup",
    title: "Ruang lingkup",
    body: (
      <>
        <p>
          Kebijakan ini berlaku untuk situs dan aplikasi RAB Mate yang dikelola oleh {LEGAL.operator}. Kebijakan ini disusun dengan
          mengacu pada Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi.
        </p>
        <p>
          Ada dua peran yang perlu dibedakan. Untuk data akun Anda, kami adalah <b>pengendali data</b>. Untuk data yang Anda masukkan
          tentang klien dan proyek Anda, perusahaan Anda yang menjadi pengendali, dan kami <b>memproses data itu atas nama Anda</b>{" "}
          hanya untuk menjalankan layanan.
        </p>
      </>
    ),
  },
  {
    id: "data",
    title: "Data yang kami kumpulkan",
    body: (
      <>
        <p>Kami hanya menyimpan data yang Anda isi sendiri:</p>
        <ul>
          <li><b>Akun:</b> nama, email, dan kata sandi. Kata sandi disimpan dalam bentuk hash bcrypt, bukan teks asli.</li>
          <li><b>Perusahaan:</b> nama, alamat, telepon, email, NPWP, rekening bank, nama dan jabatan penandatangan, serta kode dokumen.</li>
          <li><b>Gambar:</b> logo, kop surat, cap, dan tanda tangan yang Anda unggah.</li>
          <li><b>Klien:</b> nama, alamat, telepon, email, dan narahubung klien Anda.</li>
          <li><b>Dokumen:</b> proyek, RAB, invoice, dan BAST beserta item, harga, dan statusnya.</li>
        </ul>
        <p>
          Kami tidak memasang iklan, pelacak pihak ketiga, atau alat analitik. Kami tidak meminta data kartu pembayaran. File yang Anda impor lewat fitur AI tidak disimpan.
        </p>
      </>
    ),
  },
  {
    id: "penggunaan",
    title: "Untuk apa data dipakai",
    body: (
      <>
        <ul>
          <li>Membuat dan mengamankan akun Anda, serta menjaga Anda tetap masuk.</li>
          <li>Menyusun, menghitung, menomori, dan mencetak dokumen dengan identitas perusahaan Anda.</li>
          <li>Menjawab pertanyaan dan permintaan yang Anda kirim kepada kami.</li>
          <li>Mencegah penyalahgunaan dan memenuhi kewajiban hukum.</li>
        </ul>
        <p>
          Dasar pemrosesannya adalah pelaksanaan perjanjian layanan dengan Anda. Kami tidak menjual data Anda dan tidak memakainya
          untuk iklan.
        </p>
      </>
    ),
  },
  {
    id: "cookie",
    title: "Cookie dan penyimpanan di perangkat",
    body: (
      <>
        <p>RAB Mate hanya memakai dua hal yang memang diperlukan agar aplikasi berjalan:</p>
        <ul>
          <li>
            <b>Cookie sesi</b> <code>rabmate_session</code>, berisi token masuk yang ditandatangani. Cookie ini httpOnly, tidak bisa
            dibaca skrip, dan berakhir setelah 7 hari atau saat Anda keluar.
          </li>
          <li>
            <b>Pilihan tema</b> <code>rm-theme</code> di penyimpanan lokal browser, untuk mengingat mode terang atau gelap.
          </li>
        </ul>
        <p>Karena tidak ada cookie pelacakan, kami tidak menampilkan spanduk persetujuan cookie.</p>
      </>
    ),
  },
  {
    id: "akses",
    title: "Siapa yang bisa melihat data Anda",
    body: (
      <>
        <p>
          Data setiap perusahaan terpisah. Pengguna lain tidak bisa membuka proyek, dokumen, atau gambar perusahaan Anda; gambar
          kop, cap, dan tanda tangan hanya disajikan kepada anggota perusahaan yang sedang masuk.
        </p>
        <p>
          Data disimpan di server dan basis data yang kami sewa dari penyedia infrastruktur. Penyedia itu hanya menyimpan data atas
          perintah kami. Kami membuka data kepada pihak lain hanya bila diwajibkan oleh hukum atau perintah pengadilan.
        </p>
        <p>
          Bila Anda memakai fitur <b>Impor RAB dari foto/PDF</b>, file yang Anda pilih dikirim ke Google (Gemini API) untuk dibaca
          tabelnya. RAB Mate tidak menyimpan file tersebut; yang tersimpan hanya baris pekerjaan yang Anda periksa lalu simpan.
          Pemrosesan di sisi Google tunduk pada ketentuan Gemini API. Jangan unggah dokumen yang berisi data yang tidak boleh
          dibagikan kepada pihak ketiga.
        </p>
      </>
    ),
  },
  {
    id: "keamanan",
    title: "Keamanan",
    body: (
      <>
        <p>
          Kami memakai koneksi terenkripsi (HTTPS), hash kata sandi, cookie sesi yang ditandatangani, dan pemeriksaan kepemilikan
          perusahaan di setiap akses data. Tidak ada sistem yang bebas risiko sepenuhnya. Bila terjadi kegagalan pelindungan data
          yang menyangkut Anda, kami akan memberi tahu Anda paling lambat 3 x 24 jam setelah mengetahuinya, sesuai UU PDP.
        </p>
      </>
    ),
  },
  {
    id: "retensi",
    title: "Berapa lama data disimpan",
    body: (
      <p>
        Data disimpan selama akun Anda aktif. Bila Anda meminta akun dihapus, data akun, perusahaan, klien, dokumen, dan gambar
        dihapus dari basis data dalam 30 hari, kecuali yang wajib kami simpan lebih lama menurut hukum. Salinan cadangan ikut
        terhapus sesuai siklus pencadangan.
      </p>
    ),
  },
  {
    id: "hak",
    title: "Hak Anda",
    body: (
      <>
        <p>Sesuai UU PDP, Anda berhak untuk:</p>
        <ul>
          <li>mendapat informasi tentang pemrosesan data Anda;</li>
          <li>mengakses dan memperoleh salinan data Anda;</li>
          <li>memperbaiki data yang keliru, sebagian besar bisa langsung Anda ubah di aplikasi;</li>
          <li>meminta data Anda dihapus atau pemrosesannya dihentikan;</li>
          <li>menarik persetujuan dan mengajukan keberatan.</li>
        </ul>
        <p>
          Kirim permintaan ke <a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a> dari email akun Anda. Kami bisa meminta
          konfirmasi identitas sebelum memprosesnya.
        </p>
      </>
    ),
  },
  {
    id: "anak",
    title: "Pengguna di bawah umur",
    body: <p>RAB Mate ditujukan untuk pelaku usaha. Layanan ini tidak ditujukan untuk orang yang belum berusia 18 tahun.</p>,
  },
  {
    id: "perubahan",
    title: "Perubahan kebijakan",
    body: (
      <p>
        Bila kebijakan ini berubah, tanggal berlaku di atas ikut diperbarui. Untuk perubahan yang berdampak besar, kami memberi tahu
        lewat email akun atau pemberitahuan di aplikasi sebelum perubahan berlaku.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDoc
      title="Kebijakan"
      accent="Privasi"
      intro={
        <p>
          Dokumen proyek berisi harga, rekening, dan data klien Anda. Halaman ini menjelaskan apa yang kami simpan, untuk apa, dan
          bagaimana Anda mengendalikannya.
        </p>
      }
      sections={sections}
      other={{ href: "/syarat", label: "Syarat Layanan" }}
    />
  );
}
