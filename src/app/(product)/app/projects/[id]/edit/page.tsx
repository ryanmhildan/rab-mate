import { ConfirmButton } from "@/components/confirm-button";
import { Card, PageHeader } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { toInputDate } from "@/lib/format";
import { getProject } from "@/lib/queries";
import { deleteProject, updateProject } from "../../actions";
import { ProjectForm } from "../../project-form";

export default async function EditProjectPage(props: PageProps<"/app/projects/[id]/edit">) {
  const { id } = await props.params;
  const { companyId } = await requireSession();
  const p = await getProject(id, companyId);
  const clients = await db.client.findMany({ where: { companyId }, orderBy: { name: "asc" }, select: { id: true, name: true } });

  return (
    <>
      <PageHeader title="Ubah proyek" subtitle={p.name} />
      <Card className="max-w-2xl p-6">
        <ProjectForm
          action={updateProject.bind(null, p.id)}
          clients={clients}
          submitLabel="Simpan perubahan"
          project={{
            name: p.name,
            clientId: p.clientId,
            location: p.location,
            description: p.description,
            status: p.status,
            startDate: toInputDate(p.startDate),
            endDate: toInputDate(p.endDate),
          }}
        />
      </Card>
      <Card className="mt-6 max-w-2xl p-6">
        <p className="font-semibold text-red-700">Hapus proyek</p>
        <p className="mb-3 mt-1 text-sm text-slate-600">RAB, semua invoice, dan BAST proyek ini ikut terhapus permanen.</p>
        <form action={deleteProject.bind(null, p.id)}>
          <ConfirmButton variant="danger" message="Hapus proyek ini beserta RAB, invoice, dan BAST-nya?">Hapus proyek ini</ConfirmButton>
        </form>
      </Card>
    </>
  );
}
