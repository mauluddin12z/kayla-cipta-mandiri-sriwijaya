import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { MobileNavigation } from "./MobileNavigation";

export function SiteHeader() {
  return (
    <header className="px-4 py-3 sm:px-6 border-b border-brand-border sticky top-0 z-50 backdrop-blur-md bg-white/95">
      <a href="#konten-utama" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-10 focus:rounded-lg focus:bg-brand-navy focus:px-4 focus:py-3 focus:text-white">
        Lewati ke konten utama
      </a>
      <div className="max-w-295 mx-auto flex items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3 no-underline">
          <div
            className="size-10 shrink-0 rounded-xl flex items-center justify-center sm:size-12"
          >
            <Image src="/logo.svg" alt="" width={100} height={100} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-extrabold text-sm sm:text-base text-brand-navy">
              {SITE.name}
            </span>
            <span className="hidden min-[360px]:inline font-semibold text-xs text-brand-muted">
              {SITE.tagline}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-5 text-[15px] font-semibold lg:flex xl:gap-7"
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
        <div className="flex shrink-0 items-center gap-3">
          <Link
            id="nav-cta"
            className="btn hidden items-center justify-center bg-brand-blue-hover hover:bg-brand-navy text-white px-5 py-3 rounded-full text-sm font-bold shadow-md transition-colors sm:inline-flex"
            href="/daftar"
          >
            Daftar Sekarang
          </Link>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
