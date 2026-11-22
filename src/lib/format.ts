const idr = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 3 });

export function rupiah(value: number) {
  return `Rp ${idr.format(Math.round(value))}`;
}

export function money(value: number) {
  return idr.format(Math.round(value));
}

export function qty(value: number) {
  return num.format(value);
}

const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export function tanggal(d: Date | string | null | undefined) {
  if (!d) return "-";
  const date = typeof d === "string" ? new Date(d) : d;
  return `${date.getDate()} ${BULAN[date.getMonth()]} ${date.getFullYear()}`;
}

export function toInputDate(d: Date | null | undefined) {
  if (!d) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const ROMAWI = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
export function bulanRomawi(d: Date) {
  return ROMAWI[d.getMonth()];
}

const SATUAN = ["", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh", "sebelas"];

function terbilangInt(n: number): string {
  if (n < 12) return SATUAN[n];
  if (n < 20) return `${terbilangInt(n - 10)} belas`;
  if (n < 100) return `${terbilangInt(Math.floor(n / 10))} puluh ${terbilangInt(n % 10)}`;
  if (n < 200) return `seratus ${terbilangInt(n - 100)}`;
  if (n < 1000) return `${terbilangInt(Math.floor(n / 100))} ratus ${terbilangInt(n % 100)}`;
  if (n < 2000) return `seribu ${terbilangInt(n - 1000)}`;
  if (n < 1e6) return `${terbilangInt(Math.floor(n / 1000))} ribu ${terbilangInt(n % 1000)}`;
  if (n < 1e9) return `${terbilangInt(Math.floor(n / 1e6))} juta ${terbilangInt(n % 1e6)}`;
  if (n < 1e12) return `${terbilangInt(Math.floor(n / 1e9))} miliar ${terbilangInt(n % 1e9)}`;
  return `${terbilangInt(Math.floor(n / 1e12))} triliun ${terbilangInt(n % 1e12)}`;
}

/** 1250000 -> "Satu Juta Dua Ratus Lima Puluh Ribu Rupiah" */
export function terbilang(value: number) {
  const n = Math.round(Math.abs(value));
  if (n === 0) return "Nol Rupiah";
  const words = terbilangInt(n).replace(/\s+/g, " ").trim();
  const titled = words.replace(/\b\w/g, (c) => c.toUpperCase());
  return `${value < 0 ? "Minus " : ""}${titled} Rupiah`;
}

const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
export function hari(d: Date) {
  return HARI[d.getDay()];
}
