import type { Metadata } from "next";
import { AuthForm } from "../auth-form";

export const metadata: Metadata = { title: "Masuk" };

export default function LoginPage() {
  return (
    <>
      <h1 className="mb-2 text-3xl font-semibold tracking-tight">Masuk</h1>
      <p className="mb-8 text-slate-600">Kelola RAB, invoice, dan BAST Anda.</p>
      <AuthForm mode="login" />
    </>
  );
}
