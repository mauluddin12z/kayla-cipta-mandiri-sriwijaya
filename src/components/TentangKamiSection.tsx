import Image from "next/image";
import { SITE } from "@/lib/constants";

export function TentangKamiSection() {
  return (
    <section id="tentang-kami" tabIndex={-1} aria-labelledby="about-heading" className="bg-brand-subtle px-6 py-14 sm:py-20">
      <div className="max-w-295 mx-auto grid items-center gap-10 md:grid-cols-2 lg:gap-20">
        <div className="relative">
          {/* Decorative bg block */}
          <div
            className="absolute -bottom-5 -left-5 w-full h-full rounded-3xl bg-brand-blue/10"
            aria-hidden="true"
          />
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-4/3">
            <Image
              src="/hero/hero-bg.jpg"
              alt=""
              fill
              className="object-cover object-center"
              sizes="(max-width: 767px) 100vw, (max-width: 1280px) 50vw, 550px"
            />
            {/* Dark overlay for contrast */}
            <div className="absolute inset-0 bg-brand-navy/40" />
            {/* Tagline overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-brand-navy/90 to-transparent">
              <p className="m-0 text-brand-yellow font-black uppercase text-lg tracking-wide">
                {SITE.tagline}
              </p>
              <p className="m-0 text-white/80 text-sm mt-0.5">{SITE.name}</p>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Text content ── */}
        <div className="flex flex-col gap-5">
          <h2 id="about-heading" className="m-0 text-3xl sm:text-4xl font-extrabold text-brand-navy leading-tight">
            Tentang Kayla Hotel Academy
          </h2>

          <p className="m-0 text-brand-muted text-lg leading-relaxed">
            Kayla Hotel Academy adalah lembaga pelatihan kerja perhotelan di
            Palembang yang membantu peserta mempersiapkan diri untuk peluang
            karier di hotel, restoran, dan kapal pesiar.
          </p>
          <p className="m-0 text-brand-muted text-base leading-relaxed">
            Fasilitas pelatihan berstandar industri mencakup front office,
            housekeeping, dapur, restoran, dan barista.
          </p>

          {/* CTA row */}
          <div className="flex flex-wrap gap-3 mt-1">
            <a
              href="/daftar"
              className="inline-flex items-center justify-center bg-brand-blue hover:bg-brand-navy text-white font-extrabold text-sm px-6 py-3 rounded-full shadow-md transition-colors"
            >
              Daftar Sekarang
            </a>
            <a
              href="#program"
              className="inline-flex items-center justify-center bg-transparent border-2 border-brand-border hover:border-brand-blue text-brand-navy font-bold text-sm px-6 py-3 rounded-full transition-colors"
            >
              Lihat unit kompetensi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
