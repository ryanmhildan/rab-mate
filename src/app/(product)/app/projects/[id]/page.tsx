import Link from "next/link";
import { IconPrint } from "@/components/icons";
import { Badge, Button, Card, LinkButton, PageHeader, SectionTitle } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { rupiah, tanggal } from "@/lib/format";
import { getProject, invoiceTotals, rabTotals } from "@/lib/queries";
import { createBast } from "../../bast/actions";
import { BillingProgress } from "./billing-progress";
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

  return (
    <>
      <PageHeader
        title={p.name}
        subtitle={
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Link href="/app/projects" className="font-semibold hover:text-ink">Proyek</Link>
            <span aria-hidden="true">/</span>
            {p.client && <span>{p.client.name}</span>}
            {p.location && <span>· {p.location}</span>}
          </span>
        }
        actions={
          <>
            <Badge value={p.status} />
            <LinkButton variant="secondary" href={`/app/projects/${p.id}/edit`}>Ubah data proyek</LinkButton>
          </>
        }
      />

      {/* Fokus: nilai RAB dan posisi penagihannya */}
      <Card className="mb-8 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-slate-600">Nilai RAB, {p.rab?.number}</p>
            <p className="mt-1 text-4xl font-semibold tracking-tight tabular">{rupiah(rab.total)}</p>
            <p className="mt-1 text-sm text-slate-600">
              {p.rab?.sections.length ?? 0} kelompok · {itemCount} item · diperbarui {tanggal(p.rab?.updatedAt)}
              {(p.startDate || p.endDate) && <> · pelaksanaan {tanggal(p.startDate)} s.d. {tanggal(p.endDate)}</>}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <LinkButton variant="secondary" href={`/print/rab/${p.id}`} target="_blank">
              <IconPrint /> Cetak RAB
            </LinkButton>
            <LinkButton href={`/app/projects/${p.id}/rab`}>{itemCount ? "Ubah RAB" : "Susun RAB"}</LinkButton>
          </div>
        </div>
        <div className="mt-8">
          {rab.total > 0 ? (
            <BillingProgress total={rab.total} billed={billed} paid={paid} />
          ) : (
            <p className="text-sm text-slate-600">RAB masih kosong. Isi item pekerjaan dulu, lalu invoice termin bisa dihitung dari nilainya.</p>
          )}
        </div>
      </Card>

      <div className="grid gap-10 *:min-w-0 lg:grid-cols-2">
        <section>
          <SectionTitle>Invoice</SectionTitle>
          {invoices.length === 0 ? (
            <p className="mb-4 text-sm text-slate-600">Belum ada invoice. Mulai dari DP, misalnya 30% dari nilai RAB.</p>
          ) : (
            <Card className="mb-4 divide-y divide-line">
              {invoices.map((inv) => (
                <Link key={inv.id} href={`/app/invoices/${inv.id}`} className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-paper">
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{inv.title || inv.number}</span>
                    <span className="block truncate text-sm text-slate-600">{inv.number} · {tanggal(inv.date)}</span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-bold tabular">{rupiah(inv.totals.total)}</span>
                    <Badge value={inv.status} />
                  </span>
                </Link>
              ))}
            </Card>
          )}
          <NewInvoiceForm projectId={p.id} hasRab={itemCount > 0} />
        </section>

        <section>
          <SectionTitle>Berita acara serah terima</SectionTitle>
          {p.basts.length === 0 ? (
            <p className="mb-4 text-sm text-slate-600">Belum ada BAST. Buat setelah pekerjaan selesai, item diambil dari RAB.</p>
          ) : (
            <Card className="mb-4 divide-y divide-line">
              {p.basts.map((b) => (
                <Link key={b.id} href={`/app/bast/${b.id}`} className="block px-5 py-3.5 hover:bg-paper">
                  <span className="block font-semibold">{b.number}</span>
                  <span className="block text-sm text-slate-600">{tanggal(b.date)} · progres {Number(b.progressPercent)}%</span>
                </Link>
              ))}
            </Card>
          )}
          <form action={createBast.bind(null, p.id)}>
            <Button variant="secondary">Buat BAST dari RAB</Button>
          </form>
        </section>
      </div>
    </>
  );
}
