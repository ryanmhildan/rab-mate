import { requireSession } from "@/lib/auth";
import { logout } from "../(auth)/actions";
import { AppHeader } from "./app-header";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, company } = await requireSession();

  const logoutForm = (
    <form action={logout}>
      <button className="flex min-h-11 w-full items-center gap-2 rounded-xl px-3 text-sm font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" />
        </svg>
        Keluar
      </button>
    </form>
  );

  return (
    <div className="relative isolate min-h-screen">
      {/* sapuan pastel biru ke krem, sama dengan hero landing */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px]" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,#e8f0ff_0%,#f6f8fc_45%,#fdf6ea_100%)] dark:bg-[linear-gradient(115deg,#0d1b36_0%,#0b1120_50%,#1a1508_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-paper" />
      </div>

      <AppHeader companyName={company.name} email={user.email} logoutSlot={logoutForm} />

      <main className="mx-auto w-full min-w-0 max-w-7xl px-4 pb-32 pt-4 sm:px-8 md:pb-16 md:pt-8">{children}</main>
    </div>
  );
}
