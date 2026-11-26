import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { COMPETENCY_PDF_HREF, type CompetencyProgram } from "@/lib/programs";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function getProgramMetadata(program: CompetencyProgram): Metadata {
  return {
    title: `${program.title} - ${SITE.fullName}`,
    description: program.description,
  };
}

export function ProgramDetails({ program }: Readonly<{ program: CompetencyProgram }>) {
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
            </header>

            <section aria-labelledby="units-heading" className="px-5 py-6 sm:px-8 sm:py-8">
              <h2 id="units-heading" className="text-xl font-extrabold">
                {program.units.length} unit kompetensi
              </h2>
              <ol className="mt-3 list-decimal divide-y divide-brand-border pl-7 text-base leading-relaxed marker:font-bold marker:text-brand-blue-hover">
                {program.units.map((unit) => (
                  <li key={typeof unit === "string" ? unit : unit.english} className="py-3 pl-2">
                    {typeof unit === "string" ? unit : (
                      <>
                        <span lang="en" className="block font-semibold">{unit.english}</span>
                        <span className="block text-brand-muted">{unit.indonesian}</span>
                      </>
                    )}
                  </li>
                ))}
              </ol>
              <a
                href={COMPETENCY_PDF_HREF}
                download
                className="btn mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-brand-yellow px-5 py-2.5 text-center text-sm font-extrabold text-brand-navy hover:bg-brand-yellow-hover"
              >
                Unduh PDF Unit Kompetensi
              </a>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
