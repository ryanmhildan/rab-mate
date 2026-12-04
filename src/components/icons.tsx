import type { SVGProps } from "react";

/*
 * Set ikon kecil milik sendiri: garis 1.75, ujung persegi dan sudut runcing
 * agar senada dengan karakter "kokoh" (bukan gaya garis bulat bawaan library).
 * Hanya ikon yang relevan dengan aksi: tambah, hapus, urut, cetak, menu, tutup.
 */
type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
  "aria-hidden": true,
  ...p,
});

export const IconPlus = (p: P) => (
  <svg {...base(p)}>
    <path d="M8 3v10M3 8h10" />
  </svg>
);
export const IconClose = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
);
export const IconUp = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 10l4-4 4 4" />
  </svg>
);
export const IconDown = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 6l4 4 4-4" />
  </svg>
);
export const IconPrint = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 6V2h8v4M4 12H2V6h12v6h-2M4 9h8v5H4z" />
  </svg>
);
export const IconMenu = (p: P) => (
  <svg {...base(p)} width={20} height={20}>
    <path d="M2 4h12M2 8h12M2 12h12" />
  </svg>
);
export const IconTrash = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 4h10M6 4V2h4v2M4 4l1 10h6l1-10" />
  </svg>
);
export const IconCheck = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 8.5l3 3 7-7" />
  </svg>
);
export const IconScan = (p: P) => (
  <svg {...base(p)}>
    <path d="M2 5V2h3M11 2h3v3M14 11v3h-3M5 14H2v-3M5 6h6M5 8h6M5 10h4" />
  </svg>
);
