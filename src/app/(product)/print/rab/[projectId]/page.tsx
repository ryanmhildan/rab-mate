import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Kop, SignatureBlock } from "@/components/doc/kop";
import { signatureAssets } from "@/components/doc/shared";
import { requireSession } from "@/lib/auth";
import { lineTotal } from "@/lib/calc";
import { money, qty, tanggal, terbilang } from "@/lib/format";
import { getProject, rabTotals } from "@/lib/queries";
import { PrintToolbar } from "../../toolbar";

export const metadata: Metadata = { title: "Cetak RAB" };
const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default async function PrintRab(props: PageProps<"/print/rab/[projectId]">) {
  const { projectId } = await props.params;
  const { companyId, company } = await requireSession();
  const p = await getProject(projectId, companyId);
  const rab = p.rab;
  if (!rab) notFound();
  const t = rabTotals(rab);
  const sig = await signatureAssets(company, props.searchParams);

  return (
    <>
      <Suspense>
        <PrintToolbar backHref={`/app/projects/${p.id}/rab`} hasStamp={!!company.stampImageId} hasSignature={!!company.signatureImageId} />
      </Suspense>
      <div className="doc-page mt-6 shadow-xl print:mt-0">
        <Kop company={company} />

        <div className="mb-4 text-center">
          <div className="text-[13pt] font-bold uppercase underline underline-offset-4">{rab.title}</div>
          <div>Nomor: {rab.number}</div>
        </div>

        <table className="mb-4">
          <tbody>
            <InfoRow label="Pekerjaan" value={p.name} />
            {p.location && <InfoRow label="Lokasi" value={p.location} />}
            {p.client && <InfoRow label="Pemilik / Klien" value={p.client.name} />}
            <InfoRow label="Tanggal" value={tanggal(rab.date)} />
          </tbody>
        </table>

        <table className="doc-table text-[10pt]">
          <thead>
            <tr>
              <th className="w-[9mm]">No</th>
              <th>Uraian Pekerjaan</th>
              <th className="w-[16mm]">Volume</th>
              <th className="w-[14mm]">Satuan</th>
              <th className="w-[30mm]">Harga Satuan (Rp)</th>
              <th className="w-[32mm]">Jumlah (Rp)</th>
            </tr>
          </thead>
          <tbody>
            {rab.sections.map((s, si) => {
              const sub = s.items.reduce((sum, i) => sum + lineTotal({ volume: Number(i.volume), unitPrice: Number(i.unitPrice) }), 0);
              return [
                <tr key={s.id} className="font-bold">
                  <td className="text-center">{ALPHA[si] ?? si + 1}</td>
                  <td colSpan={5}>{s.name}</td>
                </tr>,
                ...s.items.map((i, ii) => (
                  <tr key={i.id}>
                    <td className="text-center">{ii + 1}</td>
                    <td>{i.description}</td>
                    <td className="text-right">{qty(Number(i.volume))}</td>
                    <td className="text-center">{i.unit}</td>
                    <td className="text-right">{money(Number(i.unitPrice))}</td>
                    <td className="text-right">{money(lineTotal({ volume: Number(i.volume), unitPrice: Number(i.unitPrice) }))}</td>
                  </tr>
                )),
                <tr key={`${s.id}-sub`} className="font-bold">
                  <td colSpan={5} className="text-right">Sub Total {ALPHA[si] ?? si + 1}</td>
                  <td className="text-right">{money(sub)}</td>
                </tr>,
              ];
            })}
          </tbody>
          <tfoot className="font-bold">
            <tr>
              <td colSpan={5} className="text-right">Jumlah</td>
              <td className="text-right">{money(t.subtotal)}</td>
            </tr>
            {t.discount > 0 && (
              <>
                <tr>
                  <td colSpan={5} className="text-right">Diskon</td>
                  <td className="text-right">({money(t.discount)})</td>
                </tr>
                <tr>
                  <td colSpan={5} className="text-right">Jumlah setelah diskon</td>
                  <td className="text-right">{money(t.afterDiscount)}</td>
                </tr>
              </>
            )}
            {Number(rab.taxPercent) > 0 && (
              <tr>
                <td colSpan={5} className="text-right">PPN {Number(rab.taxPercent)}%</td>
                <td className="text-right">{money(t.tax)}</td>
              </tr>
            )}
            <tr className="bg-[#f1f1f1]">
              <td colSpan={5} className="text-right">TOTAL</td>
              <td className="text-right">{money(t.total)}</td>
            </tr>
            <tr>
              <td colSpan={6} className="font-normal italic">Terbilang: {terbilang(t.total)}</td>
            </tr>
          </tfoot>
        </table>

        {rab.notes && (
          <div className="mt-4 break-inside-avoid">
            <div className="font-bold">Catatan:</div>
            <div className="whitespace-pre-line">{rab.notes}</div>
          </div>
        )}

        <div className="mt-8 flex justify-end break-inside-avoid">
          <SignatureBlock
            heading={`${company.city ? company.city + ", " : ""}${tanggal(rab.date)}`}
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

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <tr>
      <td className="w-[38mm] align-top">{label}</td>
      <td className="w-[4mm] align-top">:</td>
      <td className="align-top">{value}</td>
    </tr>
  );
}
