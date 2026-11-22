"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, deleteSession } from "@/lib/session";

export type AuthState = { error?: string } | undefined;

const registerSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter"),
  companyName: z.string().trim().min(2, "Nama perusahaan minimal 2 karakter"),
  email: z.email("Email tidak valid").trim().toLowerCase(),
  password: z.string().min(8, "Kata sandi minimal 8 karakter"),
});

function docCodeFrom(name: string) {
  const words = name
    .replace(/^(PT|CV|UD|PD)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean);
  const code = words.map((w) => w[0]).join("").toUpperCase().replace(/[^A-Z0-9]/g, "");
  return (code || "PT").slice(0, 5);
}

export async function register(_: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { name, companyName, email, password } = parsed.data;

  const exists = await db.user.findUnique({ where: { email } });
  if (exists) return { error: "Email sudah terdaftar. Silakan masuk." };

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await db.user.create({
    data: {
      name,
      email,
      passwordHash,
      memberships: {
        create: {
          role: "OWNER",
          company: { create: { name: companyName, docCode: docCodeFrom(companyName), signerName: name, email } },
        },
      },
    },
    include: { memberships: true },
  });

  await createSession({ userId: user.id, companyId: user.memberships[0].companyId });
  redirect("/app/settings?welcome=1");
}

const loginSchema = z.object({
  email: z.string().trim().toLowerCase(),
  password: z.string().min(1),
});

export async function login(_: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Isi email dan kata sandi" };

  const user = await db.user.findUnique({
    where: { email: parsed.data.email },
    include: { memberships: { orderBy: { id: "asc" }, take: 1 } },
  });
  const ok = user && (await bcrypt.compare(parsed.data.password, user.passwordHash));
  if (!user || !ok || user.memberships.length === 0) return { error: "Email atau kata sandi salah" };

  await createSession({ userId: user.id, companyId: user.memberships[0].companyId });
  redirect("/app");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
