"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";

export type FormState = { ok?: boolean; error?: string } | undefined;

const companySchema = z.object({
  name: z.string().trim().min(2, "Nama perusahaan wajib diisi"),
  docCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9-]{1,10}$/, "Kode dokumen 1-10 huruf/angka"),
  address: z.string().trim(),
  city: z.string().trim(),
  phone: z.string().trim(),
  email: z.string().trim(),
  website: z.string().trim(),
  npwp: z.string().trim(),
  bankName: z.string().trim(),
  bankAccount: z.string().trim(),
  bankHolder: z.string().trim(),
  signerName: z.string().trim(),
  signerTitle: z.string().trim(),
  defaultTaxPercent: z.coerce.number().min(0).max(100),
  kopMode: z.enum(["GENERATED", "IMAGE"]),
});

export async function updateCompany(_: FormState, formData: FormData): Promise<FormState> {
  const { companyId } = await requireSession();
  const parsed = companySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  await db.company.update({ where: { id: companyId }, data: parsed.data });
  revalidatePath("/app", "layout");
  return { ok: true };
}

const KINDS = {
  kop: "kopImageId",
  logo: "logoImageId",
  stamp: "stampImageId",
  signature: "signatureImageId",
} as const;
export type AssetKind = keyof typeof KINDS;

const MAX_BYTES = 2 * 1024 * 1024;
const MIMES = ["image/png", "image/jpeg", "image/webp"];

export async function uploadAsset(kind: AssetKind, _: FormState, formData: FormData): Promise<FormState> {
  const { companyId, company } = await requireSession();
  const field = KINDS[kind];
  if (!field) return { error: "Jenis gambar tidak dikenal" };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Pilih file gambar dulu" };
  if (!MIMES.includes(file.type)) return { error: "Format harus PNG, JPG, atau WEBP" };
  if (file.size > MAX_BYTES) return { error: "Ukuran maksimal 2 MB" };

  const data = new Uint8Array(await file.arrayBuffer());
  const oldId = company[field];

  await db.$transaction(async (tx) => {
    const asset = await tx.asset.create({ data: { companyId, mime: file.type, data } });
    await tx.company.update({
      where: { id: companyId },
      data: { [field]: asset.id, ...(kind === "kop" ? { kopMode: "IMAGE" as const } : {}) },
    });
    if (oldId) await tx.asset.deleteMany({ where: { id: oldId, companyId } });
  });

  revalidatePath("/app/settings");
  return { ok: true };
}

export async function removeAsset(kind: AssetKind) {
  const { companyId, company } = await requireSession();
  const field = KINDS[kind];
  if (!field) return;
  const oldId = company[field];
  await db.company.update({
    where: { id: companyId },
    data: { [field]: null, ...(kind === "kop" ? { kopMode: "GENERATED" as const } : {}) },
  });
  if (oldId) await db.asset.deleteMany({ where: { id: oldId, companyId } });
  revalidatePath("/app/settings");
}
