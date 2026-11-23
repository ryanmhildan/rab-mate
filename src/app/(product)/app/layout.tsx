import Link from "next/link";
import { Logo } from "../../(site)/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { requireSession } from "@/lib/auth";
import { logout } from "../(auth)/actions";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, company } = await requireSession();

  const logoutForm = (
    <form action={logout} className="mt-2">
      <button className="min-h-10 text-sm font-semibold text-slate-600 underline-offset-2 hover:text-red-700 hover:underline">Keluar</button>
    </form>
  );

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="no-print sticky top-0 hidden h-screen w-68 shrink-0 p-3 md:flex">
        <div className="glass flex w-full flex-col rounded-[22px] py-5">
          <div className="mb-8 flex items-center justify-between gap-2 pl-6 pr-4">
            <Link href="/app" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink">
              <Logo size={30} />
              RAB Mate
            </Link>
            <ThemeToggle />
          </div>
          <NavLinks id="desktop" />
          <div className="mx-3 mt-auto rounded-2xl bg-surface/70 px-4 py-3 text-sm ring-1 ring-line">
            <p className="truncate font-semibold text-ink">{company.name}</p>
            <p className="truncate text-slate-600">{user.email}</p>
            {logoutForm}
          </div>
        </div>
      </aside>

      <MobileNav companyName={company.name} logoutSlot={logoutForm} />

      <main className="mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-8 sm:px-6 md:px-10 md:py-10">{children}</main>
    </div>
  );
}
