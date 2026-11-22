import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";
import { SESSION_COOKIE, decrypt } from "./token";

/** Session yang sudah diverifikasi ke database. Redirect ke /login bila tidak valid. */
export const requireSession = cache(async () => {
  const store = await cookies();
  const session = await decrypt(store.get(SESSION_COOKIE)?.value);
  if (!session) redirect("/login");

  const membership = await db.membership.findUnique({
    where: { userId_companyId: { userId: session.userId, companyId: session.companyId } },
    include: { user: { select: { id: true, name: true, email: true } }, company: true },
  });
  if (!membership) redirect("/login");

  return {
    userId: membership.userId,
    companyId: membership.companyId,
    role: membership.role,
    user: membership.user,
    company: membership.company,
  };
});
