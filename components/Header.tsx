"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, school } from "@/lib/site-data";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-yellow-600 bg-gray-950/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-yellow-500 bg-gradient-to-br from-gray-200 to-yellow-400 text-2xl shadow-lg">
            🪔
          </div>
          <div className="min-w-0">
            <p className="truncate text-xl font-bold text-yellow-400 sm:text-2xl">{school.shortName}</p>
            <p className="-mt-1 hidden truncate text-xs text-gray-400 sm:block">{school.name.replace(school.shortName, "").trim()}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {navItems.map((item) => {
            const active = item.href === pathname || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition hover:-translate-y-0.5 hover:text-yellow-400 ${active ? "text-yellow-400" : "text-gray-300"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#donation"
            className="hidden rounded-full bg-yellow-500 px-5 py-2.5 text-sm font-semibold text-gray-950 transition hover:bg-yellow-400 sm:inline-flex"
          >
            လှူဒါန်းရန်
          </Link>
          <button
            type="button"
            aria-label="Open navigation"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-md border border-gray-700 text-xl text-gray-100 md:hidden"
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-gray-800 bg-gray-950 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-3 text-base">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-md px-2 py-2 text-gray-200 hover:bg-gray-900 hover:text-yellow-400">
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
