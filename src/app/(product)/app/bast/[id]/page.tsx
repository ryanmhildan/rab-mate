import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmButton } from "@/components/confirm-button";
import { PageHeader } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { toInputDate } from "@/lib/format";
import { getBast } from "@/lib/queries";
import { deleteBast } from "../actions";
import { BastEditor } from "./bast-editor";

export const metadata: Metadata = { title: "BAST" };

export default async function BastPage(props: PageProps<"/app/bast/[id]">) {
  const { id } = await props.params;
  const { companyId } = await requireSession();
  const b = await getBast(id, companyId);

  return (
    <>
      <PageHeader
        title="Berita Acara Serah Terima"
        subtitle={
          <Link href={`/app/projects/${b.projectId}`} className="hover:text-brand-600">
            ← {b.project.name}{b.project.client ? ` · ${b.project.client.name}` : ""}
          </Link>
        }
        actions={
          <form action={deleteBast.bind(null, b.id)}>
            <ConfirmButton variant="danger" message="Hapus BAST ini?">Hapus</ConfirmButton>
          </form>
        }
      />
      <BastEditor
        id={b.id}
        initial={{
          number: b.number,
          title: b.title,
          date: toInputDate(b.date),
          secondPartyName: b.secondPartyName,
          secondPartyTitle: b.secondPartyTitle,
          progressPercent: Number(b.progressPercent),
          statement: b.statement,
          notes: b.notes,
          items: b.items.map((i) => ({ description: i.description, volume: Number(i.volume), unit: i.unit, remark: i.remark })),
        }}
      />
    </>
  );
}
