import "server-only";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { z } from "zod";

/*
 * Ekstraksi RAB dari foto atau PDF (penawaran, BoQ, nota) dengan Gemini.
 * Model diminta keluaran JSON sesuai skema, lalu hasilnya divalidasi ulang dengan Zod:
 * keluaran model tidak pernah dipercaya begitu saja.
 */

export const DEFAULT_MODEL = "gemini-4-hydrogen";

const extractedItem = z.object({
  description: z.string().describe("Uraian pekerjaan atau barang, tanpa nomor urut di depannya."),
  volume: z.number().describe("Volume/kuantitas sebagai angka biasa. 1 bila tidak tertulis."),
  unit: z.string().describe("Satuan persis seperti tertulis, mis. m2, m', ls, bh, unit, titik. Kosong bila tidak ada."),
  unitPrice: z.number().describe("Harga satuan dalam rupiah sebagai angka biasa. 0 bila tidak terbaca."),
  uncertain: z.boolean().describe("true bila ada angka atau teks di baris ini yang tidak terbaca jelas atau ditebak."),
});

export const extractionSchema = z.object({
  isRab: z.boolean().describe("false bila dokumen sama sekali bukan daftar pekerjaan, penawaran, BoQ, RAB, invoice, atau nota."),
  title: z.string().describe("Judul pekerjaan atau proyek di dokumen. Kosong bila tidak ada."),
  sections: z
    .array(
      z.object({
        name: z.string().describe("Nama kelompok pekerjaan, mis. 'Pekerjaan Persiapan', tanpa huruf urut 'A.'."),
        items: z.array(extractedItem),
      }),
    )
    .describe("Kelompok pekerjaan berurutan sesuai dokumen."),
  documentSubtotal: z
    .number()
    .nullable()
    .describe("Jumlah/subtotal sebelum PPN dan diskon yang TERCETAK di dokumen, atau null bila tidak ada."),
  warnings: z.array(z.string()).describe("Catatan singkat dalam bahasa Indonesia tentang bagian yang tidak terbaca atau dilewati."),
});

export type RabExtraction = z.infer<typeof extractionSchema>;

const PROMPT = `Anda membaca dokumen konstruksi berbahasa Indonesia (RAB, penawaran harga, Bill of Quantity, invoice, atau nota toko bangunan) dan menyalin tabel pekerjaannya.

Aturan:
- Salin hanya yang tertulis di dokumen. Jangan menambah item, jangan mengarang harga.
- Angka Indonesia memakai titik sebagai pemisah ribuan dan koma sebagai desimal: "1.250.000" = 1250000, "12,5" = 12.5. Buang "Rp".
- Baris judul kelompok (mis. "A. PEKERJAAN PERSIAPAN", "I. Pekerjaan Struktur") menjadi sections. Bila dokumen tidak punya kelompok, buat satu kelompok bernama "Pekerjaan".
- Jangan jadikan item: baris subtotal, jumlah, total, PPN, diskon, terbilang, catatan, atau tanda tangan.
- unitPrice adalah harga SATUAN. Bila dokumen hanya mencantumkan jumlah harga per baris, hitung harga satuan = jumlah / volume dan tandai uncertain = true.
- Bila sebuah angka tidak terbaca, isi tebakan terbaik atau 0 dan tandai uncertain = true.
- Rapikan uraian: perbaiki huruf kapital berlebihan, tetapi jangan ubah maknanya.`;

export type ExtractResult =
  | { ok: true; data: RabExtraction; meta: { model: string; ms: number; inputTokens?: number; outputTokens?: number } }
  | { ok: false; error: string };

export async function extractRab(file: { bytes: Buffer; mime: string }): Promise<ExtractResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return { ok: false, error: "Fitur impor belum aktif: GEMINI_API_KEY belum diisi di .env." };

  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const ai = new GoogleGenAI({ apiKey });
  const started = Date.now();

  try {
    const res = await ai.models.generateContent({
      model,
      contents: [
        {
          role: "user",
          parts: [{ inlineData: { mimeType: file.mime, data: file.bytes.toString("base64") } }, { text: PROMPT }],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: jsonSchema(),
        temperature: 0,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const parsed = extractionSchema.safeParse(JSON.parse(res.text ?? ""));
    if (!parsed.success) return { ok: false, error: "Hasil baca AI tidak sesuai format. Coba lagi atau pakai foto yang lebih jelas." };

    return {
      ok: true,
      data: clean(parsed.data),
      meta: {
        model,
        ms: Date.now() - started,
        inputTokens: res.usageMetadata?.promptTokenCount,
        outputTokens: res.usageMetadata?.candidatesTokenCount,
      },
    };
  } catch (e) {
    console.error("[extractRab]", e);
    const status = (e as { status?: number }).status;
    if (status === 429) return { ok: false, error: "Kuota Gemini sedang habis. Coba lagi beberapa saat lagi." };
    if (status === 400 || status === 403) return { ok: false, error: "Permintaan ke Gemini ditolak. Periksa GEMINI_API_KEY dan GEMINI_MODEL." };
    return { ok: false, error: "Gagal menghubungi Gemini. Coba lagi." };
  }
}

/** Skema JSON untuk Gemini; kunci $schema dibuang karena bukan bagian dari subset yang didukung. */
function jsonSchema() {
  const schema: Record<string, unknown> = { ...z.toJSONSchema(extractionSchema) };
  delete schema.$schema;
  return schema;
}

/** Buang baris kosong dan angka tidak masuk akal; model kadang mengembalikan NaN/negatif atau kelompok kosong. */
function clean(d: RabExtraction): RabExtraction {
  const num = (n: number) => (Number.isFinite(n) && n >= 0 ? n : 0);
  return {
    ...d,
    sections: d.sections
      .map((s) => ({
        name: s.name.trim() || "Pekerjaan",
        items: s.items
          .filter((i) => i.description.trim())
          .map((i) => ({ ...i, description: i.description.trim(), unit: i.unit.trim().slice(0, 20), volume: num(i.volume), unitPrice: num(i.unitPrice) })),
      }))
      .filter((s) => s.items.length > 0)
      .slice(0, 100),
  };
}
