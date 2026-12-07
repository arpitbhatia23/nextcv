import React from "react";
import {
  FileText,
  IndianRupee,
  ArrowRight,
  Palette,
  Download,
  Sparkles,
  Zap,
  ShieldCheck,
  Rocket,
  Mail,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { FontImports } from "@/modules/resume/components/fontImport";
import LocalResumeDraftsSection from "@/modules/resume/components/LocalResumeDraftsSection";

const UserDashboard = () => {
  const steps = [
    {
      title: "Choose & Create",
      description: "Pick a template and enter your details.",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      title: "Customize Style",
      description: "Tailor the layout to your industry.",
      icon: <Palette className="h-4 w-4" />,
    },
    {
      title: "Pay & Download",
      description: "One-time payment for lifetime access.",
      icon: <Download className="h-4 w-4" />,
    },
  ];

  const features = [
    {
      icon: <ShieldCheck className="h-4 w-4" />,
      title: "ATS-friendly",
      desc: "Optimized for recruiter filters.",
    },
    {
      icon: <Zap className="h-4 w-4" />,
      title: "Under 5 minutes",
      desc: "A simple, guided creation process.",
    },
    {
      icon: <IndianRupee className="h-4 w-4" />,
      title: "From ₹49",
      desc: "Transparent, one-time pricing.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFFEF9] font-sans text-[#24231F] selection:bg-[#24231F] selection:text-[#FFFEF9]">
      <FontImports />

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-14 lg:px-12">
        {/* Welcome */}
        <header className="mb-12 border-b border-[#EAE8E0] pb-9 md:mb-16">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#777970]">
                Your workspace
              </p>

              <h1 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                Your next application
                <br className="hidden sm:block" /> starts with a better story.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#62645D] sm:text-base">
                Bring your experience together, shape your resume, and get ready for the next
                opportunity.
              </p>
            </div>

            <Link
              href="/dashboard/my-resume"
              className="group inline-flex w-fit items-center gap-3 border-b border-[#24231F] pb-2 text-sm font-medium text-[#24231F] transition-colors hover:border-[#777970] hover:text-[#62645D]"
            >
              My resumes
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Main editorial column */}
          <div className="min-w-0 space-y-14 lg:col-span-8">
            {/* Create resume */}
            <section>
              <div className="mb-5 flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#777970]">
                  01 / Create
                </span>
                <div className="h-px flex-1 bg-[#EAE8E0]" />
              </div>

              <div className="grid gap-8 md:grid-cols-[1fr_190px] md:items-center">
                <div>
                  <h2 className="font-display text-2xl font-medium leading-tight tracking-[-0.03em] sm:text-3xl">
                    Start a new resume
                  </h2>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-[#62645D]">
                    Choose a template and build a clear, professional resume with a guided editor.
                    Your first draft can be ready in minutes.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <Link
                      href="/dashboard/builder"
                      className="group inline-flex items-center gap-3 bg-[#24231F] px-5 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#44433D]"
                    >
                      Launch resume builder
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <span className="font-mono text-xs text-[#777970]">
                      Starting at <span className="text-[#24231F]">₹49</span>
                    </span>
                  </div>
                </div>

                {/* <div className="relative mx-auto w-full max-w-37.5 md:max-w-none">
                  <Image
                    src="/premium_resume_mockup.png"
                    alt="Resume template preview"
                    width={380}
                    height={500}
                    priority
                    className="h-auto w-full object-contain"
                  />
                </div> */}
              </div>
            </section>

            {/* Existing drafts */}
            <section className="border-t border-[#EAE8E0] pt-9">
              <LocalResumeDraftsSection />
            </section>

            {/* How it works */}
            <section className="border-t border-[#EAE8E0] pt-9">
              <div className="mb-7 flex items-center justify-between gap-4">
                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#777970]">
                    A simple process
                  </p>
                  <h2 className="font-display text-2xl font-medium tracking-[-0.03em]">
                    From draft to download
                  </h2>
                </div>
              </div>

              <div className="divide-y divide-[#EAE8E0]">
                {steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-[32px_1fr] gap-4 py-5 sm:grid-cols-[40px_1fr_auto] sm:items-center"
                  >
                    <span className="font-mono text-xs text-[#A7A69D]">0{idx + 1}</span>

                    <div>
                      <h3 className="font-display text-lg font-medium">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-[#62645D]">{step.description}</p>
                    </div>

                    <div className="hidden text-[#777970] sm:block">{step.icon}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Secondary editorial column */}
          <aside className="min-w-0 lg:col-span-4">
            {/* Cover letter */}
            <section className="border-t border-[#24231F] pt-5">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#777970]">
                02 / Add to your application
              </p>

              <Link href="/dashboard/cover-letter" className="group block">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl font-medium tracking-[-0.03em]">
                      Cover letters
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[#62645D]">
                      A thoughtful cover letter helps explain why your experience fits the role.
                    </p>
                  </div>

                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[#777970]" />
                </div>

                <div className="mt-5 inline-flex items-center gap-2 border-b border-[#DCD9D0] pb-2 text-xs font-medium text-[#24231F] transition-colors group-hover:border-[#24231F]">
                  Write a cover letter
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </section>

            {/* Pricing */}
            <section className="mt-10 border-t border-[#EAE8E0] pt-6">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#777970]">
                03 / Straightforward pricing
              </p>

              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl font-medium tracking-[-0.04em]">₹49</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#777970]">
                  per resume
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-[#62645D]">
                No subscriptions. No hidden fees.
              </p>

              <ul className="mt-6 divide-y divide-[#EAE8E0]">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 py-4">
                    <span className="mt-0.5 text-[#777970]">{feature.icon}</span>

                    <div>
                      <h3 className="text-sm font-medium text-[#24231F]">{feature.title}</h3>
                      <p className="mt-1 text-xs leading-5 text-[#777970]">{feature.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <Link
                href="/dashboard/builder"
                className="group mt-6 inline-flex items-center gap-2 border-b border-[#24231F] pb-2 text-sm font-medium text-[#24231F] transition-colors hover:text-[#62645D]"
              >
                Get started
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </section>

            {/* Tip */}
            <section className="mt-10 border-t border-[#EAE8E0] pt-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#777970]" />
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#777970]">
                  A small reminder
                </p>
              </div>

              <p className="mt-4 font-display text-lg leading-7 text-[#44433D]">
                Tailor your resume to the job description. Relevant skills and keywords make it
                easier for recruiters to see your fit.
              </p>
            </section>
          </aside>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t border-[#EAE8E0] pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#777970]">
            <span>NextCV · Your career workspace</span>
            <Link href="/" className="transition-colors hover:text-[#24231F]">
              Back to homepage
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default UserDashboard;
