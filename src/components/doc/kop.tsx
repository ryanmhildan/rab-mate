/* eslint-disable @next/next/no-img-element -- gambar milik user dilayani dari /api/assets, perlu <img> biasa agar ikut tercetak */
import type { Company } from "@/generated/prisma/client";

export const assetUrl = (id: string | null | undefined) => (id ? `/api/assets/${id}` : null);

export function Kop({ company }: { company: Company }) {
  if (company.kopMode === "IMAGE" && company.kopImageId) {
    return (
      <div className="mb-5">
        <img src={assetUrl(company.kopImageId)!} alt="Kop surat" className="block w-full" />
      </div>
    );
  }

  const contact = [company.phone && `Telp. ${company.phone}`, company.email, company.website].filter(Boolean).join("  |  ");

  return (
    <div className="mb-5 border-b-[3px] border-double border-black pb-2">
      <div className="flex items-center gap-4">
        {company.logoImageId && (
          <img src={assetUrl(company.logoImageId)!} alt="Logo" className="max-h-[22mm] max-w-[30mm] object-contain" />
        )}
        <div className={company.logoImageId ? "flex-1 text-center pr-[30mm]" : "flex-1 text-center"}>
          <div className="text-[18pt] font-bold uppercase leading-tight tracking-wide">{company.name}</div>
          {company.address && <div className="text-[10pt]">{company.address}</div>}
          {contact && <div className="text-[10pt]">{contact}</div>}
          {company.npwp && <div className="text-[10pt]">NPWP: {company.npwp}</div>}
        </div>
      </div>
    </div>
  );
}

export function SignatureBlock({
  heading,
  orgName,
  name,
  title,
  stampUrl,
  signatureUrl,
}: {
  heading: string;
  orgName?: string;
  name: string;
  title?: string;
  stampUrl?: string | null;
  signatureUrl?: string | null;
}) {
  return (
    <div className="w-[70mm] text-center">
      <div>{heading}</div>
      {orgName && <div className="font-bold">{orgName}</div>}
      <div className="relative mx-auto h-[30mm]">
        {stampUrl && (
          <img
            src={stampUrl}
            alt="Cap"
            className="stamp absolute left-[2mm] top-1/2 h-[30mm] w-[30mm] -translate-y-1/2 -rotate-12 object-contain opacity-90"
          />
        )}
        {signatureUrl && (
          <img
            src={signatureUrl}
            alt="Tanda tangan"
            className="stamp absolute left-1/2 top-1/2 h-[24mm] max-w-[55mm] -translate-x-1/2 -translate-y-1/2 object-contain"
          />
        )}
      </div>
      <div className="font-bold underline underline-offset-2">{name || "(.................................)"}</div>
      {title && <div>{title}</div>}
    </div>
  );
}
