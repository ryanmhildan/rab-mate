import type { Metadata } from "next";
import { Card, PageHeader } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { createProject } from "../actions";
import { ProjectForm } from "../project-form";

export const metadata: Metadata = { title: "Proyek baru" };

export default async function NewProjectPage() {
  const { companyId } = await requireSession();
  const clients = await db.client.findMany({ where: { companyId }, orderBy: { name: "asc" }, select: { id: true, name: true } });

  return (
    <>
      <PageHeader title="Proyek" accent="baru" subtitle="Setelah disimpan, Anda langsung masuk ke editor RAB." />
      <Card className="max-w-2xl p-6">
        <ProjectForm action={createProject} clients={clients} submitLabel="Buat proyek & susun RAB" />
      </Card>
    </>
  );
}
