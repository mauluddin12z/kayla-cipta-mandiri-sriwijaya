"use client";

import { useId, useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/constants";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="lg:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          setIsOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <button
        ref={menuButton}
        type="button"
        aria-label="Menu navigasi"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
        className="group flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-brand-border px-3 text-sm font-bold text-brand-navy hover:bg-brand-subtle"
      >
        Menu
        <span aria-hidden="true" className="mb-0.5 size-2 rotate-45 border-r-2 border-b-2 group-aria-expanded:mb-0 group-aria-expanded:rotate-225" />
      </button>
      <nav
        id={menuId}
        aria-label="Navigasi utama"
        hidden={!isOpen}
        className="absolute inset-x-4 top-full mt-2 max-h-[70dvh] overflow-y-auto rounded-2xl border border-brand-border bg-white p-3 text-base font-semibold shadow-lg sm:right-6 sm:left-auto sm:w-72"
      >
        <ul role="list" className="grid gap-1">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-3 hover:bg-brand-subtle"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
