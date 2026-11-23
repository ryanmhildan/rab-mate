"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { nextDocNumber } from "@/lib/numbering";
import { getProject, rabTotals } from "@/lib/queries";

export type CreateInvoiceState = { error?: string } | undefined;

const createSchema = z.object({
  mode: z.enum(["termin", "items", "blank"]),
  title: z.string().trim().default(""),
  percent: z.coerce.number().min(0.01, "Persentase termin harus > 0").max(100).optional(),
});

export async function createInvoice(projectId: string, _: CreateInvoiceState, formData: FormData): Promise<CreateInvoiceState> {
  const { companyId, company } = await requireSession();
  const parsed = createSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { mode, percent } = parsed.data;

  const project = await getProject(projectId, companyId);
  const rab = project.rab;
  const totals = rabTotals(rab);
  const taxPercent = rab ? rab.taxPercent : company.defaultTaxPercent;

  let title = parsed.data.title;
  let items: { description: string; qty: number; unit: string; unitPrice: number }[] = [];

  if (mode === "termin") {
    if (!percent) return { error: "Isi persentase termin" };
    if (totals.afterDiscount <= 0) return { error: "RAB masih kosong; isi RAB dulu sebelum membuat invoice termin" };
    const n = project.invoices.length + 1;
    title ||= `Tagihan Termin ${n} (${percent}%)`;
    items = [
      {
        description: `Pembayaran termin ${n} sebesar ${percent}% dari nilai pekerjaan ${project.name}`,
        qty: 1,
        unit: "ls",
        unitPrice: Math.round((totals.afterDiscount * percent) / 100),
      },
    ];
  } else if (mode === "items" && rab) {
    title ||= `Tagihan ${project.name}`;
    items = rab.sections.flatMap((s) =>
      s.items.map((i) => ({ description: i.description, qty: Number(i.volume), unit: i.unit, unitPrice: Number(i.unitPrice) })),
    );
  } else {
    title ||= `Tagihan ${project.name}`;
  }

  const date = new Date();
  const due = new Date(date);
  due.setDate(due.getDate() + 14);

  const invoice = await db.invoice.create({
    data: {
      projectId,
      number: await nextDocNumber(companyId, company.docCode, "INV", date),
      title,
      date,
      dueDate: due,
      taxPercent,
      // diskon RAB sudah diperhitungkan di termin; untuk salin-item, diskon ikut dibawa
      discountAmount: mode === "items" && rab ? rab.discountAmount : 0,
      items: { create: items.map((it, i) => ({ ...it, order: i })) },
    },
  });
  revalidatePath(`/app/projects/${projectId}`);
  redirect(`/app/invoices/${invoice.id}`);
}

const itemSchema = z.object({
  description: z.string().trim().min(1, "Uraian item tidak boleh kosong"),
  qty: z.number().min(0),
  unit: z.string().trim().max(20),
  unitPrice: z.number(),
});

const saveSchema = z.object({
  number: z.string().trim().min(1, "Nomor invoice wajib diisi"),
  title: z.string().trim(),
  date: z.string().min(1),
  dueDate: z.string(),
  status: z.enum(["DRAFT", "TERKIRIM", "LUNAS", "BATAL"]),
  discountAmount: z.number().min(0),
  taxPercent: z.number().min(0).max(100),
  notes: z.string(),
  items: z.array(itemSchema).max(500),
});

export type InvoicePayload = z.input<typeof saveSchema>;

export async function saveInvoice(id: string, payload: InvoicePayload): Promise<{ ok?: boolean; error?: string }> {
  const { companyId } = await requireSession();
  const parsed = saveSchema.safeParse(payload);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;

  const inv = await db.invoice.findFirst({ where: { id, project: { companyId } }, select: { id: true, projectId: true } });
  if (!inv) return { error: "Invoice tidak ditemukan" };

  await db.$transaction([
    db.invoiceItem.deleteMany({ where: { invoiceId: id } }),
    db.invoice.update({
      where: { id },
      data: {
        number: d.number,
        title: d.title,
        date: new Date(d.date),
        dueDate: d.dueDate ? new Date(d.dueDate) : null,
        status: d.status,
        discountAmount: d.discountAmount,
        taxPercent: d.taxPercent,
        notes: d.notes,
        items: { create: d.items.map((it, i) => ({ ...it, order: i })) },
      },
    }),
  ]);
  revalidatePath(`/app/projects/${inv.projectId}`);
  revalidatePath(`/app/invoices`);
  return { ok: true };
}

export async function deleteInvoice(id: string) {
  const { companyId } = await requireSession();
  const inv = await db.invoice.findFirst({ where: { id, project: { companyId } }, select: { projectId: true } });
  if (!inv) return;
  await db.invoice.delete({ where: { id } });
  revalidatePath(`/app/projects/${inv.projectId}`);
  redirect(`/app/projects/${inv.projectId}`);
}
