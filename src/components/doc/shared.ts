import type { Company } from "@/generated/prisma/client";
import { assetUrl } from "./kop";

/** Tentukan cap/ttd yang tampil berdasarkan query ?cap=0&ttd=0 */
export async function signatureAssets(company: Company, searchParams: Promise<Record<string, string | string[] | undefined>>) {
  const sp = await searchParams;
  return {
    stampUrl: sp.cap === "0" ? null : assetUrl(company.stampImageId),
    signatureUrl: sp.ttd === "0" ? null : assetUrl(company.signatureImageId),
  };
}
