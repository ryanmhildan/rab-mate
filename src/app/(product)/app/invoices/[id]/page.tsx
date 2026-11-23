import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmButton } from "@/components/confirm-button";
import { PageHeader } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { toInputDate } from "@/lib/format";
import { getInvoice } from "@/lib/queries";
import { deleteInvoice } from "../actions";
import { InvoiceEditor } from "./invoice-editor";

export const metadata: Metadata = { title: "Invoice" };

export default async function InvoicePage(props: PageProps<"/app/invoices/[id]">) {
  const { id } = await props.params;
  const { companyId } = await requireSession();
  const inv = await getInvoice(id, companyId);

  return (
    <>
      <PageHeader
        title={inv.title || "Invoice"}
        subtitle={
          <Link href={`/app/projects/${inv.projectId}`} className="hover:text-brand-600">
            ← {inv.project.name}{inv.project.client ? ` · ${inv.project.client.name}` : ""}
          </Link>
        }
        actions={
          <form action={deleteInvoice.bind(null, inv.id)}>
            <ConfirmButton variant="danger" message="Hapus invoice ini?">Hapus</ConfirmButton>
          </form>
        }
      />
      <InvoiceEditor
        id={inv.id}
        initial={{
          number: inv.number,
          title: inv.title,
          date: toInputDate(inv.date),
          dueDate: toInputDate(inv.dueDate),
          status: inv.status,
          discountAmount: Number(inv.discountAmount),
          taxPercent: Number(inv.taxPercent),
          notes: inv.notes,
          items: inv.items.map((i) => ({ description: i.description, qty: Number(i.qty), unit: i.unit, unitPrice: Number(i.unitPrice) })),
        }}
      />
    </>
  );
}
