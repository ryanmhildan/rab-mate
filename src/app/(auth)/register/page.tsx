import type { Metadata } from "next";
import { AuthForm } from "../auth-form";

export const metadata: Metadata = { title: "Daftar" };

export default function RegisterPage() {
  return (
    <>
      <h1 className="mb-1 text-lg font-semibold">Buat akun</h1>
      <p className="mb-5 text-sm text-slate-500">Gratis. Pakai kop dan cap perusahaan Anda sendiri.</p>
      <AuthForm mode="register" />
    </>
  );
}
