import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Check } from "lucide-react";
import BuildButton from "./BuildButton";

const valuePoints = ["Free to build and edit", "One-time payment", "Downloads from ₹49"];

export default function LandingHero() {
  return (
    <section className="relative overflow-hidden border-b border-[#DCD9D0] bg-[#FFFEF9] pt-24 sm:pt-28 lg:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 sm:px-8 sm:pb-20 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14 lg:px-10 lg:pb-24">
        {/* Hero copy */}
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#99968D]" />
            <p className="text-[11px] font-medium uppercase tracking-[0.17em] text-[#77766E]">
              Resume builder for India
            </p>
          </div>

          <h1 className="mt-7 font-display text-4xl leading-[1.08] tracking-[-0.045em] text-[#171714] sm:text-5xl lg:text-[3.65rem]">
            Build an ATS-friendly resume with <span className="italic">AI.</span>
            <span className="mt-1 block text-[#77766E]">Get ready for your next job.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-7 text-[#66655E] sm:text-[17px] sm:leading-8">
            Create a professional resume with AI-powered writing, modern templates and
            job-description matching. Built for Indian freshers, students and professionals.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BuildButton className="w-full sm:w-auto">Build My Resume</BuildButton>

            <Link
              href="/ats-resume-checker"
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#C9C6BC] bg-transparent px-5 py-3 text-sm font-medium text-[#171714] transition-colors hover:border-[#171714] hover:bg-[#F5F3EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171714] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFEF9]"
            >
              Check My Resume
              <ArrowDownRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Value points */}
          <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#DCD9D0] pt-5 text-xs text-[#66655E]">
            {valuePoints.map(point => (
              <li key={point} className="inline-flex items-center gap-2">
                <Check
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-[#171714]"
                  strokeWidth={1.8}
                />
                {point}
              </li>
            ))}

            <li className="w-full text-[#77766E] sm:w-auto">No monthly subscription</li>
          </ul>
        </div>

        {/* Product preview */}
        <figure className="mx-auto w-full max-w-3xl lg:ml-auto">
          <div className="border border-[#DCD9D0] bg-[#F5F3EC] p-2 sm:p-3">
            <div className="relative aspect-16/10 overflow-hidden border border-[#E5E1D7] bg-[#FFFEF9]">
              <Image
                src="/products/resume-builder/resume-editor.png"
                alt="NextCV resume builder showing the guided steps for creating a resume"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#77766E]">
            <span>Inside the NextCV resume builder</span>

            <Link
              href="/ai-resume-builder"
              className="inline-flex items-center gap-1.5 font-medium text-[#171714] underline decoration-[#B8B5AC] underline-offset-4 transition-colors hover:decoration-[#171714] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171714]"
            >
              See how it works
              <ArrowDownRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
