"use server";

import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { extractRab, type RabExtraction } from "@/lib/ai/extract-rab";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
const MAX_BYTES = 10 * 1024 * 1024;

// Batas sederhana per perusahaan agar biaya API tidak lepas kendali (per proses server).
const LIMIT_PER_HOUR = 30;
const usage = new Map<string, number[]>();
function allow(companyId: string) {
  const now = Date.now();
  const recent = (usage.get(companyId) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.length >= LIMIT_PER_HOUR) return false;
  usage.set(companyId, [...recent, now]);
  return true;
}

export type ImportState =
  | { ok: true; data: RabExtraction; meta: { model: string; ms: number; inputTokens?: number; outputTokens?: number } }
  | { ok: false; error: string };

/** Membaca dokumen dan mengembalikan draf. Tidak menyimpan apa pun: pengguna meninjau dulu di editor. */
export async function importRabFromFile(projectId: string, form: FormData): Promise<ImportState> {
  const { companyId } = await requireSession();

  const project = await db.project.findFirst({ where: { id: projectId, companyId }, select: { id: true } });
  if (!project) return { ok: false, error: "Proyek tidak ditemukan." };

  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Pilih file foto atau PDF terlebih dulu." };
  if (!ACCEPTED.includes(file.type)) return { ok: false, error: "Format tidak didukung. Gunakan JPG, PNG, WEBP, atau PDF." };
  if (file.size > MAX_BYTES) return { ok: false, error: "File terlalu besar. Maksimal 10 MB." };

  if (!allow(companyId)) return { ok: false, error: `Batas ${LIMIT_PER_HOUR} impor per jam tercapai. Coba lagi nanti.` };

  const res = await extractRab({ bytes: Buffer.from(await file.arrayBuffer()), mime: file.type });
  if (!res.ok) return res;

  console.info(
    `[importRab] company=${companyId} model=${res.meta.model} ms=${res.meta.ms} in=${res.meta.inputTokens ?? "?"} out=${res.meta.outputTokens ?? "?"} items=${res.data.sections.reduce((n, s) => n + s.items.length, 0)}`,
  );

  if (!res.data.isRab) return { ok: false, error: "Dokumen ini tidak tampak seperti RAB, penawaran, atau daftar pekerjaan." };
  if (res.data.sections.length === 0) return { ok: false, error: "Tidak ada baris pekerjaan yang terbaca. Coba foto yang lebih jelas dan tegak lurus." };

  return res;
}
