import type { ReactElement, SVGProps } from "react";
import Link from "next/link";
import { FEES, SITE, type FeeFacilityIconKey } from "@/lib/constants";
import {
  ArrowRightIcon,
  BookIcon,
  BuildingIcon,
  CalendarIcon,
  CertificateIcon,
  CheckmarkIcon,
  MapIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  ShirtIcon,
  ToolsIcon,
} from "@/components/icons";

const FACILITY_ICON_MAP: Record<
  FeeFacilityIconKey,
  (props: SVGProps<SVGSVGElement>) => ReactElement
> = {
  certificate: CertificateIcon,
  book: BookIcon,
  shirt: ShirtIcon,
  tools: ToolsIcon,
  map: MapIcon,
};

const SUMMARY_BENEFITS = [
  "6 Bulan pendidikan & pelatihan praktik di Kayla Hotel Academy",
  "6 Bulan pengarahan program magang di hotel-hotel Malaysia*",
  "Sudah termasuk 5 fasilitas inti pelatihan (sertifikasi hingga seragam)",
] as const;

export function BiayaSection() {
  const whatsappConsultHref = `${SITE.phoneHref}?text=${encodeURIComponent(
    FEES.whatsappConsultMessage,
  )}`;

  return (
    <section
      id="biaya"
      tabIndex={-1}
      aria-labelledby="fees-heading"
      className="relative overflow-hidden bg-brand-navy px-5 py-16 text-white sm:px-6 sm:py-22"
    >
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-brand-blue/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 size-80 rounded-full border-24 border-brand-yellow/10"
      />

      <div className="relative mx-auto flex max-w-295 flex-col gap-10 lg:gap-12">
        {/* ── Section Header: Value & Duration Framing ── */}
        <div className="flex max-w-3xl flex-col gap-3.5">
          <h2
            id="fees-heading"
            className="m-0 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]"
          >
            Biaya &amp; Alur Program{" "}
            <span className="text-brand-yellow">1 Tahun Siap Kerja</span>
          </h2>

          <p className="m-0 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Investasi pendidikan vokasi perhotelan yang terarah selama 12 bulan,
            menggabungkan penguasaan keterampilan praktik di kampus dengan
            pengalaman magang industri di luar negeri.
          </p>
        </div>

        {/* ── Main 2-Column CRO Layout ── */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-9">
          {/* LEFT COLUMN: 1-Year Roadmap (6+6 Months) + Included Facilities */}
          <div className="flex flex-col gap-7 lg:col-span-7">
            {/* 1. Visual 1-Year Duration Split Bar & Phase Cards */}
            <div className="rounded-[26px] border border-white/15 bg-brand-navy-dark/80 p-5 shadow-xl backdrop-blur-sm sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="m-0 text-lg font-extrabold text-white sm:text-xl">
                  Tahapan Program {FEES.totalDuration}
                </h3>
                <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-bold text-brand-yellow">
                  6 Bulan + 6 Bulan
                </span>
              </div>

              {/* Visual 50/50 Duration Timeline Bar */}
              <div
                aria-hidden="true"
                className="mt-4 grid sm:grid-cols-2 grid-cols-1 gap-1.5 rounded-2xl bg-brand-navy/80 p-1.5"
              >
                <div className="flex items-center justify-between gap-2 rounded-xl bg-brand-blue px-3 py-2 text-xs font-extrabold text-white sm:px-4">
                  <span className="truncate">Pendidikan &amp; Pelatihan</span>
                  <span className="shrink-0 rounded bg-brand-navy/35 px-1.5 py-0.5 text-[11px]">
                    6 Bulan
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-xl bg-brand-yellow px-3 py-2 text-xs font-extrabold text-brand-navy sm:px-4">
                  <span className="truncate">Magang Malaysia</span>
                  <span className="shrink-0 rounded bg-brand-navy/15 px-1.5 py-0.5 text-[11px]">
                    6 Bulan
                  </span>
                </div>
              </div>

              {/* 2 Sequential Phase Cards */}
              <ol className="m-0 mt-5 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
                {FEES.phases.map((phase, idx) => {
                  const isInternational = idx === 1;
                  return (
                    <li
                      key={phase.step}
                      className={`flex flex-col gap-3 rounded-2xl border border-white/15 p-5 ${
                        isInternational
                          ? " bg-brand-navy/75"
                          : " bg-brand-navy/55"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                            isInternational
                              ? "bg-brand-yellow text-brand-navy"
                              : "bg-brand-blue text-white"
                          }`}
                        >
                          {phase.step}
                        </span>
                        <span className="text-xs font-bold text-white/75">
                          {phase.months}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="m-0 text-base leading-snug font-extrabold text-white sm:text-lg">
                            {phase.title}
                          </h4>
                          {"badge" in phase && phase.badge && (
                            <span className="rounded-md bg-white/12 px-2 py-0.5 text-[11px] font-bold text-brand-yellow">
                              {phase.badge}
                            </span>
                          )}
                        </div>
                        <p className="m-0 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-yellow/95">
                          {isInternational ? (
                            <MapPinIcon className="size-3.5 shrink-0" />
                          ) : (
                            <BuildingIcon className="size-3.5 shrink-0" />
                          )}
                          <span>{phase.location}</span>
                        </p>
                      </div>

                      <p className="m-0 text-sm leading-relaxed text-white/85">
                        {phase.description}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* 2. Tangible Facilities Value Stack */}
            <div className="rounded-[26px] border border-white/15 bg-brand-navy-dark/80 p-5 shadow-xl backdrop-blur-sm sm:p-7">
              <div className="flex flex-col gap-1">
                <h3 className="m-0 text-lg font-extrabold text-white sm:text-xl">
                  Fasilitas Pelatihan yang Sudah Termasuk
                </h3>
                <p className="m-0 text-sm text-white/80">
                  Biaya pelatihan sudah mencakup seluruh perlengkapan dan
                  fasilitas pembelajaran inti berikut:
                </p>
              </div>

              <ul
                role="list"
                className="m-0 mt-5 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2"
              >
                {FEES.facilities.map((item) => {
                  const Icon = FACILITY_ICON_MAP[item.icon];
                  return (
                    <li
                      key={item.label}
                      className="flex items-start gap-3.5 rounded-2xl border border-white/12 bg-brand-navy/60 p-4"
                    >
                      <div
                        aria-hidden="true"
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-yellow text-brand-navy shadow-sm"
                      >
                        <Icon className="size-5" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-extrabold text-white sm:text-[15px]">
                          {item.label}
                        </span>
                        <span className="text-xs leading-relaxed text-white/75">
                          {item.description}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN: High-Contrast Conversion Pricing Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-[28px] bg-white text-brand-navy shadow-2xl">
              {/* Price Anchor Header */}
              <div className="bg-brand-yellow px-6 py-7 sm:px-8 sm:py-8">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy px-3 py-1 text-xs font-extrabold tracking-wide text-brand-yellow uppercase">
                  <span>Paket Program 1 Tahun</span>
                </div>

                <p className="m-0 mt-3 text-sm font-bold text-brand-navy/85">
                  Total Biaya Pelatihan
                </p>

                <p className="m-0 mt-1 text-[clamp(2rem,8.5vw,2.75rem)] leading-none font-black tracking-tight text-brand-navy sm:text-5xl">
                  {FEES.total}
                </p>

                <p className="m-0 mt-3 text-xs leading-relaxed font-bold text-brand-navy/90 sm:text-sm">
                  {FEES.durationSummary}
                </p>
              </div>

              {/* Conversion Body */}
              <div className="flex flex-col gap-6 px-6 py-6 sm:px-8 sm:py-8">
                {/* Registration Window Urgency / Availability Pill */}
                <div className="flex items-center gap-2.5 rounded-2xl border border-brand-border bg-brand-subtle px-4 py-3">
                  <CalendarIcon className="size-5 shrink-0 text-brand-blue-hover" />
                  <p className="m-0 text-xs leading-snug font-bold text-brand-navy sm:text-sm">
                    Periode pendaftaran dibuka:{" "}
                    <span className="text-brand-blue-hover">
                      {SITE.registrationPeriod}
                    </span>
                  </p>
                </div>

                {/* Quick Decision Checklist */}
                <ul
                  role="list"
                  className="m-0 flex list-none flex-col gap-3 p-0"
                >
                  {SUMMARY_BENEFITS.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white"
                      >
                        <CheckmarkIcon className="size-3" />
                      </span>
                      <span className="text-sm leading-snug font-semibold text-brand-navy">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-col gap-3">
                  <Link
                    href="/daftar"
                    className="btn inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-navy px-6 py-3.5 text-center text-sm font-extrabold text-white shadow-lg hover:bg-brand-navy-dark sm:text-base"
                  >
                    <span>Daftar Program Sekarang</span>
                    <ArrowRightIcon className="size-4.5 shrink-0" />
                  </Link>

                  <a
                    href={whatsappConsultHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-brand-navy bg-white px-6 py-3 text-center text-sm font-extrabold text-brand-navy hover:bg-brand-subtle sm:text-base"
                  >
                    <PhoneIcon className="size-4.5 shrink-0" />
                    <span>Konsultasi Biaya via WhatsApp</span>
                  </a>
                </div>

                {/* Transparent Compliance & Trust Note */}
                <div className="flex items-start gap-2.5 border-t border-brand-border pt-4">
                  <ShieldCheckIcon className="mt-0.5 size-4.5 shrink-0 text-brand-muted" />
                  <p className="m-0 text-xs leading-relaxed text-brand-muted">
                    *{FEES.placementNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
