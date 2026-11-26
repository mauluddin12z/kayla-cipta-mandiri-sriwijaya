import { FEES } from "@/lib/constants";
import {
  CertificateIcon,
  BookIcon,
  ShirtIcon,
  ToolsIcon,
  MapIcon,
} from "@/components/icons";
import type { ReactElement, SVGProps } from "react";

type FeeIconKey = "certificate" | "book" | "shirt" | "tools" | "map";
const FEE_ICON_MAP: Record<
  FeeIconKey,
  (p: SVGProps<SVGSVGElement>) => ReactElement
> = {
  certificate: CertificateIcon,
  book: BookIcon,
  shirt: ShirtIcon,
  tools: ToolsIcon,
  map: MapIcon,
};

export function BiayaSection() {
  return (
    <section id="biaya" tabIndex={-1} aria-labelledby="fees-heading" className="bg-brand-blue-hover px-6 py-14 sm:py-20">
      <div className="max-w-295 mx-auto grid items-center gap-8 md:grid-cols-2 lg:gap-14">
        <div className="flex flex-col items-start gap-5">
          <h2 id="fees-heading" className="m-0 text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Biaya Pelatihan
          </h2>
          <p className="m-0 rounded-xl bg-brand-yellow px-5 py-3 text-2xl font-extrabold text-brand-navy shadow-sm sm:text-4xl">
            {FEES.total}
          </p>
        </div>

        {/* Right: fee card */}
        <div className="w-full max-w-115 bg-white text-brand-navy rounded-[28px] p-5 sm:p-8 flex flex-col gap-5.5 shadow-[0_24px_60px_rgba(14,35,84,0.28)]">
          <h3 className="text-lg font-extrabold">Yang termasuk dalam biaya</h3>

          {/* Fee items list */}
          <ul className="flex flex-col gap-2.5" role="list">
            {FEES.feeItems.map((item) => {
              const Icon = FEE_ICON_MAP[item.icon];
              return (
                <li
                  key={item.icon}
                  className="flex items-center gap-3 rounded-xl bg-brand-subtle px-4 py-3"
                >
                  <div aria-hidden="true" className="flex-none w-8 h-8 rounded-lg bg-brand-blue flex items-center justify-center">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-[15px] font-semibold text-brand-navy">
                    {item.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
