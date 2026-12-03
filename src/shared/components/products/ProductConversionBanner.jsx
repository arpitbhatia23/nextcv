import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import BuildButton from "@/shared/components/landing/BuildButton";

export default function ProductConversionBanner({
  badge = "Get Started",
  title = "Ready to build your standout resume?",
  description = "Join students, freshers, and professionals building ATS-ready resumes with NextCV. Free to build, one-time payment starting at ₹49.",
  primaryCtaText = "Build Your Resume",
  primaryCtaHref = "/dashboard/builder",
  secondaryCtaText = "Compare All Plans",
  secondaryCtaHref = "/pricing",
}) {
  return (
    <section className="border-t border-[#EAE8E0] bg-[#F5F3EC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block border border-[#68769D]/25 bg-[#F0F1F6] px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-[#68769D]">
              {badge}
            </span>

            <h2 className="mt-5 font-serif text-3xl font-medium leading-tight text-[#24231F] sm:text-4xl">
              {title}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#62645D]">{description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#62645D]">
              <span className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#68769D]" />
                Free to build & preview
              </span>

              <span className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#68769D]" />
                No monthly subscription
              </span>

              <span className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#68769D]" />
                One-time payment from ₹49
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            {primaryCtaHref === "/dashboard/builder" ? (
              <BuildButton className="h-12 bg-black px-6 text-sm font-semibold text-white transition-colors ">
                {primaryCtaText}
              </BuildButton>
            ) : (
              <Link
                href={primaryCtaHref}
                className="inline-flex h-12 items-center justify-center gap-2 border border-transparent bg-black px-6 text-sm font-semibold text-white transition-colors"
              >
                {primaryCtaText}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}

            <Link
              href={secondaryCtaHref}
              className="inline-flex h-12 items-center justify-center gap-2 border border-[#DAD8CF] bg-transparent px-6 text-sm font-medium text-[#24231F] transition-colors hover:bg-[#FFFEF9]"
            >
              {secondaryCtaText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
