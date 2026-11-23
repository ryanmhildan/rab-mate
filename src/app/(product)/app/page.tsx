import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Card, EmptyState, LinkButton, PageHeader, SectionTitle } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { rupiah, tanggal, terbilang } from "@/lib/format";
import { invoiceTotals, rabTotals } from "@/lib/queries";

export const metadata: Metadata = { title: "Ringkasan" };

export default async function Dashboard() {
  const { companyId, company, user } = await requireSession();
  const [projects, invoices] = await Promise.all([
    db.project.findMany({
      where: { companyId },
      orderBy: { updatedAt: "desc" },
      include: { client: { select: { name: true } }, rab: { include: { sections: { include: { items: true } } } } },
    }),
    db.invoice.findMany({
      where: { project: { companyId }, status: { not: "BATAL" } },
      orderBy: [{ dueDate: "asc" }, { date: "asc" }],
      include: { items: true, project: { select: { name: true, client: { select: { name: true } } } } },
    }),
  ]);

  const today = new Date();
  const withTotals = invoices.map((i) => ({ ...i, total: invoiceTotals(i).total }));
  const open = withTotals.filter((i) => i.status !== "LUNAS");
  const outstanding = open.reduce((s, i) => s + i.total, 0);
  const paid = withTotals.filter((i) => i.status === "LUNAS").reduce((s, i) => s + i.total, 0);
  const activeProjects = projects.filter((p) => p.status === "BERJALAN" || p.status === "DRAFT").length;
  const contract = projects.filter((p) => p.status !== "BATAL").reduce((s, p) => s + rabTotals(p.rab).total, 0);

  const setupMissing = [
    !company.address && "alamat",
    !company.logoImageId && !company.kopImageId && "logo atau kop",
    !company.stampImageId && "cap",
    !company.signatureImageId && "tanda tangan",
  ].filter(Boolean);

  return (
    <>
      <PageHeader
        title={`Halo, ${user.name.split(" ")[0]}.`}
        accent="Ini posisi tagihan Anda."
        subtitle={company.name}
      />

      {setupMissing.length > 0 && (
        <Link
          href="/app/settings"
          className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-card border border-brand-200 bg-brand-50 px-5 py-4 text-sm text-brand-900 hover:border-brand-500"
        >
          <span>
            <b>Dokumen belum siap cetak.</b> Lengkapi {setupMissing.join(", ")} perusahaan Anda.
          </span>
          <span className="font-bold underline underline-offset-2">Lengkapi kop & cap</span>
        </Link>
      )}

      {/* Baris atas: fokus (belum lunas) di panel gelap, ringkasan proyek di kartu terang */}
      <div className="mb-10 grid gap-4 *:min-w-0 lg:grid-cols-[2fr_1fr]">
        <section aria-labelledby="piutang" className="overflow-hidden rounded-[24px] bg-[#0f172a] p-6 text-white sm:p-8 dark:bg-[#17233d] dark:ring-1 dark:ring-white/10">
          <p id="piutang" className="text-sm font-semibold text-[#cbd5e1]">Belum lunas</p>
          <p className="mt-2 text-[40px] font-semibold leading-none tracking-tight tabular sm:text-[56px]">{rupiah(outstanding)}</p>
          <p className="mt-3 max-w-2xl font-serif text-lg italic leading-snug text-[#cbd5e1]">{terbilang(outstanding)}</p>
          <p className="mt-6 text-sm text-[#94a3b8]">
            Sudah diterima <span className="font-semibold text-white tabular">{rupiah(paid)}</span>
          </p>
        </section>
        <section aria-labelledby="proyek-aktif" className="flex flex-col justify-between gap-6 rounded-[24px] border border-line bg-surface p-6 sm:p-8">
          <div>
            <p id="proyek-aktif" className="text-sm font-semibold text-slate-600">Proyek aktif</p>
            <p className="mt-2 text-[40px] font-semibold leading-none tracking-tight text-ink tabular">{activeProjects}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Nilai RAB proyek aktif</p>
            <p className="text-lg font-semibold text-ink tabular">{rupiah(contract)}</p>
          </div>
        </section>
      </div>

      <div className="grid gap-10 *:min-w-0">
        <section>
          <SectionTitle aside={<Link href="/app/invoices" className="text-sm font-semibold text-slate-700 hover:text-ink">Semua invoice</Link>}>
            Tagihan yang perlu ditindaklanjuti
          </SectionTitle>
          {open.length === 0 ? (
            <EmptyState title="Tidak ada tagihan terbuka">
              {invoices.length === 0
                ? "Buat invoice dari halaman proyek setelah RAB tersusun."
                : "Semua invoice sudah lunas. Tagihan baru muncul di sini sampai ditandai lunas."}
            </EmptyState>
          ) : (
            <Card className="divide-y divide-line">
              {open.slice(0, 8).map((inv) => {
                const overdue = inv.dueDate && inv.dueDate < today;
                return (
                  <Link key={inv.id} href={`/app/invoices/${inv.id}`} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-paper">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{inv.title || inv.number}</p>
                      <p className="truncate text-sm text-slate-600">
                        {inv.project.client?.name ?? inv.project.name}
                        {" · "}
                        <span className={overdue ? "font-bold text-red-700" : undefined}>
                          {overdue ? `Lewat jatuh tempo ${tanggal(inv.dueDate)}` : `Jatuh tempo ${tanggal(inv.dueDate)}`}
                        </span>
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-bold tabular">{rupiah(inv.total)}</p>
                      <Badge value={inv.status} />
                    </div>
                  </Link>
                );
              })}
            </Card>
          )}
        </section>

        <section>
          <SectionTitle aside={<Link href="/app/projects" className="text-sm font-semibold text-slate-700 hover:text-ink">Semua proyek</Link>}>
            Proyek terakhir diubah
          </SectionTitle>
          {projects.length === 0 ? (
            <EmptyState title="Belum ada proyek">
              <p>Proyek berisi satu RAB, lalu invoice dan BAST yang diturunkan darinya.</p>
              <LinkButton href="/app/projects/new" className="mt-4">Buat proyek pertama</LinkButton>
            </EmptyState>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <Link href={`/app/projects/${p.id}`} className="block rounded-card border border-line bg-surface px-5 py-4 transition-colors hover:border-slate-400">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-semibold">{p.name}</p>
                      <Badge value={p.status} />
                    </div>
                    <p className="mt-1 flex justify-between gap-3 text-sm text-slate-600">
                      <span className="truncate">{p.client?.name ?? "Tanpa klien"}</span>
                      <span className="shrink-0 font-semibold text-ink tabular">{rupiah(rabTotals(p.rab).total)}</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
