import Link from "next/link";
import { ArrowUpRight, Check, CircleAlert, FileSearch, ScanSearch } from "lucide-react";

const auditItems = [
  "Compare resume content with a job description",
  "Identify matched and missing skills or keywords",
  "Review actionable resume-improvement suggestions",
  "Improve your resume before applying",
];

export default function ATSKeywordSection() {
  return (
    <section
      id="ats-checker"
      className="border-b border-[#EAE8E0] bg-[#FFFEF9] py-20 text-[#24231F] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
          {/* Editorial content */}
          <div>
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#777970]">
              <ScanSearch aria-hidden="true" className="h-4 w-4" />
              Match resume to job description
            </p>

            <h2 className="mt-6 max-w-lg font-serif text-3xl leading-[1.08] tracking-[-0.025em] text-[#24231F] sm:text-4xl lg:text-5xl">
              Check Your Resume Against a Job Description
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-[#62645D]">
              Compare resume content with a job description to identify matched and missing skills,
              keywords and role requirements. Use the compatibility score as an editing guide—not a
              guarantee of ATS acceptance or hiring outcomes.
            </p>

            <ul className="mt-8 grid gap-4 border-t border-[#EAE8E0] pt-6 sm:grid-cols-2 lg:grid-cols-1">
              {auditItems.map(item => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#454740]">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#687B61]" />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/ats-resume-checker"
              className="mt-8 inline-flex min-h-11 items-center gap-2 bg-[#24231F] px-5 py-3 text-sm font-semibold text-[#FFFEF9] transition-colors hover:bg-[#3A3933] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24231F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFEF9]"
            >
              Check My Resume
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          {/* Editorial resume analysis */}
          <div className="min-w-0 border-t border-[#EAE8E0] bg-transparent text-[#24231F] sm:border-t-0">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE8E0] py-4">
              <div className="flex items-center gap-3">
                <FileSearch aria-hidden="true" className="h-5 w-5 text-[#62645D]" />

                <div>
                  <p className="text-sm font-semibold">Resume analysis</p>
                  <p className="mt-1 text-xs text-[#777970]">
                    Example analysis · not a candidate result
                  </p>
                </div>
              </div>

              <span className="text-xs font-medium uppercase tracking-widest text-[#777970]">
                Software Engineer
              </span>
            </div>

            <div className="grid gap-6 py-6 sm:grid-cols-[0.7fr_1.3fr] sm:items-center">
              <div className="flex items-center gap-4 sm:block">
                <div className="flex h-19 w-19 shrink-0 items-center justify-center rounded-full border-[6px] border-[#E3E5DD] border-t-[#687B61] text-xl font-semibold text-[#354331]">
                  78
                </div>

                <div className="sm:mt-4">
                  <p className="text-sm font-semibold">Compatibility score</p>
                  <p className="mt-1 text-xs text-[#777970]">A guide for targeted edits</p>
                </div>
              </div>

              <div className="border-y border-[#EAE8E0] py-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold">Keyword match</span>
                  <span className="font-semibold text-[#52684D]">68%</span>
                </div>

                <div className="mt-3 h-1.5 bg-[#EAE8E0]">
                  <div className="h-full w-[68%] bg-[#788B70]" />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 text-[10px]">
                  <div>
                    <p className="mb-3 font-semibold uppercase tracking-widest text-[#777970]">
                      YOUR RESUME
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {["React", "JavaScript", "Node.js", "MongoDB"].map(skill => (
                        <span key={skill} className="bg-[#E9EEE6] px-2 py-1 text-[#3B5841]">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 font-semibold uppercase tracking-widest text-[#777970]">
                      JOB DESCRIPTION
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {["React", "TypeScript", "Node.js", "MongoDB", "Docker"].map(skill => (
                        <span
                          key={skill}
                          className={`px-2 py-1 ${
                            skill === "TypeScript" || skill === "Docker"
                              ? "bg-[#F5EEDC] text-[#6C5B2E]"
                              : "bg-[#E9EEE6] text-[#3B5841]"
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#EAE8E0] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-xs font-semibold text-[#6C5B2E]">
                <CircleAlert aria-hidden="true" className="h-4 w-4" />
                Missing in this example
              </p>

              <div className="flex flex-wrap gap-1.5">
                {["TypeScript", "Docker"].map(skill => (
                  <span key={skill} className="bg-[#F5EEDC] px-2 py-1 text-[10px] text-[#6C5B2E]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
