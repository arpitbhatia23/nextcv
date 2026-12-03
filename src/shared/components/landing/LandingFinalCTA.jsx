import Link from "next/link";
import BuildButton from "./BuildButton";

export default function LandingFinalCTA() {
  return (
    <section className="border-y border-[#EAE8E0] bg-[#FFFEF9] py-16 text-[#24231F] sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777970]">
            Your next application starts here
          </p>

          <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
            Make Your Next Application Count
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-6 text-[#62645D]">
            Build your resume, improve it for your target role, and prepare for your next
            application with NextCV.
          </p>

          <p className="mt-3 text-xs text-[#777970]">
            Product and pricing reviewed for accuracy — November 2026. Pricing and features may
            change.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <BuildButton className="bg-[#24231F] text-[#FFFEF9] hover:bg-[#3A3933] active:bg-[#171713] focus-visible:ring-[#24231F] focus-visible:ring-offset-[#FFFEF9]" />

          <Link
            href="/ats-resume-checker"
            className="inline-flex min-h-12 items-center justify-center border border-[#D8D5CA] px-5 py-3 text-sm font-semibold text-[#24231F] transition-colors hover:border-[#24231F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24231F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFEF9]"
          >
            Check ATS Score
          </Link>
        </div>
      </div>
    </section>
  );
}
