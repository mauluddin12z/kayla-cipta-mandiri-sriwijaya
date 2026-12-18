import type { Metadata } from "next";
import {
  SiteHeader,
  HeroSection,
  TentangKamiSection,
  BiayaSection,
  ProgramsSection,
  ActivitiesSection,
  SocialMediaSection,
  RequirementsSection,
  JapanInternshipSection,
  CtaSection,
  SiteFooter,
} from "@/components";
import { SITE } from "@/lib/constants";

const title = "Kayla Hotel Academy Palembang | Pelatihan Perhotelan";
const description =
  "Informasi bidang pelatihan perhotelan, unit kompetensi, biaya, dan persyaratan pendaftaran Kayla Hotel Academy di Palembang.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

/**
 * Homepage — assembles page-level sections in document order.
 * All business data lives in `src/lib/constants.ts`.
 * All presentational logic lives in `src/components/`.
 */
export default function HomePage() {
  return (
    <div className="w-full bg-white text-brand-navy">
      <SiteHeader />

      <main id="konten-utama" tabIndex={-1}>
        <p className="bg-brand-yellow px-2 py-2 text-center text-sm font-bold sm:px-4">
          Pendaftaran peserta baru: <span className="whitespace-nowrap">{SITE.registrationPeriod}</span>
        </p>
        <HeroSection />
        <TentangKamiSection />
        <ProgramsSection />
        <BiayaSection />
        <ActivitiesSection />
        <SocialMediaSection />
        <RequirementsSection />
        <JapanInternshipSection />
        <CtaSection />
      </main>

      <SiteFooter />
    </div>
  );
}
