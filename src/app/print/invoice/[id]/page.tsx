import type { Metadata } from "next";
import { Suspense } from "react";
import { Kop, SignatureBlock } from "@/components/doc/kop";
import { signatureAssets } from "@/components/doc/shared";
import { requireSession } from "@/lib/auth";
import { lineTotal } from "@/lib/calc";
import { money, qty, rupiah, tanggal, terbilang } from "@/lib/format";
import { getInvoice, invoiceTotals } from "@/lib/queries";
import { PrintToolbar } from "../../toolbar";

export const metadata: Metadata = { title: "Cetak Invoice" };

export default async function PrintInvoice(props: PageProps<"/print/invoice/[id]">) {
  const { id } = await props.params;
  const { companyId, company } = await requireSession();
  const inv = await getInvoice(id, companyId);
  const t = invoiceTotals(inv);
  const sig = await signatureAssets(company, props.searchParams);
  const client = inv.project.client;

  return (
    <>
      <Suspense>
        <PrintToolbar backHref={`/app/invoices/${inv.id}`} hasStamp={!!company.stampImageId} hasSignature={!!company.signatureImageId} />
      </Suspense>
      <div className="doc-page mt-6 shadow-xl print:mt-0">
        <Kop company={company} />

        <div className="mb-5 flex items-start justify-between gap-6">
          <div>
            <div className="text-[20pt] font-bold tracking-widest">INVOICE</div>
            {inv.status === "LUNAS" && (
              <div className="mt-1 inline-block rotate-[-4deg] border-2 border-emerald-700 px-2 text-[12pt] font-bold tracking-widest text-emerald-700">LUNAS</div>
            )}
          </div>
          <table className="text-[10.5pt]">
            <tbody>
              <tr><td className="pr-3">Nomor</td><td className="pr-1">:</td><td className="font-bold">{inv.number}</td></tr>
              <tr><td className="pr-3">Tanggal</td><td className="pr-1">:</td><td>{tanggal(inv.date)}</td></tr>
              {inv.dueDate && <tr><td className="pr-3">Jatuh tempo</td><td className="pr-1">:</td><td>{tanggal(inv.dueDate)}</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-6">
          <div>
            <div className="text-[10pt] text-neutral-600">Kepada Yth.</div>
            <div className="font-bold">{client?.name ?? "-"}</div>
            {client?.contactPerson && <div>u.p. {client.contactPerson}{client.contactTitle ? ` (${client.contactTitle})` : ""}</div>}
            {client?.address && <div className="whitespace-pre-line text-[10.5pt]">{client.address}</div>}
          </div>
          <div>
            <div className="text-[10pt] text-neutral-600">Proyek</div>
            <div className="font-bold">{inv.project.name}</div>
            {inv.project.location && <div className="text-[10.5pt]">{inv.project.location}</div>}
          </div>
        </div>

        {inv.title && <div className="mb-2 font-bold">Perihal: {inv.title}</div>}

        <table className="doc-table text-[10pt]">
          <thead>
            <tr>
              <th className="w-[9mm]">No</th>
              <th>Uraian</th>
              <th className="w-[16mm]">Qty</th>
              <th className="w-[14mm]">Satuan</th>
              <th className="w-[30mm]">Harga (Rp)</th>
              <th className="w-[32mm]">Jumlah (Rp)</th>
            </tr>
          </thead>
          <tbody>
            {inv.items.map((i, n) => (
              <tr key={i.id}>
                <td className="text-center">{n + 1}</td>
                <td>{i.description}</td>
                <td className="text-right">{qty(Number(i.qty))}</td>
                <td className="text-center">{i.unit}</td>
                <td className="text-right">{money(Number(i.unitPrice))}</td>
                <td className="text-right">{money(lineTotal({ volume: Number(i.qty), unitPrice: Number(i.unitPrice) }))}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="font-bold">
            <tr>
              <td colSpan={5} className="text-right">Jumlah</td>
              <td className="text-right">{money(t.subtotal)}</td>
            </tr>
            {t.discount > 0 && (
              <tr>
                <td colSpan={5} className="text-right">Diskon</td>
                <td className="text-right">({money(t.discount)})</td>
              </tr>
            )}
            {Number(inv.taxPercent) > 0 && (
              <tr>
                <td colSpan={5} className="text-right">PPN {Number(inv.taxPercent)}%</td>
                <td className="text-right">{money(t.tax)}</td>
              </tr>
            )}
            <tr className="bg-[#f1f1f1]">
              <td colSpan={5} className="text-right">TOTAL TAGIHAN</td>
              <td className="text-right">{money(t.total)}</td>
            </tr>
          </tfoot>
        </table>
        <div className="mt-2 italic">Terbilang: {terbilang(t.total)}</div>

        <div className="mt-6 flex items-start justify-between gap-6 break-inside-avoid">
          <div className="max-w-[95mm] text-[10.5pt]">
            {company.bankAccount && (
              <div className="mb-3 border border-black p-2">
                <div className="font-bold">Pembayaran mohon ditransfer ke:</div>
                <div>Bank {company.bankName}</div>
                <div>No. Rekening: <span className="font-bold">{company.bankAccount}</span></div>
                <div>a.n. {company.bankHolder || company.name}</div>
                <div className="mt-1">Sebesar <span className="font-bold">{rupiah(t.total)}</span></div>
              </div>
            )}
            {inv.notes && <div className="whitespace-pre-line">{inv.notes}</div>}
          </div>
          <SignatureBlock
            heading={`${company.city ? company.city + ", " : ""}${tanggal(inv.date)}`}
            orgName={company.name}
            name={company.signerName}
            title={company.signerTitle}
            {...sig}
          />
        </div>
      </div>
    </>
  );
}
