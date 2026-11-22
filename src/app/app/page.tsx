import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Card, LinkButton, PageHeader } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { rupiah, tanggal } from "@/lib/format";
import { invoiceTotals, rabTotals } from "@/lib/queries";

export const metadata: Metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const { companyId, company, user } = await requireSession();
  const [projects, invoices] = await Promise.all([
    db.project.findMany({
      where: { companyId },
      orderBy: { updatedAt: "desc" },
      include: { client: { select: { name: true } }, rab: { include: { sections: { include: { items: true } } } } },
    }),
    db.invoice.findMany({ where: { project: { companyId }, status: { not: "BATAL" } }, include: { items: true } }),
  ]);

  const contract = projects.filter((p) => p.status !== "BATAL").reduce((s, p) => s + rabTotals(p.rab).total, 0);
  const inv = invoices.map((i) => ({ status: i.status, total: invoiceTotals(i).total }));
  const outstanding = inv.filter((i) => i.status !== "LUNAS").reduce((s, i) => s + i.total, 0);
  const paid = inv.filter((i) => i.status === "LUNAS").reduce((s, i) => s + i.total, 0);

  const setupMissing = [
    !company.address && "alamat",
    !company.logoImageId && !company.kopImageId && "logo/kop",
    !company.stampImageId && "cap",
    !company.signatureImageId && "tanda tangan",
  ].filter(Boolean);

  return (
    <>
      <PageHeader title={`Halo, ${user.name.split(" ")[0]}`} subtitle={company.name} actions={<LinkButton href="/app/projects/new">+ Proyek baru</LinkButton>} />

      {setupMissing.length > 0 && (
        <Link href="/app/settings" className="mb-6 block rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200 hover:bg-amber-100">
          Lengkapi identitas perusahaan agar dokumen siap cetak: {setupMissing.join(", ")} belum diisi. →
        </Link>
      )}

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Proyek aktif" value={String(projects.filter((p) => p.status === "BERJALAN" || p.status === "DRAFT").length)} />
        <Stat label="Total nilai RAB" value={rupiah(contract)} />
        <Stat label="Tagihan belum lunas" value={rupiah(outstanding)} />
        <Stat label="Sudah diterima" value={rupiah(paid)} />
      </div>

      <h2 className="mb-3 font-semibold">Proyek terbaru</h2>
      {projects.length === 0 ? (
        <Card className="p-8 text-center text-sm text-slate-500">
          Belum ada proyek. <Link href="/app/projects/new" className="font-medium text-brand-600">Buat proyek pertama</Link> untuk mulai menyusun RAB.
        </Card>
      ) : (
        <Card className="divide-y divide-slate-100">
          {projects.slice(0, 6).map((p) => (
            <Link key={p.id} href={`/app/projects/${p.id}`} className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-slate-50">
              <div className="min-w-0">
                <p className="truncate font-medium">{p.name}</p>
                <p className="text-sm text-slate-500">{p.client?.name ?? "Tanpa klien"} · {tanggal(p.updatedAt)}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-sm font-medium tabular-nums">{rupiah(rabTotals(p.rab).total)}</span>
                <Badge value={p.status} />
              </div>
            </Link>
          ))}
        </Card>
      )}
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card className="p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-semibold tabular-nums">{value}</p>
    </Card>
  );
}
