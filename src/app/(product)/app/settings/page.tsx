import type { Metadata } from "next";
import { Card, PageHeader } from "@/components/ui";
import { Kop, SignatureBlock, assetUrl } from "@/components/doc/kop";
import { requireSession } from "@/lib/auth";
import { tanggal } from "@/lib/format";
import { CompanyForm } from "./company-form";
import { AssetUploader } from "./asset-uploader";

export const metadata: Metadata = { title: "Kop & Cap Perusahaan" };

export default async function SettingsPage(props: PageProps<"/app/settings">) {
  const { company } = await requireSession();
  const { welcome } = await props.searchParams;

  return (
    <>
      <PageHeader title="Kop & cap" accent="perusahaan Anda" subtitle="Identitas ini dipakai di semua RAB, Invoice, dan BAST Anda." />

      {welcome && (
        <div className="mb-6 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-900 ring-1 ring-brand-100">
          Selamat datang! Lengkapi data perusahaan dan unggah kop, cap, serta tanda tangan agar dokumen siap cetak.
        </div>
      )}

      <div className="grid gap-6 *:min-w-0 lg:grid-cols-[1fr_380px]">
        <Card className="p-6">
          <CompanyForm company={{ ...company, defaultTaxPercent: Number(company.defaultTaxPercent) }} />
        </Card>

        <div className="space-y-4">
          <AssetUploader
            kind="kop"
            title="Kop surat (gambar utuh)"
            hint="Opsional. Gambar kop lebar penuh, mis. 2480×400 px. Jika diisi, menggantikan kop otomatis."
            url={assetUrl(company.kopImageId)}
          />
          <AssetUploader kind="logo" title="Logo" hint="Dipakai pada kop otomatis." url={assetUrl(company.logoImageId)} />
          <AssetUploader
            kind="stamp"
            title="Cap / stempel"
            hint="PNG latar transparan paling bagus. Tampil di atas tanda tangan."
            url={assetUrl(company.stampImageId)}
          />
          <AssetUploader
            kind="signature"
            title="Tanda tangan"
            hint="PNG latar transparan, tinta gelap."
            url={assetUrl(company.signatureImageId)}
          />
        </div>
      </div>

      <h2 className="mb-3 mt-10 text-lg font-semibold">Pratinjau</h2>
      <div className="overflow-x-auto rounded-xl bg-slate-200 p-6">
        <div className="doc-page !min-h-0 shadow-lg">
          <Kop company={company} />
          <p className="text-center text-sm text-slate-600">(isi dokumen)</p>
          <div className="mt-10 flex justify-end">
            <SignatureBlock
              heading={`${company.city || "Kota"}, ${tanggal(new Date())}`}
              orgName={company.name}
              name={company.signerName}
              title={company.signerTitle}
              stampUrl={assetUrl(company.stampImageId)}
              signatureUrl={assetUrl(company.signatureImageId)}
            />
          </div>
        </div>
      </div>
    </>
  );
}
