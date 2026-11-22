"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";

const itemSchema = z.object({
  description: z.string().trim().min(1, "Uraian item tidak boleh kosong"),
  volume: z.number().min(0),
  unit: z.string().trim().max(20),
  unitPrice: z.number().min(0),
});

const rabSchema = z.object({
  number: z.string().trim().min(1, "Nomor RAB wajib diisi"),
  title: z.string().trim().min(1),
  date: z.string().min(1),
  discountAmount: z.number().min(0),
  taxPercent: z.number().min(0).max(100),
  notes: z.string(),
  sections: z
    .array(z.object({ name: z.string().trim().min(1, "Nama kelompok pekerjaan wajib diisi"), items: z.array(itemSchema) }))
    .max(100),
});

export type RabPayload = z.input<typeof rabSchema>;

export async function saveRab(projectId: string, payload: RabPayload): Promise<{ ok?: boolean; error?: string }> {
  const { companyId } = await requireSession();
  const parsed = rabSchema.safeParse(payload);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const data = parsed.data;

  const rab = await db.rab.findFirst({ where: { projectId, project: { companyId } }, select: { id: true } });
  if (!rab) return { error: "RAB tidak ditemukan" };

  await db.$transaction(async (tx) => {
    await tx.rab.update({
      where: { id: rab.id },
      data: {
        number: data.number,
        title: data.title,
        date: new Date(data.date),
        discountAmount: data.discountAmount,
        taxPercent: data.taxPercent,
        notes: data.notes,
      },
    });
    // Ganti seluruh isi: sederhana dan konsisten untuk dokumen yang diedit sebagai satu kesatuan.
    await tx.rabSection.deleteMany({ where: { rabId: rab.id } });
    for (const [si, s] of data.sections.entries()) {
      await tx.rabSection.create({
        data: {
          rabId: rab.id,
          order: si,
          name: s.name,
          items: { create: s.items.map((it, ii) => ({ ...it, order: ii })) },
        },
      });
    }
    await tx.project.update({ where: { id: projectId }, data: { updatedAt: new Date() } });
  });

  revalidatePath(`/app/projects/${projectId}`, "layout");
  return { ok: true };
}
