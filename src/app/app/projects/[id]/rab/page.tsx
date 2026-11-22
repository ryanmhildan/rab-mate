import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { toInputDate } from "@/lib/format";
import { getProject } from "@/lib/queries";
import { RabEditor } from "./rab-editor";

export const metadata: Metadata = { title: "Editor RAB" };

export default async function RabPage(props: PageProps<"/app/projects/[id]/rab">) {
  const { id } = await props.params;
  const { companyId } = await requireSession();
  const project = await getProject(id, companyId);
  const rab = project.rab;
  if (!rab) notFound();

  return (
    <>
      <PageHeader
        title={`RAB — ${project.name}`}
        subtitle={
          <Link href={`/app/projects/${project.id}`} className="hover:text-brand-600">
            ← Kembali ke proyek{project.client ? ` · ${project.client.name}` : ""}
          </Link>
        }
      />
      <RabEditor
        projectId={project.id}
        initial={{
          number: rab.number,
          title: rab.title,
          date: toInputDate(rab.date),
          discountAmount: Number(rab.discountAmount),
          taxPercent: Number(rab.taxPercent),
          notes: rab.notes,
          sections: rab.sections.map((s) => ({
            name: s.name,
            items: s.items.map((i) => ({
              description: i.description,
              volume: Number(i.volume),
              unit: i.unit,
              unitPrice: Number(i.unitPrice),
            })),
          })),
        }}
      />
    </>
  );
}
