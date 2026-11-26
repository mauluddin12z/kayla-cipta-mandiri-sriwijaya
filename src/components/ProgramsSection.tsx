import type { ReactElement, SVGProps } from "react";
import Link from "next/link";
import { BATIQA_MOU_SLUG } from "@/lib/constants";
import {
  COMPETENCY_PDF_HREF,
  COMPETENCY_PDF_LABEL,
  PROGRAMS,
  type ProgramIconKey,
} from "@/lib/programs";
import {
  PersonIcon,
  HousekeepingIcon,
  RestaurantIcon,
  CoffeeIcon,
  ChatIcon,
  ChefHatIcon,
} from "@/components/icons";

const ICON_MAP: Record<
  ProgramIconKey,
  (p: SVGProps<SVGSVGElement>) => ReactElement
> = {
  person: PersonIcon,
  housekeeping: HousekeepingIcon,
  kitchen: ChefHatIcon,
  restaurant: RestaurantIcon,
  coffee: CoffeeIcon,
  chat: ChatIcon,
};

export function ProgramsSection() {
  return (
    <section
      id="program"
      tabIndex={-1}
      aria-labelledby="programs-heading"
      className="bg-white px-6 py-14 sm:py-20"
    >
      <div className="max-w-295 mx-auto flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-col gap-3">
            <h2
              id="programs-heading"
              className="m-0 text-3xl sm:text-4xl lg:text-[42px] leading-tight font-extrabold tracking-tight"
            >
              Bidang Kerja Perhotelan
            </h2>
            <p className="text-base leading-relaxed text-brand-muted">
              Ringkasan unit kompetensi dari dokumen Kayla Hotel Academy.
            </p>
          </div>
          <a
            href={COMPETENCY_PDF_HREF}
            download
            className="btn inline-flex items-center justify-center rounded-full bg-brand-yellow px-6 py-3 text-sm font-extrabold text-brand-navy hover:bg-brand-yellow-hover"
          >
            {COMPETENCY_PDF_LABEL}
          </a>
        </div>

        <ul role="list" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program) => {
            const Icon = ICON_MAP[program.icon];
            return (
              <li
                key={program.id}
                className="flex flex-col gap-3 rounded-[22px] border-2 border-brand-border bg-white p-6"
              >
                <div
                  aria-hidden="true"
                  className="flex size-13 items-center justify-center rounded-full bg-brand-yellow shadow-sm"
                >
                  <Icon
                    className="size-6.5 text-brand-navy"
                  />
                </div>
                <h3 lang="en" className="m-0 text-lg font-extrabold">
                  {program.title}
                </h3>
                {"units" in program && (
                  <>
                    <p className="text-base leading-relaxed text-brand-muted">
                      {program.description}
                    </p>
                    <Link
                      href={`/bidang-kerja/${program.id}`}
                      className="mt-auto flex min-h-11 items-center self-start text-sm font-extrabold text-brand-blue-hover underline underline-offset-4 hover:text-brand-navy"
                    >
                      Lihat {program.units.length} unit kompetensi{" "}
                      <span lang="en" className="sr-only">{program.title}</span>
                    </Link>
                  </>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-brand-border bg-brand-subtle px-5 py-4 sm:px-6">
          <p className="max-w-2xl text-base leading-relaxed text-brand-navy">
            Kerja sama dengan Hotel Batiqa Palembang mencakup penyediaan tempat praktik kerja lapangan bagi peserta.
          </p>
          <Link
            href={`/kegiatan/${BATIQA_MOU_SLUG}`}
            className="inline-flex min-h-11 items-center text-sm font-bold text-brand-blue-hover underline underline-offset-4 hover:text-brand-navy"
          >
            Baca kerja sama dengan Hotel Batiqa
          </Link>
        </div>
      </div>
    </section>
  );
}
