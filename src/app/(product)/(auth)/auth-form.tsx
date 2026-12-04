"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button, Field, Input } from "@/components/ui";
import { login, register, type AuthState } from "./actions";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(mode === "login" ? login : register, undefined);

  const v = state?.values;

  return (
    <form action={action} className="space-y-5">
      {mode === "register" && (
        <>
          <Field label="Nama lengkap">
            <Input name="name" required autoComplete="name" defaultValue={v?.name} key={`n-${v?.name}`} />
          </Field>
          <Field label="Nama perusahaan" hint="Bisa diubah nanti di Pengaturan">
            <Input name="companyName" required placeholder="Nama perusahaan Anda" defaultValue={v?.companyName} key={`c-${v?.companyName}`} />
          </Field>
        </>
      )}
      <Field label="Email">
        <Input name="email" type="email" required autoComplete="email" defaultValue={v?.email} key={`e-${v?.email}`} />
      </Field>
      <Field label="Kata sandi">
        <Input
          name="password"
          type="password"
          required
          minLength={mode === "register" ? 8 : 1}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
        />
      </Field>

      {state?.error && <p role="alert" className="rounded-ctl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{state.error}</p>}

      <Button type="submit" disabled={pending} className="min-h-11 w-full">
        {pending ? "Memproses..." : mode === "login" ? "Masuk" : "Daftar gratis"}
      </Button>

      {mode === "register" && (
        <p className="text-center text-xs leading-relaxed text-slate-600">
          Dengan mendaftar, Anda menyetujui{" "}
          <Link href="/syarat" target="_blank" className="font-semibold text-slate-700 underline underline-offset-2 hover:text-ink">Syarat Layanan</Link> dan{" "}
          <Link href="/privasi" target="_blank" className="font-semibold text-slate-700 underline underline-offset-2 hover:text-ink">Kebijakan Privasi</Link>.
        </p>
      )}

      <p className="text-center text-sm text-slate-600">
        {mode === "login" ? (
          <>
            Belum punya akun? <Link href="/register" className="font-semibold text-brand-700 dark:text-[#93c5fd] underline-offset-2 hover:underline">Daftar</Link>
          </>
        ) : (
          <>
            Sudah punya akun? <Link href="/login" className="font-semibold text-brand-700 dark:text-[#93c5fd] underline-offset-2 hover:underline">Masuk</Link>
          </>
        )}
      </p>
    </form>
  );
}
