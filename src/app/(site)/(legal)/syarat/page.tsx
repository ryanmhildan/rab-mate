import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL } from "@/lib/legal";
import { LegalDoc, type LegalSection } from "../legal-doc";

export const metadata: Metadata = {
  title: "Syarat Layanan",
  description: "Aturan pemakaian RAB Mate: akun, tanggung jawab atas dokumen, kop dan cap, serta batas tanggung jawab.",
};

const sections: LegalSection[] = [
  {
    id: "persetujuan",
    title: "Persetujuan",
    body: (
      <>
        <p>
          Syarat ini mengatur pemakaian RAB Mate yang dikelola oleh {LEGAL.operator}. Dengan membuat akun atau memakai layanan, Anda
          menyetujui syarat ini dan <Link href="/privasi">Kebijakan Privasi</Link>.
        </p>
        <p>
          Bila Anda mendaftar atas nama perusahaan, Anda menyatakan berwenang mengikat perusahaan tersebut pada syarat ini.
        </p>
      </>
    ),
  },
  {
    id: "layanan",
    title: "Layanan",
    body: (
      <p>
        RAB Mate adalah alat bantu untuk menyusun Rencana Anggaran Biaya, invoice, dan Berita Acara Serah Terima, lalu mencetaknya
        dengan kop, cap, dan tanda tangan perusahaan Anda. Kami bisa menambah, mengubah, atau menghentikan fitur. Perubahan yang
        mengurangi fungsi secara berarti akan kami umumkan lebih dulu.
      </p>
    ),
  },
  {
    id: "akun",
    title: "Akun",
    body: (
      <ul>
        <li>Anda harus berusia minimal 18 tahun dan mengisi data yang benar.</li>
        <li>Jaga kerahasiaan kata sandi. Aktivitas dari akun Anda dianggap dilakukan oleh Anda.</li>
        <li>Segera kabari kami bila Anda menduga akun Anda dipakai orang lain.</li>
      </ul>
    ),
  },
  {
    id: "dokumen",
    title: "Tanggung jawab atas dokumen",
    body: (
      <>
        <p>
          RAB Mate menghitung subtotal, diskon, PPN, total, dan terbilang dari angka yang Anda masukkan. Isi dokumen tetap tanggung
          jawab Anda, termasuk volume, harga satuan, tarif pajak, nomor dokumen, dan isi perjanjian dengan klien.
        </p>
        <p>
          Periksa setiap dokumen sebelum dikirim atau ditandatangani. RAB Mate bukan konsultan pajak, hukum, atau teknik, dan tidak
          menjamin dokumen Anda memenuhi ketentuan perpajakan atau kontrak tertentu.
        </p>
      </>
    ),
  },
  {
    id: "kop-cap",
    title: "Kop, cap, dan tanda tangan",
    body: (
      <>
        <p>Anda hanya boleh mengunggah kop, logo, cap, dan tanda tangan:</p>
        <ul>
          <li>milik perusahaan Anda sendiri, atau</li>
          <li>yang Anda punya izin tertulis untuk memakainya.</li>
        </ul>
        <p>
          Memakai identitas, cap, atau tanda tangan pihak lain tanpa hak dilarang dan dapat melanggar hukum pidana. Kami berhak
          menghapus konten semacam itu dan menutup akun yang memakainya.
        </p>
      </>
    ),
  },
  {
    id: "larangan",
    title: "Pemakaian yang dilarang",
    body: (
      <>
        <p>Anda tidak boleh memakai RAB Mate untuk:</p>
        <ul>
          <li>membuat dokumen palsu, tagihan fiktif, atau dokumen untuk menipu pihak lain;</li>
          <li>mencoba mengakses data perusahaan lain atau menembus pengamanan layanan;</li>
          <li>membebani layanan secara berlebihan, termasuk dengan skrip otomatis;</li>
          <li>menyimpan konten yang melanggar hukum atau hak pihak lain.</li>
        </ul>
      </>
    ),
  },
  {
    id: "data",
    title: "Data dan konten Anda",
    body: (
      <p>
        Data dan dokumen yang Anda buat tetap milik Anda. Anda memberi kami izin terbatas untuk menyimpan, memproses, dan
        menampilkannya hanya sejauh diperlukan untuk menjalankan layanan bagi Anda. Rincian pengelolaannya ada di{" "}
        <Link href="/privasi">Kebijakan Privasi</Link>.
      </p>
    ),
  },
  {
    id: "biaya",
    title: "Biaya",
    body: (
      <p>
        Saat ini RAB Mate dapat dipakai tanpa biaya. Bila kelak kami memperkenalkan paket berbayar, harga dan ketentuannya akan
        diumumkan lebih dulu, dan Anda tidak akan ditagih tanpa memilih paket tersebut sendiri.
      </p>
    ),
  },
  {
    id: "ketersediaan",
    title: "Ketersediaan dan cadangan",
    body: (
      <p>
        Kami berusaha menjaga layanan tetap tersedia, tetapi layanan diberikan sebagaimana adanya, tanpa jaminan bebas gangguan atau
        bebas kesalahan. Simpan salinan PDF dokumen penting Anda sendiri.
      </p>
    ),
  },
  {
    id: "batas",
    title: "Batas tanggung jawab",
    body: (
      <p>
        Sejauh diizinkan hukum, kami tidak bertanggung jawab atas kerugian tidak langsung, kehilangan keuntungan, atau sengketa antara
        Anda dan klien Anda yang timbul dari pemakaian layanan. Ketentuan ini tidak membatasi tanggung jawab yang menurut hukum
        tidak dapat dibatasi.
      </p>
    ),
  },
  {
    id: "pengakhiran",
    title: "Pengakhiran",
    body: (
      <p>
        Anda dapat berhenti memakai layanan kapan saja dan meminta akun dihapus lewat{" "}
        <a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a>. Kami dapat menangguhkan atau menutup akun yang melanggar
        syarat ini. Bila memungkinkan, kami memberi tahu lebih dulu dan memberi kesempatan untuk mengunduh dokumen Anda.
      </p>
    ),
  },
  {
    id: "hukum",
    title: "Hukum yang berlaku",
    body: (
      <p>
        Syarat ini tunduk pada hukum Republik Indonesia. Sengketa diselesaikan lebih dulu secara musyawarah. Bila dalam 30 hari tidak
        tercapai kesepakatan, sengketa diselesaikan melalui pengadilan negeri yang berwenang di Indonesia.
      </p>
    ),
  },
  {
    id: "perubahan",
    title: "Perubahan syarat",
    body: (
      <p>
        Kami dapat memperbarui syarat ini. Tanggal berlaku di atas ikut berubah, dan perubahan yang berdampak besar kami umumkan lewat
        email akun atau aplikasi sebelum berlaku. Bila Anda tetap memakai layanan setelah itu, Anda dianggap menyetujui versi baru.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDoc
      title="Syarat"
      accent="Layanan"
      intro={
        <p>
          Aturan main memakai RAB Mate, ditulis sesingkat mungkin. Intinya: dokumen dan datanya milik Anda, isinya tanggung jawab Anda,
          dan kop serta cap yang diunggah harus memang milik Anda.
        </p>
      }
      sections={sections}
      other={{ href: "/privasi", label: "Kebijakan Privasi" }}
    />
  );
}
