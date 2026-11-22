import { notFound } from "next/navigation";
import { ConfirmButton } from "@/components/confirm-button";
import { Card, PageHeader } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { deleteClient } from "../actions";
import { ClientForm } from "../client-form";

export default async function EditClientPage(props: PageProps<"/app/clients/[id]">) {
  const { id } = await props.params;
  const { companyId } = await requireSession();
  const client = await db.client.findFirst({ where: { id, companyId } });
  if (!client) notFound();

  return (
    <>
      <PageHeader
        title={client.name}
        subtitle="Ubah data klien"
        actions={
          <form action={deleteClient.bind(null, client.id)}>
            <ConfirmButton variant="danger" message="Hapus klien ini? Proyeknya tetap ada tanpa klien.">Hapus klien</ConfirmButton>
          </form>
        }
      />
      <Card className="max-w-2xl p-6">
        <ClientForm client={client} />
      </Card>
    </>
  );
}
