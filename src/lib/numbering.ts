import "server-only";
import { db } from "./db";
import { bulanRomawi } from "./format";

export type DocType = "RAB" | "INV" | "BAST";

/** Format: 001/RAB/KODE/XI/2026 — urut per perusahaan per tahun. Nomor tetap bisa diedit user. */
export async function nextDocNumber(companyId: string, docCode: string, type: DocType, date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 1);
  const end = new Date(date.getFullYear() + 1, 0, 1);
  const where = { project: { companyId }, date: { gte: start, lt: end } };

  const count =
    type === "RAB"
      ? await db.rab.count({ where })
      : type === "INV"
        ? await db.invoice.count({ where })
        : await db.bast.count({ where });

  const seq = String(count + 1).padStart(3, "0");
  const code = (docCode || "PT").toUpperCase().replace(/[^A-Z0-9-]/g, "");
  return `${seq}/${type}/${code}/${bulanRomawi(date)}/${date.getFullYear()}`;
}
