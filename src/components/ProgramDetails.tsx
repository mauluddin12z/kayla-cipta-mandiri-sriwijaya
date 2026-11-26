import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import {
  COMPETENCY_PDF_HREF,
  COMPETENCY_PDF_LABEL,
  type CompetencyProgram,
} from "@/lib/programs";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

const BARISTA_GROUPS = [
  { start: 1, end: 4, title: "Persiapan alat dan area kerja" },
  { start: 5, end: 8, title: "Pembuatan dan penyajian kopi" },
  { start: 9, end: 12, title: "Pelayanan dan transaksi" },
  { start: 13, end: 16, title: "Kebersihan, keselamatan, dan komunikasi" },
] as const;

function getUnitRanges(count: number) {
  return Array.from({ length: Math.ceil(count / 10) }, (_, index) => {
    const start = index * 10 + 1;
    const end = Math.min(start + 9, count);
    const title = start === end ? `Unit ${start}` : `Unit ${start}–${end}`;
    return { start, end, title };
  });
}

export function getProgramMetadata(program: CompetencyProgram): Metadata {
  const title = `Unit Kompetensi ${program.title} | Kayla Hotel Academy`;
  const { description } = program;

  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export function ProgramDetails({ program }: Readonly<{ program: CompetencyProgram }>) {
  const isBarista = program.id === "barista";
  const groups = isBarista ? BARISTA_GROUPS : getUnitRanges(program.units.length);
  const defaultGroupStart = isBarista ? 5 : 1;

  return (
    <div className="flex min-h-screen flex-col bg-white text-brand-navy">
      <SiteHeader />
      <main id="konten-utama" tabIndex={-1} className="flex-1 bg-brand-subtle px-5 py-10 sm:px-6 sm:py-16">
        <div className="mx-auto flex max-w-3xl flex-col gap-5">
          <Link href="/#program" className="self-start text-sm font-bold text-brand-blue-hover underline underline-offset-4 hover:text-brand-navy">
            Kembali ke Bidang Kerja
          </Link>

          <article className="overflow-hidden rounded-[24px] border border-brand-border bg-white shadow-sm">
            <header className="border-b border-brand-border px-5 py-6 sm:px-8 sm:py-8">
              <h1 lang="en" className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">
                {program.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-brand-muted">
                {program.description}
              </p>
              <p className="mt-4 inline-flex rounded-full bg-brand-subtle px-3.5 py-1.5 text-sm font-extrabold text-brand-blue-hover">
                {program.units.length} unit kompetensi
              </p>
            </header>

            <section aria-labelledby="units-heading" className="px-5 py-6 sm:px-8 sm:py-8">
              <h2 id="units-heading" className="text-xl font-extrabold">
                Apa yang akan dipelajari?
              </h2>
              <div className="mt-4 space-y-3">
                {groups.map(({ start, end, title }) => (
                  <details
                    key={start}
                    name={`${program.id}-kompetensi`}
                    open={start === defaultGroupStart}
                    className="group rounded-xl border border-brand-border"
                  >
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 text-base font-bold hover:bg-brand-subtle group-open:rounded-b-none group-open:bg-brand-subtle [&::-webkit-details-marker]:hidden">
                      {title}
                      <span aria-hidden="true" className="mb-0.5 size-2 shrink-0 rotate-45 border-r-2 border-b-2 group-open:mb-0 group-open:rotate-225" />
                    </summary>
                    <ol
                      start={start}
                      className={`divide-y divide-brand-border border-t border-brand-border py-1 pr-4 pl-11 text-base leading-relaxed marker:font-bold marker:text-brand-blue-hover ${isBarista ? "list-[decimal-leading-zero]" : "list-decimal"}`}
                    >
                      {program.units.slice(start - 1, end).map((unit, index) => (
                        <li key={start + index} className="py-3 pl-1">
                          {typeof unit === "string" ? unit : (
                            <>
                              <span className="block font-semibold">{unit.indonesian}</span>
                              <span lang="en" className="mt-0.5 block text-sm text-brand-muted">{unit.english}</span>
                            </>
                          )}
                        </li>
                      ))}
                    </ol>
                  </details>
                ))}
              </div>
            </section>

            <footer className="border-t border-brand-border bg-brand-subtle/40 px-5 py-6 sm:px-8">
              <a
                href={COMPETENCY_PDF_HREF}
                download
                className="inline-flex min-h-11 items-center text-sm font-bold text-brand-blue-hover underline underline-offset-4 hover:text-brand-navy"
              >
                {COMPETENCY_PDF_LABEL}
              </a>
              <div className="mt-3 flex flex-wrap gap-3">
                <Link
                  href="/daftar"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-yellow px-4 py-2.5 text-sm font-extrabold text-brand-navy hover:bg-brand-yellow-hover"
                >
                  Daftar Sekarang
                </Link>
                <a
                  href={SITE.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-blue-hover px-4 py-2.5 text-sm font-bold text-brand-blue-hover hover:bg-brand-subtle"
                >
                  Tanya via WhatsApp
                </a>
              </div>
            </footer>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
