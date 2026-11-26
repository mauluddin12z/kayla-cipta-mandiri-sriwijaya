import {
  SiteHeader,
  HeroSection,
  TentangKamiSection,
  BiayaSection,
  ProgramsSection,
  ActivitiesSection,
  RequirementsSection,
  CtaSection,
  SiteFooter,
} from "@/components";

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
        <HeroSection />
        <TentangKamiSection />
        <ProgramsSection />
        <BiayaSection />
        <ActivitiesSection />
        <RequirementsSection />
        <CtaSection />
      </main>

      <SiteFooter />
    </div>
  );
}
