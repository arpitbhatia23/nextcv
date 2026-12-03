import Link from "next/link";
import { ArrowUpRight, Globe2, Linkedin, Mail, Smartphone } from "lucide-react";

export default function ShareProfileSection() {
  return (
    <section className="bg-[#FFFEF9] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 lg:px-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#62645D]">
            Beyond the attachment
          </p>

          <h2 className="mt-3 max-w-lg font-serif text-3xl leading-tight text-[#24231F] sm:text-4xl">
            Share Your Professional Profile
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-6 text-[#62645D]">
            Present your resume through a shareable link and build a professional online presence
            with the portfolio features available in your plan.
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-[#62645D]">
            <li className="flex items-center gap-2">
              <Linkedin aria-hidden="true" className="h-4 w-4 text-[#24231F]" /> LinkedIn
            </li>
            <li className="flex items-center gap-2">
              <Smartphone aria-hidden="true" className="h-4 w-4 text-[#24231F]" /> WhatsApp
            </li>
            <li className="flex items-center gap-2">
              <Mail aria-hidden="true" className="h-4 w-4 text-[#24231F]" /> Email
            </li>
          </ul>

          <Link
            href="/pricing"
            className="mt-7 inline-flex items-center gap-2 border-b border-[#A5A398] pb-1 text-sm font-semibold text-[#24231F] transition-colors hover:border-[#24231F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24231F]"
          >
            Compare plans <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -left-2 top-6 h-[82%] w-[90%] border border-[#EAE8E0] bg-[#F8F6EF] sm:-left-5" />

          <article className="relative ml-auto w-[94%] overflow-hidden border border-[#EAE8E0] bg-[#FFFEF9]">
            <div className="flex items-center justify-between border-b border-[#EAE8E0] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#24231F]">
                <Globe2 aria-hidden="true" className="h-4 w-4 text-[#62645D]" /> Example profile
              </div>
              <span className="text-[10px] text-[#777970]">Public profile preview</span>
            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-[0.72fr_1.28fr] sm:p-7">
              <div className="flex flex-row items-center gap-3 sm:flex-col sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F0EEE6] font-serif text-xl text-[#24231F]">
                  JL
                </div>

                <div>
                  <p className="font-serif text-lg text-[#24231F]">Jordan Lee</p>
                  <p className="mt-1 text-xs text-[#777970]">Software Engineer</p>
                  <span className="mt-2 inline-flex border border-[#EAE8E0] px-2 py-1 text-[9px] text-[#62645D]">
                    Example profile
                  </span>
                </div>
              </div>

              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-widest text-[#62645D]">
                  About
                </p>

                <p className="mt-2 text-xs leading-5 text-[#62645D]">
                  A concise profile can bring your experience, projects, and skills together in one
                  link.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-x-4">
                  {["Experience", "Projects", "Skills", "Education"].map(item => (
                    <div
                      key={item}
                      className="border-b border-[#EAE8E0] py-3 text-[10px] font-medium text-[#62645D]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE8E0] px-4 py-3 text-[10px] text-[#777970] sm:px-5">
              <span>Resume → Online profile → Portfolio</span>
              <span>Share by link</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
