import Link from "next/link";
import { createSeoMetadata } from "@/shared/utils/seo";
import {
  ArrowRight,
  Sparkles,
  Wand2,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Cpu,
  HelpCircle,
} from "lucide-react";
import AIPlayground from "./AIPlayground";

export const metadata = createSeoMetadata({
  title: "AI Resume Writer for Indian Jobs | Rewrite & Improve Your Resume",
  description:
    "Create stronger resumes for your next job with AI. Rewrite experience, projects, skills, and summaries with professional, job-focused content.",
  path: "/ai-writer",
  keywords: [
    "ai resume writer",
    "ai resume maker",
    "ai resume builder",
    "ai resume builder free",
    "resume maker ai",
  ],
});

export default function AIWriterPage() {
  const steps = [
    {
      step: "01",
      title: "Enter your target role",
      desc: "Provide your target role and relevant tools or skills. The clearer your input, the more useful the suggestions can be.",
    },
    {
      step: "02",
      title: "Generate a first draft",
      desc: "Use AI suggestions to shape professional summaries, project descriptions, and experience bullet points.",
    },
    {
      step: "03",
      title: "Review and personalize",
      desc: "Edit the output, verify every detail, and add your real achievements before using it in your resume.",
    },
  ];

  const features = [
    {
      icon: Wand2,
      number: "01",
      title: "Stronger action verbs",
      desc: "Improve vague statements with clearer, more specific language that explains what you contributed and how you worked.",
    },
    {
      icon: ShieldCheck,
      number: "02",
      title: "Job-relevant keywords",
      desc: "Identify skills and terms relevant to a target role. Include them only when they accurately describe your experience.",
    },
    {
      icon: CheckCircle2,
      number: "03",
      title: "Grammar and clarity",
      desc: "Refine spelling, sentence structure, tone, and tense so your resume is easier to read and review.",
    },
    {
      icon: FileText,
      number: "04",
      title: "Content you can edit",
      desc: "Keep control of your resume. Review suggestions and replace placeholders or example metrics with your own verified details.",
    },
  ];

  const faqs = [
    {
      q: "What does the AI Writer generate?",
      a: "It can help draft professional summaries, work experience bullet points, skills, and project descriptions based on the information you provide.",
    },
    {
      q: "Is the AI output unique?",
      a: "The tool generates suggestions based on your inputs, but similar prompts can produce similar wording. Review and personalize the content so it reflects your actual background.",
    },
    {
      q: "Does this cost extra on NextCV?",
      a: "AI-assisted resume writing is available through NextCV's one-time payment plans. Check the pricing page for current plan details and included features.",
    },
    {
      q: "Can I use AI-generated content on my resume?",
      a: "AI can help you communicate your experience clearly. Make sure every claim, skill, project detail, and achievement is accurate and genuinely yours.",
    },
    {
      q: "Does AI guarantee an ATS-friendly resume?",
      a: "No tool can guarantee how every applicant tracking system will process or rank a resume. Use a clear layout, relevant terminology, and review the exported file.",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#FFFEF9] font-sans text-[#171714] selection:bg-[#E8E5DC] selection:text-[#171714]">
      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-28 sm:pt-36 lg:px-10">
        <div className="max-w-4xl space-y-7">
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
            <Sparkles className="h-4 w-4" />
            <span>AI resume writing</span>
            <span className="text-[#DCD9D0]">/</span>
            <span>Writing assistant</span>
          </div>

          <h1 className="font-display text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-7xl">
            AI resume writer
            <br />
            <span className="font-normal italic text-[#77766E]">for clearer career stories.</span>
          </h1>

          <p className="max-w-2xl text-base leading-7 text-[#66655E] sm:text-lg sm:leading-8">
            Get help expressing your experience, projects, and skills with professional, job-focused
            language. Start with an AI draft, then shape it around your real work and the role you
            want.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 bg-[#171714] px-6 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
            >
              Start writing with AI
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/templates"
              className="text-sm text-[#66655E] underline decoration-[#DCD9D0] underline-offset-4 transition-colors hover:text-[#171714] hover:decoration-[#171714]"
            >
              Browse resume templates
            </Link>
          </div>
        </div>

        {/* Interactive AI playground */}
        <div className="mt-16 border-t border-[#DCD9D0] pt-8 sm:mt-20 sm:pt-10">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
                Try the writing assistant
              </p>
              <h2 className="mt-2 font-display text-2xl tracking-[-0.025em] sm:text-3xl">
                Turn a rough idea into a first draft
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-[#77766E]">
              Use the playground to explore how AI can help with resume wording.
            </p>
          </div>

          <AIPlayground />
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="border-y border-[#DCD9D0] py-10 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
                <Cpu className="h-4 w-4" />
                <span>Three simple steps</span>
              </div>

              <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.035em] sm:text-4xl">
                How the AI writer
                <br />
                <span className="italic text-[#77766E]">fits into your process.</span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[#66655E] sm:text-base">
                AI can help you get started, but the final resume should reflect your own
                experience, decisions, and accomplishments.
              </p>
            </div>

            <div className="divide-y divide-[#DCD9D0]">
              {steps.map(item => (
                <article
                  key={item.step}
                  className="grid gap-4 py-6 first:pt-0 last:pb-0 sm:grid-cols-[44px_1fr] sm:gap-6"
                >
                  <span className="font-display text-2xl text-[#B2AFA5]">{item.step}</span>

                  <div>
                    <h3 className="text-lg font-medium tracking-tight">{item.title}</h3>

                    <p className="mt-2 text-sm leading-6 text-[#66655E]">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
              Writing support
            </p>

            <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.035em] sm:text-4xl">
              A useful first draft.
              <br />
              <span className="italic text-[#77766E]">A resume that stays yours.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#66655E] sm:text-base">
              Use AI to improve how you communicate your background—not to invent experience or
              promise hiring outcomes.
            </p>
          </div>

          <div className="divide-y divide-[#DCD9D0] border-y border-[#DCD9D0]">
            {features.map(item => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="grid gap-4 py-6 first:pt-6 sm:grid-cols-[44px_1fr] sm:gap-6"
                >
                  <div className="flex h-9 w-9 items-center justify-center border border-[#DCD9D0] text-[#66655E]">
                    <Icon className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.13em] text-[#77766E]">
                      {item.number} / Feature
                    </p>

                    <h3 className="mt-2 text-lg font-medium tracking-tight">{item.title}</h3>

                    <p className="mt-2 text-sm leading-6 text-[#66655E]">{item.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <div className="max-w-3xl space-y-10">
          <div className="space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
              Resume writing in India
            </p>

            <h2 className="font-display text-3xl leading-tight tracking-[-0.035em] sm:text-4xl">
              Make your experience easier to understand
            </h2>

            <p className="text-sm leading-7 text-[#66655E] sm:text-base">
              Job seekers in India apply across a wide range of industries, from software and IT
              services to finance, operations, marketing, and design. An AI resume writer can help
              organize your experience into concise summaries and relevant bullet points. The
              strongest resume still depends on accurate details, clear evidence, and thoughtful
              tailoring to each opportunity.
            </p>
          </div>

          <div className="space-y-4 border-t border-[#DCD9D0] pt-8">
            <h3 className="font-display text-2xl tracking-[-0.025em]">
              Getting past writer's block
            </h3>

            <p className="text-sm leading-7 text-[#66655E] sm:text-base">
              Students and early-career applicants may find it difficult to describe academic
              projects, internships, or personal work in professional language. Start with what you
              built, the tools you used, the problem you addressed, and what you learned. AI
              suggestions can help turn those notes into a clearer draft—but review every statement
              before adding it to your resume.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.15em] text-[#77766E]">
              <HelpCircle className="h-4 w-4" />
              <span>Frequently asked questions</span>
            </div>

            <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.035em] sm:text-4xl">
              Questions about
              <br />
              <span className="italic text-[#77766E]">AI resume writing.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#66655E]">
              Learn what the writing assistant can help with and what you should review before
              applying.
            </p>
          </div>

          <div className="divide-y divide-[#DCD9D0] border-y border-[#DCD9D0]">
            {faqs.map((item, index) => (
              <details key={item.q} open={index === 0} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-medium text-[#171714] marker:hidden">
                  <span>{item.q}</span>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#DCD9D0] text-[#66655E] transition-transform group-open:rotate-45">
                    <span className="text-lg font-normal leading-none">+</span>
                  </span>
                </summary>

                <p className="max-w-2xl pt-4 text-sm leading-6 text-[#66655E]">{item.a}</p>
              </details>
            ))}
          </div>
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
                Find the words.
                <br />
                <span className="italic text-[#77766E]">Keep your story honest.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#66655E] sm:text-base">
                Create and edit your resume for free, then choose a one-time download plan when you
                are ready.
              </p>
            </div>

            <Link
              href="/"
              className="group inline-flex w-fit items-center gap-3 bg-[#171714] px-6 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
            >
              Try the AI writer
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
