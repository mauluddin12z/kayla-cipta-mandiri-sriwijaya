import Image from "next/image";
import { SITE } from "@/lib/constants";

const VENUE_CHIPS = [
  { label: "Hotel", image: "/hero/hero-hotel.png" },
  { label: "Restoran", image: "/hero/hero-restaurant.png" },
  { label: "Kapal Pesiar", image: "/hero/hero-cruise.png" },
];

const DESTINATIONS = [
  { label: "Jepang", flag: "🇯🇵" },
  { label: "Korea", flag: "🇰🇷" },
];

export function HeroSection() {
  return (
    <section className="relative flex items-end overflow-hidden bg-brand-navy py-20">
      {/* ── Layer 1: Background photo ── */}
      <Image
        src="/hero/hero-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        preload
        className="object-cover object-center opacity-45 select-none sm:opacity-35"
        aria-hidden="true"
      />

      {/* ── Layer 2: Left-dominant background gradient (ensures text readability) ── */}
      <div
        className="pointer-events-none absolute inset-0 z-1 bg-linear-to-r from-brand-navy via-brand-navy/85 sm:to-brand-navy/50 lg:to-transparent"
        aria-hidden="true"
      />

      {/* Bottom-left decorative circle */}
      <div
        className="absolute -left-16 -bottom-20 w-72 h-72 rounded-full border-30 border-brand-yellow opacity-15 pointer-events-none z-1"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex w-full max-w-295 flex-col items-end justify-between gap-8 px-5 sm:px-6 lg:flex-row">
        {/* LEFT COLUMN */}
        <div className="relative z-30 flex w-full flex-col gap-4 py-7 sm:gap-6 sm:py-12 lg:w-[56%] lg:py-16 xl:w-[54%]">
          {/* Main headline */}
          <h1
            className="m-0 text-[clamp(1.75rem,8.2vw,3rem)] font-black leading-[1.02] tracking-tight text-brand-yellow uppercase sm:text-5xl xl:text-[4rem]"
            style={{ textShadow: "0 4px 24px rgba(14,35,84,0.5)" }}
          >
            <span className="sr-only">
              Pelatihan perhotelan Kayla Hotel Academy di Palembang.{" "}
            </span>
            <span className="block">Kuliah Singkat</span>{" "}
            <span className="block">
              <span className="text-white">Kerja</span> Mendunia
            </span>
          </h1>

          {/* Introduction */}
          <p className="m-0 max-w-115 text-base leading-relaxed font-medium text-white/90 sm:text-xl">
            Pelatihan kerja perhotelan untuk peluang karier di{" "}
            <span className="text-brand-yellow font-bold">hotel</span>,{" "}
            <span className="text-brand-yellow font-bold">restoran</span>, dan{" "}
            <span className="text-brand-yellow font-bold">kapal pesiar</span>.
          </p>

          <div className="flex flex-wrap gap-2.5 sm:gap-3.5">
            <a
              href="/daftar"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-yellow px-3.5 py-2.5 text-sm font-extrabold text-brand-navy shadow-lg transition-colors hover:bg-brand-yellow-hover sm:px-6 sm:py-3.5 sm:text-base"
            >
              Daftar Sekarang
            </a>
            <a
              href={SITE.phoneHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-white px-3.5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10 sm:px-6 sm:py-3 sm:text-base"
            >
              Tanya via WhatsApp
            </a>
          </div>

          {/* Venue chips */}
          <div className="grid w-fit max-w-full grid-cols-3 gap-2.5">
            {VENUE_CHIPS.map((chip) => (
              <span
                key={chip.label}
                className="flex w-full max-w-24 flex-col items-center gap-1 rounded-lg border border-white/30 bg-white/15 p-2 text-center text-xs font-semibold text-white backdrop-blur-sm"
              >
                {chip.label}
                <Image
                  src={chip.image}
                  alt=""
                  className="size-11 object-contain sm:size-16"
                  width={100}
                  height={100}
                />
              </span>
            ))}
          </div>

          {/* Destinations */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-xs font-bold tracking-wide text-brand-yellow uppercase sm:text-sm">
              Peluang Karier Internasional
            </span>
            <div className="flex gap-2.5">
              {DESTINATIONS.map((dest) => (
                <span
                  key={dest.label}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-yellow px-2.5 py-1 text-xs font-extrabold text-brand-navy shadow sm:px-4 sm:py-1.5 sm:text-sm"
                >
                  <span aria-hidden="true">{dest.flag}</span>
                  {dest.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: aligned to right, flush bottom */}
        <div className="w-full lg:w-[44%] xl:w-[46%] hidden lg:flex justify-end items-end self-end relative z-10">
          <div className="relative aspect-[6/5] w-full max-w-132.5">
            <Image
              src="/hero/hero-people.png"
              alt="Profesional perhotelan"
              fill
              className="object-contain object-bottom select-none"
              sizes="(max-width: 1279px) 44vw, 530px"
            />
          </div>
        </div>
      </div>

      {/* Fade the bottom edge of the desktop portrait into the background. */}
      <div
        className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
        style={{
          background: [
            /* Bottom gradient to smoothly close the bottom edge of hero-people */
            "linear-gradient(to top, #0e2354 0%, #0e2354 15%, #0e235480 25%, transparent 28%)",
            /* Subtle top vignette */
            "linear-gradient(to bottom, #0e235466 0%, transparent 12%)",
          ].join(", "),
        }}
        aria-hidden="true"
      />
    </section>
  );
}
