import Link from "next/link";
import { Badge, Button, Card, LinkButton, PageHeader } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { rupiah, tanggal } from "@/lib/format";
import { getProject, invoiceTotals, rabTotals } from "@/lib/queries";
import { createBast } from "../../bast/actions";
import { NewInvoiceForm } from "./new-invoice-form";

export const metadata = { title: "Proyek" };

export default async function ProjectPage(props: PageProps<"/app/projects/[id]">) {
  const { id } = await props.params;
  const { companyId } = await requireSession();
  const p = await getProject(id, companyId);

  const rab = rabTotals(p.rab);
  const itemCount = p.rab?.sections.reduce((n, s) => n + s.items.length, 0) ?? 0;
  const invoices = p.invoices.map((inv) => ({ ...inv, totals: invoiceTotals(inv) }));
  const active = invoices.filter((i) => i.status !== "BATAL");
  const billed = active.reduce((s, i) => s + i.totals.total, 0);
  const paid = active.filter((i) => i.status === "LUNAS").reduce((s, i) => s + i.totals.total, 0);
  const billedPct = rab.total > 0 ? Math.round((billed / rab.total) * 100) : 0;

  return (
    <>
      <PageHeader
        title={p.name}
        subtitle={
          <span className="flex flex-wrap items-center gap-2">
            <Badge value={p.status} />
            {p.client && <span>{p.client.name}</span>}
            {p.location && <span>· {p.location}</span>}
            {(p.startDate || p.endDate) && <span>· {tanggal(p.startDate)} – {tanggal(p.endDate)}</span>}
          </span>
        }
        actions={<LinkButton variant="secondary" href={`/app/projects/${p.id}/edit`}>Ubah proyek</LinkButton>}
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Nilai RAB (kontrak)" value={rupiah(rab.total)} />
        <Stat label={`Sudah ditagih (${billedPct}%)`} value={rupiah(billed)} />
        <Stat label="Sudah lunas" value={rupiah(paid)} sub={`Sisa tagihan ${rupiah(Math.max(0, rab.total - billed))}`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">RAB</p>
              <p className="mt-1 font-semibold">{p.rab?.number}</p>
              <p className="text-sm text-slate-500">
                {p.rab?.sections.length ?? 0} kelompok · {itemCount} item · diperbarui {tanggal(p.rab?.updatedAt)}
              </p>
            </div>
            <div className="flex gap-2">
              <LinkButton variant="secondary" href={`/print/rab/${p.id}`} target="_blank">Cetak / PDF</LinkButton>
              <LinkButton href={`/app/projects/${p.id}/rab`}>Buka editor RAB</LinkButton>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <p className="mb-3 font-semibold">Invoice</p>
          {invoices.length === 0 ? (
            <p className="mb-4 text-sm text-slate-500">Belum ada invoice untuk proyek ini.</p>
          ) : (
            <ul className="mb-4 divide-y divide-slate-100 text-sm">
              {invoices.map((inv) => (
                <li key={inv.id}>
                  <Link href={`/app/invoices/${inv.id}`} className="flex items-center justify-between gap-3 py-2.5 hover:text-brand-600">
                    <span>
                      <span className="font-medium">{inv.title || inv.number}</span>
                      <span className="block text-slate-500">{inv.number} · {tanggal(inv.date)}</span>
                    </span>
                    <span className="text-right">
                      <span className="block font-medium tabular-nums">{rupiah(inv.totals.total)}</span>
                      <Badge value={inv.status} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <NewInvoiceForm projectId={p.id} hasRab={itemCount > 0} />
        </Card>

        <Card className="p-5">
          <p className="mb-3 font-semibold">Berita Acara Serah Terima (BAST)</p>
          {p.basts.length === 0 ? (
            <p className="mb-4 text-sm text-slate-500">Belum ada BAST. Buat setelah pekerjaan selesai; item diambil dari RAB.</p>
          ) : (
            <ul className="mb-4 divide-y divide-slate-100 text-sm">
              {p.basts.map((b) => (
                <li key={b.id}>
                  <Link href={`/app/bast/${b.id}`} className="flex items-center justify-between py-2.5 hover:text-brand-600">
                    <span>
                      <span className="font-medium">{b.number}</span>
                      <span className="block text-slate-500">{tanggal(b.date)} · progres {Number(b.progressPercent)}%</span>
                    </span>
                    <span className="text-slate-400">›</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <form action={createBast.bind(null, p.id)}>
            <Button variant="secondary">+ Buat BAST dari RAB</Button>
          </form>
        </Card>
      </div>
    </>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <Card className="p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-semibold tabular-nums">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-slate-500">{sub}</p>}
    </Card>
  );
}
