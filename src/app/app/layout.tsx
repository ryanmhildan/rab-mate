import Link from "next/link";
import { requireSession } from "@/lib/auth";
import { logout } from "../(auth)/actions";
import { NavLinks } from "./nav-links";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, company } = await requireSession();

  return (
    <div className="flex min-h-screen">
      <aside className="no-print sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
        <Link href="/app" className="px-5 py-5 text-lg font-semibold tracking-tight">
          RAB<span className="text-brand-600">Mate</span>
        </Link>
        <NavLinks />
        <div className="mt-auto border-t border-slate-200 p-4 text-sm">
          <p className="truncate font-medium text-slate-800">{company.name}</p>
          <p className="truncate text-slate-500">{user.email}</p>
          <form action={logout} className="mt-3">
            <button className="text-slate-500 hover:text-red-600">Keluar</button>
          </form>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:hidden">
          <Link href="/app" className="font-semibold">
            RAB<span className="text-brand-600">Mate</span>
          </Link>
          <form action={logout}>
            <button className="text-sm text-slate-500">Keluar</button>
          </form>
        </header>
        <div className="no-print border-b border-slate-200 bg-white md:hidden">
          <NavLinks horizontal />
        </div>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
