import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Card, EmptyState, LinkButton, PageHeader } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { rupiah, tanggal } from "@/lib/format";
import { rabTotals } from "@/lib/queries";

export const metadata: Metadata = { title: "Proyek" };

export default async function ProjectsPage() {
  const { companyId } = await requireSession();
  const projects = await db.project.findMany({
    where: { companyId },
    orderBy: { updatedAt: "desc" },
    include: {
      client: { select: { name: true } },
      rab: { include: { sections: { include: { items: true } } } },
      _count: { select: { invoices: true, basts: true } },
    },
  });

  return (
    <>
      <PageHeader title="Proyek" subtitle="Setiap proyek punya satu RAB, lalu invoice dan BAST turunannya." actions={<LinkButton href="/app/projects/new">+ Proyek baru</LinkButton>} />
      {projects.length === 0 ? (
        <EmptyState title="Belum ada proyek">
          <LinkButton href="/app/projects/new" className="mt-3">Buat proyek pertama</LinkButton>
        </EmptyState>
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200 text-left text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Proyek</th>
                <th className="px-4 py-3 font-medium">Klien</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Nilai RAB</th>
                <th className="px-4 py-3 text-center font-medium">Invoice / BAST</th>
                <th className="px-4 py-3 font-medium">Diubah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projects.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <Link href={`/app/projects/${p.id}`} className="font-medium text-slate-900 hover:text-brand-600">
                      {p.name}
                    </Link>
                    {p.location && <div className="text-slate-500">{p.location}</div>}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{p.client?.name ?? "—"}</td>
                  <td className="px-4 py-3"><Badge value={p.status} /></td>
                  <td className="px-4 py-3 text-right font-medium tabular-nums">{rupiah(rabTotals(p.rab).total)}</td>
                  <td className="px-4 py-3 text-center text-slate-600">{p._count.invoices} / {p._count.basts}</td>
                  <td className="px-4 py-3 text-slate-500">{tanggal(p.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </>
  );
}
