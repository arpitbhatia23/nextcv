import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import BuildButton from "./BuildButton";
import resumeTemplateCatalog from "@/shared/utils/resumeTemplateCatlog";

const availablePrices = resumeTemplateCatalog.flatMap(tier =>
  tier.templates.map(template => template.priceDiscounted)
);
const startingPrice = Math.min(...availablePrices);
const highestPrice = Math.max(...availablePrices);

const inclusions = [
  "Create and edit your resume before purchasing",
  "Choose a one-time template tier when ready to download",
  "Optional sharing, portfolio, and cover-letter features in selected tiers",
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-[#FFFEF9] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-y border-[#EAE8E0] py-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#62645D]">
              Straightforward pricing
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#24231F] sm:text-4xl">
              Build for free.
              <br />
              Pay once when you’re ready to download.
            </h2>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-serif text-5xl text-[#24231F]">₹{startingPrice}+</span>
              <span className="text-sm text-[#62645D]">one-time payment</span>
            </div>

            <p className="mt-2 text-xs leading-5 text-[#777970]">
              Template tiers range from ₹{startingPrice} to ₹{highestPrice}. No monthly
              subscription.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <BuildButton />

              <Link
                href="/pricing"
                className="inline-flex min-h-12 items-center gap-2 border border-[#D8D5CA] px-4 py-3 text-sm font-semibold text-[#24231F] transition-colors hover:border-[#24231F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24231F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFEF9]"
              >
                See all plans <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-5 divide-x-2 divide-[#060606] sm:grid-cols-4 ">
              {" "}
              {resumeTemplateCatalog.map(tier => {
                const price = Math.min(...tier.templates.map(template => template.priceDiscounted));

                return (
                  <div key={tier.tierName} className=" pt-3">
                    <p className="text-[10px] font-medium text-[#777970]">{tier.tierName}</p>
                    <p className="mt-1 font-serif text-xl text-[#24231F]">₹{price}</p>
                    <p className="mt-1 text-[10px] text-[#777970]">one-time</p>
                  </div>
                );
              })}
            </div>

            <ul className="mt-6 divide-y divide-[#EAE8E0] border-y border-[#EAE8E0]">
              {inclusions.map(item => (
                <li key={item} className="flex gap-3 py-3 text-sm leading-6 text-[#62645D]">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#62645D]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
