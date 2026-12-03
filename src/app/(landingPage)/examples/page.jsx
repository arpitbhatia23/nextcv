import Link from "next/link";
import { createSeoMetadata } from "@/shared/utils/seo";
import { ArrowRight, BookOpen, Sparkles, Target, Zap } from "lucide-react";
import ExamplesGallery from "./ExamplesGallery";

export const metadata = createSeoMetadata({
  title: "Resume Examples & Samples for Jobs in India 2026",
  description:
    "Explore resume examples and samples for Indian jobs, including fresher, IT, developer, non-technical, and experienced professional resumes.",
  path: "/examples",
  keywords: [
    "resume examples",
    "resume examples for freshers",
    "resume template examples",
    "ats resume examples",
  ],
});

export default function ExamplesPage() {
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Examples",
    url: "https://www.nextcv.in/examples",
    isPartOf: {
      "@type": "WebSite",
      name: "NextCV",
      url: "https://www.nextcv.in",
    },
    mainEntity: {
      "@type": "Organization",
      name: "NextCV",
      url: "https://www.nextcv.in",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdSchema),
        }}
      />

      <main className="relative min-h-screen overflow-hidden bg-[#FFFEF9] font-sans text-[#171714] selection:bg-[#E8E5DC] selection:text-[#171714]">
        {/* Hero */}
        <section className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-28 sm:pt-36 lg:px-10">
          <div className="max-w-4xl space-y-7">
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] text-[#77766E]">
              <BookOpen className="h-4 w-4" />
              <span>Resume examples</span>
              <span className="text-[#DCD9D0]">/</span>
              <span>Illustrative content</span>
            </div>

            <h1 className="max-w-4xl font-display text-4xl leading-[1.08] tracking-[-0.04em] text-[#171714] sm:text-5xl lg:text-7xl">
              Resume examples
              <br />
              <span className="font-normal italic text-[#77766E]">for Indian job seekers.</span>
            </h1>

            <p className="max-w-2xl text-base leading-7 text-[#66655E] sm:text-lg sm:leading-8">
              Explore resume structures for different roles and career stages. Use these samples to
              find a starting point, then make the content your own. Profiles and scores are
              demonstrations—not customer results or hiring outcomes.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
              <Link
                href="/"
                className="group inline-flex items-center gap-3 bg-[#171714] px-6 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
              >
                Create your resume
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <span className="text-sm text-[#77766E]">Free to build · One-time download</span>
            </div>
          </div>

          {/* Examples gallery */}
          <div className="mt-16 border-t border-[#DCD9D0] pt-8 sm:mt-20 sm:pt-10">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
                  Browse the collection
                </p>
                <h2 className="mt-2 font-display text-2xl tracking-[-0.025em] sm:text-3xl">
                  Find a format for your next application
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-6 text-[#77766E]">
                Choose an example by role, experience level, or career direction.
              </p>
            </div>

            <ExamplesGallery />
          </div>
        </section>

        {/* How to use the examples */}
        <section className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <div className="border-y border-[#DCD9D0] py-10 sm:py-14">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <div className="max-w-xl">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
                  A practical guide
                </p>

                <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.035em] sm:text-4xl">
                  How to use these
                  <br />
                  <span className="italic text-[#77766E]">resume examples.</span>
                </h2>

                <p className="mt-5 max-w-md text-sm leading-7 text-[#66655E] sm:text-base">
                  Treat each sample as a structure to learn from, not a ready-made resume to copy.
                  Replace every detail with accurate evidence from your own experience.
                </p>
              </div>

              <div className="divide-y divide-[#DCD9D0]">
                <article className="grid gap-4 py-6 first:pt-0 sm:grid-cols-[44px_1fr] sm:gap-6">
                  <div className="flex h-9 w-9 items-center justify-center border border-[#DCD9D0] text-[#66655E]">
                    <Target className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.13em] text-[#77766E]">
                      01 / Relevance
                    </p>
                    <h3 className="mt-2 text-lg font-medium tracking-tight">
                      Align your skills with the role
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      Identify relevant skills and tools from the job description. Include them
                      naturally in your summary, projects, and skills section when they accurately
                      reflect your experience.
                    </p>
                  </div>
                </article>

                <article className="grid gap-4 py-6 sm:grid-cols-[44px_1fr] sm:gap-6">
                  <div className="flex h-9 w-9 items-center justify-center border border-[#DCD9D0] text-[#66655E]">
                    <Zap className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.13em] text-[#77766E]">
                      02 / Evidence
                    </p>
                    <h3 className="mt-2 text-lg font-medium tracking-tight">
                      Show what you actually achieved
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      Replace vague responsibilities with specific outcomes. Use real numbers where
                      you have them, such as performance improvements, project scale, or users
                      served.
                    </p>
                  </div>
                </article>

                <article className="grid gap-4 py-6 last:pb-0 sm:grid-cols-[44px_1fr] sm:gap-6">
                  <div className="flex h-9 w-9 items-center justify-center border border-[#DCD9D0] text-[#66655E]">
                    <Sparkles className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.13em] text-[#77766E]">
                      03 / Refinement
                    </p>
                    <h3 className="mt-2 text-lg font-medium tracking-tight">
                      Review the resume before applying
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      Keep the layout readable and check the exported document. ATS behavior varies
                      by employer and system, so no format or score can guarantee selection.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* SEO content */}
        <section className="relative z-10 mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
              Resume writing in India
            </p>

            <h2 className="font-display text-3xl leading-tight tracking-[-0.035em] sm:text-4xl">
              Start with a clear resume structure
            </h2>

            <p className="text-sm leading-7 text-[#66655E] sm:text-base">
              Starting with a blank page can be difficult. Reviewing illustrative resume samples can
              help you understand how to present work experience, academic projects, and technical
              skills for different opportunities. Use the examples as a guide while tailoring your
              resume to the requirements of each application, including roles at companies such as
              TCS, Infosys, Wipro, and Accenture.
            </p>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-10 lg:pb-28">
          <div className="border-t border-[#DCD9D0] pt-10 sm:pt-14">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
                  Your next application
                </p>

                <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.04em] sm:text-5xl">
                  Make the example
                  <br />
                  <span className="italic text-[#77766E]">your own story.</span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-[#66655E] sm:text-base">
                  Build a resume around your real experience, projects, and skills. Create it for
                  free and choose a one-time download plan when you are ready.
                </p>
              </div>

              <Link
                href="/"
                className="group inline-flex w-fit items-center gap-3 bg-[#171714] px-6 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
              >
                Build my resume
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
