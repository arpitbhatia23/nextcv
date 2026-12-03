import Link from "next/link";
import {
  Users,
  Zap,
  CheckCircle2,
  Heart,
  Sparkles,
  ShieldCheck,
  Rocket,
  ArrowRight,
  Code2,
  Palette,
  FileSearch,
  FileText,
  Globe,
  Share2,
  Mail,
} from "lucide-react";
import { createSeoMetadata } from "@/shared/utils/seo";

export const metadata = createSeoMetadata({
  title: "About NextCV: India's AI Resume Builder | NextCV",
  description:
    "Learn why NextCV was built in India: an accessible resume builder with free resume editing and ATS checks, one-time download plans, cover letters, and portfolio tools.",
  path: "/about-us",
  keywords: [
    "about nextcv",
    "what is nextcv",
    "nextcv founders",
    "ai resume builder india",
    "resume builder for freshers india",
    "affordable resume builder",
  ],
});

export const revalidate = 86400;

const ecosystemTools = [
  {
    icon: FileText,
    title: "AI Resume Builder",
    desc: "Draft and refine resume summaries and experience bullets with AI assistance, then export a resume PDF.",
    href: "/ai-resume-builder",
  },
  {
    icon: FileSearch,
    title: "Free ATS Resume Checker",
    desc: "Review your resume against a job description to identify potential keyword and formatting gaps.",
    href: "/ats-resume-checker",
  },
  {
    icon: Mail,
    title: "AI Cover Letter Generator",
    desc: "Create a cover letter draft based on your resume and the role you want to apply for.",
    href: "/ai-cover-letter-generator",
  },
  {
    icon: Share2,
    title: "Shareable Web Resume",
    desc: "Create a public resume link to share with recruiters, hiring teams, and your professional network.",
    href: "/shareable-resume",
  },
  {
    icon: Globe,
    title: "Portfolio Website",
    desc: "Turn your resume details into a personal portfolio page to showcase your work and experience.",
    href: "/resume-to-portfolio",
  },
  {
    icon: Sparkles,
    title: "Resume Templates",
    desc: "Explore clean resume layouts for students, freshers, and working professionals.",
    href: "/templates",
  },
];

const missionValues = [
  {
    icon: Zap,
    title: "Useful AI assistance",
    desc: "Get help drafting summaries and experience bullets, then review and edit the content so it reflects your actual work.",
  },
  {
    icon: ShieldCheck,
    title: "Readable resume structure",
    desc: "Create clean, structured resumes designed to be easy for recruiters to scan and compatible with common parsing workflows.",
  },
  {
    icon: Heart,
    title: "Transparent pricing",
    desc: "Build and edit for free. Choose a one-time download plan when you are ready, without a recurring subscription.",
  },
];

export default function AboutPage() {
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://www.nextcv.in/about-us#page",
        name: "About NextCV",
        url: "https://www.nextcv.in/about-us",
        description:
          "Learn about NextCV, an India-built resume and career platform with AI writing assistance, resume checking, cover letters, and portfolio tools.",
        inLanguage: "en-IN",
        isPartOf: {
          "@type": "WebSite",
          name: "NextCV",
          url: "https://www.nextcv.in",
        },
        mainEntity: {
          "@id": "https://www.nextcv.in/#organization",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://www.nextcv.in/#organization",
        name: "NextCV",
        url: "https://www.nextcv.in",
        logo: "https://www.nextcv.in/logo.png",
        description:
          "An Indian resume and career platform offering AI resume writing assistance, resume checking, cover letters, shareable resumes, and portfolio websites.",
        areaServed: "IN",
        knowsAbout: [
          "Resume Formatting",
          "AI Resume Building",
          "Indian Campus Placements",
          "Career Portfolio Websites",
        ],
        founder: [
          {
            "@type": "Person",
            name: "Aurpit",
            jobTitle: "Co-Founder & Lead Developer",
          },
          {
            "@type": "Person",
            name: "Tamanna",
            jobTitle: "Co-Founder & Product Lead",
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.nextcv.in/about-us#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.nextcv.in/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Us",
            item: "https://www.nextcv.in/about-us",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="relative min-h-screen overflow-hidden bg-[#FFFEF9] font-sans text-[#171714] selection:bg-[#EAE8E0] selection:text-[#171714]">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20 sm:pt-36 lg:px-10">
          <div className="max-w-4xl">
            <div className="mb-7 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
              <Users className="h-4 w-4" />
              Built in India, for job seekers
            </div>

            <h1 className="font-display text-4xl font-normal leading-[1.08] tracking-tight text-[#171714] sm:text-6xl lg:text-7xl">
              Professional resumes
              <br />
              <span className="italic">should be accessible.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#66655E] sm:text-xl sm:leading-9">
              NextCV is an AI-assisted resume and career platform built to help Indian students and
              professionals prepare clearer job applications without expensive recurring plans.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/ai-resume-builder"
                className="inline-flex items-center justify-center gap-3 bg-[#171714] px-7 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
              >
                Build your resume
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-3 border border-[#DCD9D0] px-7 py-3.5 text-sm font-medium text-[#171714] transition-colors hover:bg-[#F5F3EC]"
              >
                View pricing
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Product principles */}
          <div className="mt-14 grid gap-4 border-y border-[#DCD9D0] py-5 sm:grid-cols-3 sm:gap-8">
            <div>
              <p className="text-sm font-medium text-[#171714]">Free to build and edit</p>
              <p className="mt-1 text-xs leading-5 text-[#77766E]">
                Work on your resume before choosing a download plan.
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-[#171714]">One-time download plans</p>
              <p className="mt-1 text-xs leading-5 text-[#77766E]">
                Plans range from ₹49 to ₹399, depending on the template.
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-[#171714]">No recurring subscription</p>
              <p className="mt-1 text-xs leading-5 text-[#77766E]">
                Pay once for the selected download plan.
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="border-t border-[#DCD9D0]">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:px-10">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                The NextCV story
              </p>

              <h2 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-[#171714] sm:text-4xl">
                Built from a familiar job-search frustration.
              </h2>

              <div className="mt-7 space-y-5 text-sm leading-7 text-[#66655E] sm:text-base sm:leading-8">
                <p>
                  We started as BCA students in India and experienced the job hunt firsthand. Resume
                  tools could make it easy to spend time creating a document, only to discover that
                  downloading it required an expensive subscription.
                </p>

                <p>
                  We wanted a more straightforward option: a resume builder that lets people work on
                  their document first, use AI assistance when it helps, and understand the cost
                  before downloading.
                </p>

                <p>
                  That idea became NextCV. Today, the platform brings resume building, resume
                  checking, cover letters, shareable resumes, and portfolio tools into one connected
                  workflow.
                </p>
              </div>
            </div>

            {/* Pricing explanation */}
            <div className="self-start border-y border-[#DCD9D0] py-6">
              <div className="flex items-center justify-between gap-4 pb-5">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                    How pricing works
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-normal text-[#171714]">
                    Free to prepare.
                  </h3>
                </div>

                <Sparkles className="h-5 w-5 text-[#77766E]" />
              </div>

              <div className="divide-y divide-[#EAE8E0]">
                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-sm text-[#66655E]">Build, edit, and check</span>
                  <span className="text-sm font-medium text-[#171714]">Free</span>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-sm text-[#66655E]">Resume download plans</span>
                  <span className="font-display text-xl text-[#171714]">₹49–₹399</span>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-sm text-[#66655E]">Billing model</span>
                  <span className="text-sm font-medium text-[#171714]">One-time</span>
                </div>
              </div>

              <p className="pt-4 text-xs leading-5 text-[#77766E]">
                Download pricing depends on the template selected. Check the pricing page for
                current plan details.
              </p>

              <Link
                href="/pricing"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#171714] transition-colors hover:text-[#66655E]"
              >
                See all plans
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="border-t border-[#DCD9D0]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <div className="max-w-3xl">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                What matters to us
              </p>

              <h2 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-[#171714] sm:text-4xl">
                Our mission is to make career tools more accessible.
              </h2>

              <p className="mt-5 text-base leading-7 text-[#66655E] sm:text-lg sm:leading-8">
                We want students, freshers, career changers, and working professionals to have
                practical tools for presenting their skills and experience with clarity.
              </p>
            </div>

            <div className="mt-12 divide-y divide-[#DCD9D0] border-y border-[#DCD9D0]">
              {missionValues.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="grid gap-4 py-7 sm:grid-cols-[56px_1fr_1.2fr] sm:items-start sm:gap-8"
                  >
                    <span className="font-mono text-xs text-[#99978E]">0{index + 1}</span>

                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 shrink-0 text-[#77766E]" />
                      <h3 className="text-base font-medium text-[#171714]">{item.title}</h3>
                    </div>

                    <p className="text-sm leading-6 text-[#66655E]">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Ecosystem */}
        <section className="border-t border-[#DCD9D0]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <div className="max-w-3xl">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                The NextCV ecosystem
              </p>

              <h2 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-[#171714] sm:text-4xl">
                Tools for each step of your application.
              </h2>

              <p className="mt-5 text-base leading-7 text-[#66655E] sm:text-lg sm:leading-8">
                From shaping your resume to sharing your work, NextCV brings together tools that
                support different parts of the job application process.
              </p>
            </div>

            <div className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {ecosystemTools.map((tool, index) => {
                const Icon = tool.icon;

                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group flex flex-col border-t border-[#DCD9D0] py-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#99978E]">0{index + 1}</span>
                      <Icon className="h-5 w-5 text-[#77766E] transition-colors group-hover:text-[#171714]" />
                    </div>

                    <h3 className="mt-5 text-base font-medium text-[#171714] transition-colors group-hover:text-[#66655E]">
                      {tool.title}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-6 text-[#66655E]">{tool.desc}</p>

                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-[#171714]">
                      Explore tool
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Founders */}
        <section className="border-t border-[#DCD9D0]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <div className="max-w-3xl">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                The people behind NextCV
              </p>

              <h2 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-[#171714] sm:text-4xl">
                Meet the founders.
              </h2>

              <p className="mt-5 text-base leading-7 text-[#66655E] sm:text-lg sm:leading-8">
                NextCV is built by a small team focused on making resume preparation and career
                presentation simpler.
              </p>
            </div>

            <div className="mt-12 grid gap-12 md:grid-cols-2">
              {/* Founder 1 */}
              <div className="border-t border-[#DCD9D0] pt-6">
                <div className="flex h-14 w-14 items-center justify-center border border-[#DCD9D0] font-display text-2xl text-[#171714]">
                  A
                </div>

                <h3 className="mt-5 font-display text-2xl text-[#171714]">Aurpit</h3>

                <p className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-[#66655E]">
                  <Code2 className="h-4 w-4" />
                  Co-Founder &amp; Lead Developer
                </p>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#66655E]">
                  Full-stack developer working on NextCV&apos;s application architecture,
                  AI-assisted writing workflows, and product implementation.
                </p>

                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#77766E]">
                  <span>Next.js</span>
                  <span>AI systems</span>
                  <span>Full stack</span>
                </div>
              </div>

              {/* Founder 2 */}
              <div className="border-t border-[#DCD9D0] pt-6">
                <div className="flex h-14 w-14 items-center justify-center border border-[#DCD9D0] font-display text-2xl text-[#171714]">
                  T
                </div>

                <h3 className="mt-5 font-display text-2xl text-[#171714]">Tamanna</h3>

                <p className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-[#66655E]">
                  <Palette className="h-4 w-4" />
                  Co-Founder &amp; Product Lead
                </p>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#66655E]">
                  Product and UX lead focused on document design, resume layouts, and making the
                  platform easier to use.
                </p>

                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#77766E]">
                  <span>Product design</span>
                  <span>UX architecture</span>
                  <span>Resume research</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-[#DCD9D0]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <div className="max-w-4xl">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                Start with your resume
              </p>

              <h2 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-[#171714] sm:text-5xl">
                Make your next application
                <span className="italic"> a little clearer.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-7 text-[#66655E] sm:text-lg sm:leading-8">
                Build your resume, review it against a job description, and choose a download plan
                when you are ready.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/ai-resume-builder"
                  className="inline-flex items-center justify-center gap-3 bg-[#171714] px-7 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
                >
                  Create your resume
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/ats-resume-checker"
                  className="inline-flex items-center justify-center gap-3 border border-[#DCD9D0] px-7 py-3.5 text-sm font-medium text-[#171714] transition-colors hover:bg-[#F5F3EC]"
                >
                  Check your resume
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
