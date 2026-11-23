import type { Metadata } from "next";
import { AuthForm } from "../auth-form";

export const metadata: Metadata = { title: "Daftar" };

export default function RegisterPage() {
  return (
    <>
      <h1 className="mb-2 text-3xl font-semibold tracking-tight">Buat akun</h1>
      <p className="mb-8 text-slate-600">Gratis. Pakai kop dan cap perusahaan Anda sendiri.</p>
      <AuthForm mode="register" />
    </>
  );
}
