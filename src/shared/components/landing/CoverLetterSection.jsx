import { FileText, Plus, Sparkles } from "lucide-react";
import BuildButton from "./BuildButton";

export default function CoverLetterSection() {
  return (
    <section className="border-y border-[#EAE8E0] bg-[#FFFEF9] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:px-10">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#62645D]">
            <Sparkles aria-hidden="true" className="h-4 w-4" /> Cover letter builder
          </p>

          <h2 className="mt-3 max-w-xl font-serif text-3xl leading-tight text-[#24231F] sm:text-4xl">
            Create a Cover Letter to Match Your Resume
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-6 text-[#62645D]">
            Prepare a role-specific cover letter that complements your resume and highlights the
            experience and skills relevant to the opportunity.
          </p>

          <p className="mt-2 text-xs text-[#777970]">Available with selected plans.</p>

          <div className="mt-6">
            <BuildButton callbackUrl="/dashboard/cover-letter">Create Cover Letter</BuildButton>
          </div>
        </div>

        <div className="border border-[#EAE8E0] bg-[#FFFEF9] p-4 sm:p-5">
          <div className="flex items-center gap-2 border-b border-[#EAE8E0] pb-3 text-xs font-semibold text-[#24231F]">
            <FileText aria-hidden="true" className="h-4 w-4 text-[#62645D]" /> Application inputs
          </div>

          <div className="grid gap-2 py-4 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
            <div className="border border-[#EAE8E0] bg-[#F8F6EF] p-3">
              <span className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#777970]">
                Your resume
              </span>
              <p className="mt-1 text-xs font-medium text-[#24231F]">Experience & skills</p>
            </div>

            <Plus aria-hidden="true" className="mx-auto h-4 w-4 text-[#A5A398] sm:mx-0" />

            <div className="border border-[#EAE8E0] bg-[#F8F6EF] p-3">
              <span className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#777970]">
                Job description
              </span>
              <p className="mt-1 text-xs font-medium text-[#24231F]">Role requirements</p>
            </div>

            <Plus aria-hidden="true" className="mx-auto h-4 w-4 text-[#A5A398] sm:mx-0" />

            <div className="border border-[#EAE8E0] bg-[#F0EEE6] p-3">
              <span className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#62645D]">
                Target role
              </span>
              <p className="mt-1 text-xs font-medium text-[#24231F]">Company & position</p>
            </div>
          </div>

          <div className="border-t border-[#EAE8E0] pt-4">
            <p className="text-[9px] font-semibold uppercase tracking-widest text-[#777970]">
              Example letter preview
            </p>

            <p className="mt-3 font-serif text-sm text-[#24231F]">Dear Hiring Team,</p>

            <p className="mt-2 text-xs leading-5 text-[#62645D]">
              I’m interested in the [role] position at [company]. My experience with [relevant
              project or skill] has prepared me to contribute to your team...
            </p>

            <p className="mt-3 text-[10px] text-[#777970]">
              Personalize every detail before sending.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
