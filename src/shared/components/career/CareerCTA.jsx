import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CareerCTA({ title }) {
  return (
    <section className="border-t border-[#EAE8E0] bg-[#FFFEF9]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#68769D]">
              NextCV Career Platform
            </p>

            <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.08] tracking-[-0.04em] text-[#24231F] sm:text-5xl lg:text-6xl">
              Build a resume for your next <span className="text-[#68769D]">opportunity.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#62645D] sm:text-base sm:leading-8">
              Create, edit and improve your resume with NextCV’s ATS-friendly builder and
              role-specific career guidance.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <Link
              href="/dashboard/builder"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#24231F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#455781] sm:w-auto"
            >
              Create Your Resume
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/career"
              className="inline-flex min-h-12 w-full items-center justify-center border border-[#D8D6CD] px-6 py-3 text-sm font-medium text-[#24231F] transition-colors hover:border-[#68769D] hover:bg-[#F0F1F6] hover:text-[#455781] sm:w-auto"
            >
              Explore Career Guides
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-[#EAE8E0] pt-4">
          <p className="text-xs text-[#777970]">Career guidance and resume tools from NextCV</p>
        </div>
      </div>
    </section>
  );
}
