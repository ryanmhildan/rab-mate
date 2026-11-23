"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { IconClose, IconMenu } from "@/components/icons";
import { easeOut } from "@/components/motion";
import { Logo } from "../../(site)/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { NavLinks } from "./nav-links";

/** Laci menu untuk ponsel: tombol pemicu, Escape menutup, fokus kembali ke pemicu. */
export function MobileNav({ companyName, logoutSlot }: { companyName: string; logoutSlot: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <header className="glass-strong no-print sticky top-0 z-30 flex items-center justify-between px-4 py-2 text-ink md:hidden">
        <Link href="/app" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <Logo size={28} />
          RAB Mate
        </Link>
        <div className="flex items-center gap-2">
        <ThemeToggle />
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Buka menu"
          className="grid h-11 w-11 place-items-center rounded-ctl hover:bg-surface/80"
        >
          <IconMenu />
        </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-40 md:hidden">
            <motion.div
              className="absolute inset-0 bg-slate-900/30 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="glass-strong absolute inset-y-0 left-0 flex w-[82%] max-w-xs flex-col py-4 text-ink"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.32, ease: easeOut }}
            >
              <div className="mb-6 flex items-center justify-between px-6">
                <span className="flex items-center gap-2 text-lg font-bold tracking-tight">
                  <Logo size={28} />
                  RAB Mate
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Tutup menu"
                  className="grid h-11 w-11 place-items-center rounded-ctl hover:bg-surface/80"
                >
                  <IconClose />
                </button>
              </div>
              <NavLinks id="mobile" onNavigate={() => setOpen(false)} />
              <div className="mt-auto border-t border-line px-6 pt-4 text-sm">
                <p className="truncate font-semibold">{companyName}</p>
                {logoutSlot}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
