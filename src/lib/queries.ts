import "server-only";
import { notFound } from "next/navigation";
import { db } from "./db";
import { summarize } from "./calc";

/** Semua query dokumen wajib lewat companyId agar data antar-tenant tidak bocor. */

export async function getProject(id: string, companyId: string) {
  const project = await db.project.findFirst({
    where: { id, companyId },
    include: {
      client: true,
      rab: { include: { sections: { orderBy: { order: "asc" }, include: { items: { orderBy: { order: "asc" } } } } } },
      invoices: { orderBy: { date: "asc" }, include: { items: true } },
      basts: { orderBy: { date: "asc" } },
    },
  });
  if (!project) notFound();
  return project;
}

export type RabWithSections = NonNullable<Awaited<ReturnType<typeof getProject>>["rab"]>;

export function rabTotals(rab: RabWithSections | null) {
  if (!rab) return summarize([], 0, 0);
  const lines = rab.sections.flatMap((s) => s.items.map((i) => ({ volume: Number(i.volume), unitPrice: Number(i.unitPrice) })));
  return summarize(lines, Number(rab.discountAmount), Number(rab.taxPercent));
}

type InvoiceLike = {
  discountAmount: unknown;
  taxPercent: unknown;
  items: { qty: unknown; unitPrice: unknown }[];
};

export function invoiceTotals(inv: InvoiceLike) {
  const lines = inv.items.map((i) => ({ volume: Number(i.qty), unitPrice: Number(i.unitPrice) }));
  return summarize(lines, Number(inv.discountAmount), Number(inv.taxPercent));
}

export async function getInvoice(id: string, companyId: string) {
  const invoice = await db.invoice.findFirst({
    where: { id, project: { companyId } },
    include: { items: { orderBy: { order: "asc" } }, project: { include: { client: true } } },
  });
  if (!invoice) notFound();
  return invoice;
}

export async function getBast(id: string, companyId: string) {
  const bast = await db.bast.findFirst({
    where: { id, project: { companyId } },
    include: { items: { orderBy: { order: "asc" } }, project: { include: { client: true } } },
  });
  if (!bast) notFound();
  return bast;
}
