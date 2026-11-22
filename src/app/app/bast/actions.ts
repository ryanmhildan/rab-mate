"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { nextDocNumber } from "@/lib/numbering";
import { getProject } from "@/lib/queries";

export async function createBast(projectId: string) {
  const { companyId, company } = await requireSession();
  const project = await getProject(projectId, companyId);
  const date = new Date();

  const items =
    project.rab?.sections.flatMap((s) =>
      s.items.map((i) => ({ description: i.description, volume: i.volume, unit: i.unit, remark: "Selesai 100%" })),
    ) ?? [];

  const bast = await db.bast.create({
    data: {
      projectId,
      number: await nextDocNumber(companyId, company.docCode, "BAST", date),
      date,
      secondPartyName: project.client?.contactPerson ?? "",
      secondPartyTitle: project.client?.contactTitle ?? "",
      statement:
        `Pihak Pertama telah menyelesaikan pekerjaan ${project.name}` +
        (project.location ? ` di ${project.location}` : "") +
        ` dan menyerahkannya kepada Pihak Kedua, dan Pihak Kedua telah menerima hasil pekerjaan tersebut dalam keadaan baik dengan rincian sebagai berikut:`,
      notes: "Demikian Berita Acara Serah Terima ini dibuat dengan sebenarnya untuk dapat dipergunakan sebagaimana mestinya.",
      items: { create: items.map((it, i) => ({ ...it, order: i })) },
    },
  });
  revalidatePath(`/app/projects/${projectId}`);
  redirect(`/app/bast/${bast.id}`);
}

const saveSchema = z.object({
  number: z.string().trim().min(1, "Nomor BAST wajib diisi"),
  title: z.string().trim().min(1),
  date: z.string().min(1),
  secondPartyName: z.string().trim(),
  secondPartyTitle: z.string().trim(),
  progressPercent: z.number().min(0).max(100),
  statement: z.string(),
  notes: z.string(),
  items: z
    .array(
      z.object({
        description: z.string().trim().min(1, "Uraian item tidak boleh kosong"),
        volume: z.number().min(0),
        unit: z.string().trim().max(20),
        remark: z.string().trim(),
      }),
    )
    .max(500),
});

export type BastPayload = z.input<typeof saveSchema>;

export async function saveBast(id: string, payload: BastPayload): Promise<{ ok?: boolean; error?: string }> {
  const { companyId } = await requireSession();
  const parsed = saveSchema.safeParse(payload);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;

  const bast = await db.bast.findFirst({ where: { id, project: { companyId } }, select: { projectId: true } });
  if (!bast) return { error: "BAST tidak ditemukan" };

  await db.$transaction([
    db.bastItem.deleteMany({ where: { bastId: id } }),
    db.bast.update({
      where: { id },
      data: { ...d, date: new Date(d.date), items: { create: d.items.map((it, i) => ({ ...it, order: i })) } },
    }),
  ]);
  revalidatePath(`/app/projects/${bast.projectId}`);
  return { ok: true };
}

export async function deleteBast(id: string) {
  const { companyId } = await requireSession();
  const bast = await db.bast.findFirst({ where: { id, project: { companyId } }, select: { projectId: true } });
  if (!bast) return;
  await db.bast.delete({ where: { id } });
  revalidatePath(`/app/projects/${bast.projectId}`);
  redirect(`/app/projects/${bast.projectId}`);
}
