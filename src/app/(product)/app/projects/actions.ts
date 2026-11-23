"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { nextDocNumber } from "@/lib/numbering";

export type ProjectState = { error?: string } | undefined;

const optDate = z
  .string()
  .optional()
  .transform((v) => (v ? new Date(v) : null));

const projectSchema = z.object({
  name: z.string().trim().min(2, "Nama proyek wajib diisi"),
  clientId: z
    .string()
    .optional()
    .transform((v) => v || null),
  location: z.string().trim().default(""),
  description: z.string().trim().default(""),
  status: z.enum(["DRAFT", "BERJALAN", "SELESAI", "BATAL"]).default("DRAFT"),
  startDate: optDate,
  endDate: optDate,
});

async function assertClient(clientId: string | null, companyId: string) {
  if (!clientId) return true;
  return !!(await db.client.findFirst({ where: { id: clientId, companyId }, select: { id: true } }));
}

export async function createProject(_: ProjectState, formData: FormData): Promise<ProjectState> {
  const { companyId, company } = await requireSession();
  const parsed = projectSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (!(await assertClient(parsed.data.clientId, companyId))) return { error: "Klien tidak valid" };

  const number = await nextDocNumber(companyId, company.docCode, "RAB");
  const project = await db.project.create({
    data: {
      ...parsed.data,
      companyId,
      rab: {
        create: {
          number,
          title: "Rencana Anggaran Biaya",
          taxPercent: company.defaultTaxPercent,
          sections: { create: [{ order: 0, name: "Pekerjaan Persiapan" }] },
        },
      },
    },
  });
  revalidatePath("/app/projects");
  redirect(`/app/projects/${project.id}/rab`);
}

export async function updateProject(id: string, _: ProjectState, formData: FormData): Promise<ProjectState> {
  const { companyId } = await requireSession();
  const parsed = projectSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (!(await assertClient(parsed.data.clientId, companyId))) return { error: "Klien tidak valid" };

  const res = await db.project.updateMany({ where: { id, companyId }, data: parsed.data });
  if (res.count === 0) return { error: "Proyek tidak ditemukan" };
  revalidatePath(`/app/projects/${id}`);
  redirect(`/app/projects/${id}`);
}

export async function deleteProject(id: string) {
  const { companyId } = await requireSession();
  await db.project.deleteMany({ where: { id, companyId } });
  revalidatePath("/app/projects");
  redirect("/app/projects");
}
