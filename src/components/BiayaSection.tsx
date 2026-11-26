import { FEES } from "@/lib/constants";

export function BiayaSection() {
  return (
    <section
      id="biaya"
      tabIndex={-1}
      aria-labelledby="fees-heading"
      className="bg-brand-blue-hover px-6 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-xl overflow-hidden rounded-[28px] bg-white text-brand-navy shadow-xl">
        <div className="bg-brand-yellow px-6 py-6 sm:px-9 sm:py-8">
          <h2 id="fees-heading" className="text-lg font-bold">
            Biaya pelatihan
          </h2>
          <p className="mt-2 text-[clamp(1.875rem,9vw,2.25rem)] font-extrabold leading-tight tracking-tight sm:text-5xl">
            {FEES.total}
          </p>
        </div>

        <div className="space-y-4 px-6 py-6 text-base leading-relaxed sm:px-9 sm:py-8">
          <p className="text-brand-muted">
            Biaya pelatihan sudah mencakup fasilitas berikut.
          </p>
          <ul className="list-disc space-y-2 pl-5 font-semibold marker:text-brand-blue-hover">
            {FEES.feeItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
