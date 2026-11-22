import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { SESSION_COOKIE, decrypt } from "@/lib/token";

// Gambar hanya bisa diakses anggota perusahaan pemiliknya.
export async function GET(_req: Request, ctx: RouteContext<"/api/assets/[id]">) {
  const { id } = await ctx.params;
  const session = await decrypt((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) return new Response("Unauthorized", { status: 401 });

  const asset = await db.asset.findFirst({ where: { id, companyId: session.companyId } });
  if (!asset) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(asset.data), {
    headers: {
      "Content-Type": asset.mime,
      // id berubah tiap kali gambar diganti, jadi aman di-cache lama
      "Cache-Control": "private, max-age=31536000, immutable",
    },
  });
}
