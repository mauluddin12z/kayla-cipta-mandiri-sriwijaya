import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { MobileNavigation } from "./MobileNavigation";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-white/95 px-3 py-2.5 backdrop-blur-md min-[390px]:px-4 sm:px-6 sm:py-3">
      <a href="#konten-utama" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-10 focus:rounded-lg focus:bg-brand-navy focus:px-4 focus:py-3 focus:text-white">
        Lewati ke konten utama
      </a>
      <div className="mx-auto flex max-w-295 items-center justify-between gap-2 lg:gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-1.5 no-underline min-[390px]:gap-2 sm:gap-3">
          <div
            className="size-8 shrink-0 rounded-xl flex items-center justify-center sm:size-12"
          >
            <Image src="/logo.svg" alt="" width={100} height={100} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[11px] font-extrabold tracking-tight text-brand-navy min-[390px]:text-xs sm:text-base sm:tracking-normal">
              {SITE.name}
            </span>
            <span className="hidden text-xs font-semibold text-brand-muted sm:inline">
              {SITE.tagline}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden shrink-0 items-center gap-5 whitespace-nowrap text-[15px] font-semibold lg:flex xl:gap-7"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="py-3 text-brand-navy hover:text-brand-blue-hover transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            id="nav-cta"
            className="btn inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-brand-blue-hover px-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-brand-navy lg:px-5"
            href="/daftar"
          >
            <span className="lg:hidden">Daftar</span>
            <span className="hidden lg:inline">Daftar Sekarang</span>
          </Link>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
