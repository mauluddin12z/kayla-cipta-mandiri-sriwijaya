import { SITE } from "@/lib/constants";

export function CtaSection() {
  return (
    <section aria-labelledby="cta-heading" className="bg-brand-yellow px-6 py-14 sm:py-20">
      <div className="max-w-295 mx-auto flex flex-wrap items-center justify-between gap-8">
        <div className="basis-md grow flex flex-col gap-3">
          <h2
            id="cta-heading"
            className="m-0 text-3xl sm:text-4xl lg:text-[44px] leading-tight font-extrabold tracking-tight text-brand-navy"
          >
            Pendaftaran Pelatihan Kerja
          </h2>
          <p className="m-0 text-lg leading-relaxed font-semibold text-brand-navy">
            Isi formulir pendaftaran atau hubungi kami melalui WhatsApp untuk
            menanyakan informasi pelatihan.
          </p>
        </div>

        <div className="flex flex-wrap gap-3.5">
          <a
            id="cta-register"
            className="btn inline-flex items-center justify-center bg-brand-navy hover:bg-brand-navy-dark text-white font-extrabold text-base px-[30px] py-4 rounded-full shadow-md"
            href="/daftar"
          >
            Daftar Sekarang
          </a>
          <a
            id="cta-whatsapp"
            className="btn inline-flex items-center justify-center bg-transparent hover:bg-brand-navy/10 text-brand-navy font-extrabold text-base px-7 py-3.5 rounded-full border-2 border-brand-navy"
            href={SITE.phoneHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
