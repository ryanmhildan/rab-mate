import type { Metadata } from "next";
import Link from "next/link";
import { Card, EmptyState, PageHeader } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { ClientForm } from "./client-form";

export const metadata: Metadata = { title: "Klien" };

export default async function ClientsPage() {
  const { companyId } = await requireSession();
  const clients = await db.client.findMany({
    where: { companyId },
    orderBy: { name: "asc" },
    include: { _count: { select: { projects: true } } },
  });

  return (
    <>
      <PageHeader title="Klien" accent="dan pemberi kerja" subtitle="Pemberi kerja yang namanya tampil di RAB, invoice, dan BAST." />
      <div className="grid gap-6 *:min-w-0 lg:grid-cols-[1fr_420px]">
        <div>
          {clients.length === 0 ? (
            <EmptyState title="Belum ada klien">Tambahkan klien pertama lewat formulir di samping.</EmptyState>
          ) : (
            <Card className="divide-y divide-line">
              {clients.map((c) => (
                <Link key={c.id} href={`/app/clients/${c.id}`} className="flex items-center justify-between px-4 py-3 hover:bg-paper">
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-sm text-slate-600">{[c.contactPerson, c.phone].filter(Boolean).join(" · ") || "Belum ada kontak"}</p>
                  </div>
                  <span className="text-sm text-slate-600">{c._count.projects} proyek</span>
                </Link>
              ))}
            </Card>
          )}
        </div>
        <Card className="h-fit p-5">
          <h2 className="mb-4 font-semibold">Tambah klien</h2>
          <ClientForm />
        </Card>
      </div>
    </>
  );
}
