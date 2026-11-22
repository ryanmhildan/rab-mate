import type { Metadata } from "next";
import { AuthForm } from "../auth-form";

export const metadata: Metadata = { title: "Masuk" };

export default function LoginPage() {
  return (
    <>
      <h1 className="mb-1 text-lg font-semibold">Masuk</h1>
      <p className="mb-5 text-sm text-slate-500">Kelola RAB, invoice, dan BAST Anda.</p>
      <AuthForm mode="login" />
    </>
  );
}
