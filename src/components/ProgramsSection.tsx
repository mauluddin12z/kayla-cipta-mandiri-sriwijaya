import type { ReactElement, SVGProps } from "react";
import { PROGRAMS } from "@/lib/constants";
import type { ProgramIconKey } from "@/lib/constants";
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
            href="/unit-kompetensi-kayla-hotel-academy.pdf"
            download
            className="btn inline-flex items-center justify-center rounded-full bg-brand-yellow px-6 py-3 text-sm font-extrabold text-brand-navy hover:bg-brand-yellow-hover"
          >
            Unduh PDF Unit Kompetensi
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROGRAMS.map((program) => {
            const Icon = ICON_MAP[program.icon];
            const isLanguage = program.id === "language";

            return (
              <div
                key={program.id}
                className={
                  isLanguage
                    ? "border-2 border-brand-blue-hover rounded-[22px] p-6 flex flex-col gap-4 bg-brand-blue-hover text-white shadow-md"
                    : "border-2 border-brand-border rounded-[22px] p-6 flex flex-col gap-4 bg-white"
                }
              >
                <div
                  aria-hidden="true"
                  className={`w-13 h-13 rounded-full flex items-center justify-center shadow-sm ${isLanguage ? "bg-white" : "bg-brand-yellow"}`}
                >
                  <Icon
                    className={`w-6.5 h-6.5 ${isLanguage ? "text-brand-blue" : "text-brand-navy"}`}
                  />
                </div>
                <h3 lang="en" className="m-0 text-lg font-extrabold">
                  {program.title}
                </h3>
                {"units" in program && (
                  <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-brand-muted marker:text-brand-blue">
                    {program.units.map((unit) => (
                      <li key={unit}>{unit}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
