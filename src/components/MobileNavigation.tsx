"use client";

import { useRef } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

export function MobileNavigation() {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const menuButton = useRef<HTMLElement>(null);

  function closeMenu() {
    if (disclosure.current?.open) {
      disclosure.current.open = false;
      menuButton.current?.focus({ preventScroll: true });
    }
  }

  return (
    <details
      ref={disclosure}
      className="group lg:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && disclosure.current?.open) {
          event.preventDefault();
          closeMenu();
        }
      }}
    >
      <summary
        ref={menuButton}
        className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-brand-border px-3 text-sm font-bold text-brand-navy hover:bg-brand-subtle [&::-webkit-details-marker]:hidden"
      >
        Menu
        <span aria-hidden="true" className="mb-0.5 size-2 rotate-45 border-r-2 border-b-2 group-open:mb-0 group-open:rotate-225" />
      </summary>
      <nav
        aria-label="Navigasi utama"
        className="absolute top-full right-4 left-4 mt-2 max-h-[70dvh] overflow-y-auto rounded-2xl border border-brand-border bg-white p-3 text-base font-semibold shadow-lg sm:right-6 sm:left-auto sm:w-72"
      >
        <ul role="list" className="grid gap-1">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onNavigate={closeMenu}
                className="block rounded-lg px-3 py-3 hover:bg-brand-subtle"
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="sm:hidden">
            <Link
              href="/daftar"
              onNavigate={closeMenu}
              className="mt-1 block rounded-xl bg-brand-blue-hover px-3 py-3 text-center text-white"
            >
              Daftar Sekarang
            </Link>
          </li>
        </ul>
      </nav>
    </details>
  );
}
