import type { Metadata } from "next";
import { Suspense } from "react";
import { Kop, SignatureBlock } from "@/components/doc/kop";
import { signatureAssets } from "@/components/doc/shared";
import { requireSession } from "@/lib/auth";
import { hari, qty, tanggal } from "@/lib/format";
import { getBast } from "@/lib/queries";
import { PrintToolbar } from "../../toolbar";

export const metadata: Metadata = { title: "Cetak BAST" };

export default async function PrintBast(props: PageProps<"/print/bast/[id]">) {
  const { id } = await props.params;
  const { companyId, company } = await requireSession();
  const b = await getBast(id, companyId);
  const sig = await signatureAssets(company, props.searchParams);
  const client = b.project.client;

  return (
    <>
      <Suspense>
        <PrintToolbar backHref={`/app/bast/${b.id}`} hasStamp={!!company.stampImageId} hasSignature={!!company.signatureImageId} />
      </Suspense>
      <div className="doc-page mt-6 shadow-xl print:mt-0">
        <Kop company={company} />

        <div className="mb-5 text-center">
          <div className="text-[13pt] font-bold uppercase underline underline-offset-4">{b.title}</div>
          <div>Nomor: {b.number}</div>
        </div>

        <p className="mb-3 text-justify">
          Pada hari ini, <b>{hari(b.date)}</b> tanggal <b>{tanggal(b.date)}</b>, kami yang bertanda tangan di bawah ini:
        </p>

        <Party
          n={1}
          rows={[
            ["Nama", company.signerName || "-"],
            ["Jabatan", company.signerTitle || "-"],
            ["Perusahaan", company.name],
            ["Alamat", company.address || "-"],
          ]}
          role="PIHAK PERTAMA"
        />
        <Party
          n={2}
          rows={[
            ["Nama", b.secondPartyName || "-"],
            ["Jabatan", b.secondPartyTitle || "-"],
            ["Instansi", client?.name || "-"],
            ["Alamat", client?.address || "-"],
          ]}
          role="PIHAK KEDUA"
        />

        <p className="mb-3 text-justify">{b.statement}</p>

        {b.items.length > 0 && (
          <table className="doc-table mb-3 text-[10pt]">
            <thead>
              <tr>
                <th className="w-[9mm]">No</th>
                <th>Uraian Pekerjaan</th>
                <th className="w-[18mm]">Volume</th>
                <th className="w-[16mm]">Satuan</th>
                <th className="w-[38mm]">Keterangan</th>
              </tr>
            </thead>
            <tbody>
              {b.items.map((i, n) => (
                <tr key={i.id}>
                  <td className="text-center">{n + 1}</td>
                  <td>{i.description}</td>
                  <td className="text-right">{qty(Number(i.volume))}</td>
                  <td className="text-center">{i.unit}</td>
                  <td>{i.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <p className="mb-2">Progres pekerjaan yang diserahterimakan: <b>{Number(b.progressPercent)}%</b>.</p>
        {b.notes && <p className="mb-2 whitespace-pre-line text-justify">{b.notes}</p>}

        <div className="mt-8 flex justify-between break-inside-avoid">
          <SignatureBlock heading="PIHAK PERTAMA" orgName={company.name} name={company.signerName} title={company.signerTitle} {...sig} />
          <SignatureBlock heading="PIHAK KEDUA" orgName={client?.name} name={b.secondPartyName} title={b.secondPartyTitle} />
        </div>
      </div>
    </>
  );
}

function Party({ n, rows, role }: { n: number; rows: [string, string][]; role: string }) {
  return (
    <div className="mb-3 flex gap-2">
      <div className="w-[6mm]">{n}.</div>
      <div className="flex-1">
        <table>
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k}>
                <td className="w-[28mm] align-top">{k}</td>
                <td className="w-[4mm] align-top">:</td>
                <td className="align-top">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-1">
          Selanjutnya disebut sebagai <b>{role}</b>.
        </div>
      </div>
    </div>
  );
}
