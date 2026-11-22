"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button, Field, Input } from "@/components/ui";
import { login, register, type AuthState } from "./actions";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(mode === "login" ? login : register, undefined);

  return (
    <form action={action} className="space-y-4">
      {mode === "register" && (
        <>
          <Field label="Nama lengkap">
            <Input name="name" required autoComplete="name" />
          </Field>
          <Field label="Nama perusahaan" hint="Bisa diubah nanti di Pengaturan">
            <Input name="companyName" required placeholder="CV Maju Bangun" />
          </Field>
        </>
      )}
      <Field label="Email">
        <Input name="email" type="email" required autoComplete="email" />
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

      {state?.error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>}

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Memproses..." : mode === "login" ? "Masuk" : "Daftar gratis"}
      </Button>

      <p className="text-center text-sm text-slate-500">
        {mode === "login" ? (
          <>
            Belum punya akun? <Link href="/register" className="font-medium text-brand-600">Daftar</Link>
          </>
        ) : (
          <>
            Sudah punya akun? <Link href="/login" className="font-medium text-brand-600">Masuk</Link>
          </>
        )}
      </p>
    </form>
  );
}
