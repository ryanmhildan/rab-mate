"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";

export type ClientState = { error?: string; ok?: boolean } | undefined;

const clientSchema = z.object({
  name: z.string().trim().min(2, "Nama klien wajib diisi"),
  contactPerson: z.string().trim(),
  contactTitle: z.string().trim(),
  address: z.string().trim(),
  phone: z.string().trim(),
  email: z.string().trim(),
});

export async function saveClient(id: string | null, _: ClientState, formData: FormData): Promise<ClientState> {
  const { companyId } = await requireSession();
  const parsed = clientSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  if (id) {
    const res = await db.client.updateMany({ where: { id, companyId }, data: parsed.data });
    if (res.count === 0) return { error: "Klien tidak ditemukan" };
  } else {
    await db.client.create({ data: { ...parsed.data, companyId } });
  }
  revalidatePath("/app/clients");
  redirect("/app/clients");
}

export async function deleteClient(id: string) {
  const { companyId } = await requireSession();
  await db.client.deleteMany({ where: { id, companyId } });
  revalidatePath("/app/clients");
  redirect("/app/clients");
}
