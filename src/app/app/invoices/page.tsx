import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Card, EmptyState, PageHeader } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { rupiah, tanggal } from "@/lib/format";
import { invoiceTotals } from "@/lib/queries";

export const metadata: Metadata = { title: "Invoice" };

export default async function InvoicesPage() {
  const { companyId } = await requireSession();
  const invoices = await db.invoice.findMany({
    where: { project: { companyId } },
    orderBy: { date: "desc" },
    include: { items: true, project: { select: { name: true, client: { select: { name: true } } } } },
  });
  const today = new Date();

  return (
    <>
      <PageHeader title="Invoice" subtitle="Semua tagihan dari seluruh proyek. Buat invoice baru dari halaman proyek." />
      {invoices.length === 0 ? (
        <EmptyState title="Belum ada invoice">Buka sebuah proyek, lalu klik &ldquo;Buat invoice&rdquo;.</EmptyState>
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200 text-left text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Nomor</th>
                <th className="px-4 py-3 font-medium">Proyek / klien</th>
                <th className="px-4 py-3 font-medium">Tanggal</th>
                <th className="px-4 py-3 font-medium">Jatuh tempo</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv) => {
                const overdue = inv.dueDate && inv.dueDate < today && (inv.status === "DRAFT" || inv.status === "TERKIRIM");
                return (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <Link href={`/app/invoices/${inv.id}`} className="font-medium hover:text-brand-600">{inv.number}</Link>
                      {inv.title && <div className="text-slate-500">{inv.title}</div>}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {inv.project.name}
                      {inv.project.client && <div className="text-slate-500">{inv.project.client.name}</div>}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{tanggal(inv.date)}</td>
                    <td className={overdue ? "px-4 py-3 font-medium text-red-600" : "px-4 py-3 text-slate-600"}>
                      {tanggal(inv.dueDate)}
                    </td>
                    <td className="px-4 py-3"><Badge value={inv.status} /></td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums">{rupiah(invoiceTotals(inv).total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}
    </>
  );
}
