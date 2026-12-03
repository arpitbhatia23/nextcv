import Link from "next/link";
import { createSeoMetadata } from "@/shared/utils/seo";
import {
  FileText,
  Sparkles,
  Check,
  ArrowRight,
  HelpCircle,
  Building,
  Wand2,
  Briefcase,
  GraduationCap,
  Send,
} from "lucide-react";
import ProductScreenshot from "@/shared/components/products/ProductScreenshot";
import ProductBreadcrumbs from "@/shared/components/products/ProductBreadcrumbs";
import RelatedProducts from "@/shared/components/products/RelatedProducts";
import ProductConversionBanner from "@/shared/components/products/ProductConversionBanner";

export const metadata = createSeoMetadata({
  title: "AI Cover Letter Generator (2026): Resume & JD Match | NextCV",
  description:
    "Generate a tailored cover letter from your resume & job description with AI (2026). Draft free, pick your tone & export clean PDFs for ₹79 one-time via UPI.",
  path: "/ai-cover-letter-generator",
  keywords: [
    "ai cover letter generator",
    "ai cover letter generator from resume",
    "cover letter generator india",
    "job description cover letter ai",
    "cover letter for freshers india",
    "ai cover letter writer",
    "cover letter builder pdf download",
    "ai resume and cover letter builder",
    "cover letter based on resume ai",
  ],
});

const faqs = [
  {
    question: "What is an AI cover letter generator?",
    answer:
      "An AI cover letter generator analyzes your resume background and matches it against a specific company name and job description to draft a tailored letter explaining why your skills and projects fit the role.",
  },
  {
    question: "Can NextCV generate a cover letter from my resume?",
    answer:
      "Yes. You can select any resume saved in your NextCV dashboard or upload an external PDF/DOCX resume (up to 5 MB) directly inside the Cover Letter Studio.",
  },
  {
    question: "Can I use a job description to personalize a cover letter?",
    answer:
      "Yes. Pasting the target company's job description allows the AI to weave in relevant keywords and connect your quantified achievements directly to their core requirements.",
  },
  {
    question: "Do Indian recruiters and startups actually read cover letters?",
    answer:
      "Yes—especially for startups (Wellfound, LinkedIn, YC), internships, off-campus cold emails, and career-switch roles where your resume alone doesn't explain your motivation. A crisp, 3-paragraph job-matched letter helps you stand out immediately.",
  },
  {
    question: "Can I choose the writing tone and edit the draft?",
    answer:
      "Yes. Choose between Professional, Enthusiastic, Concise, and Confident tones to match corporate MNCs or fast-moving startups, then customize every line in the live editor before finalizing.",
  },
  {
    question: "Is the AI cover letter generator free, and can I pay via UPI?",
    answer:
      "Drafting, editing, and previewing your cover letter is free. Unlocking the finished, watermark-free PDF is a separate one-time ₹79 purchase via UPI (Google Pay, PhonePe, Paytm), RuPay, or card—with zero monthly subscriptions and not bundled into resume plans.",
  },
  {
    question: "Should I review an AI-generated cover letter before sending it?",
    answer:
      "Always. AI builds a strong, job-matched first draft, and a quick human review ensures your personal project details, company interest, and contact info are 100% accurate.",
  },
];

export default function AICoverLetterPage() {
  const breadcrumbItems = [
    { label: "Products", href: "/product" },
    { label: "AI Cover Letter Generator" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.nextcv.in/ai-cover-letter-generator#app",
        name: "NextCV AI Cover Letter Generator",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        inLanguage: "en-IN",
        url: "https://www.nextcv.in/ai-cover-letter-generator",
        description:
          "Generate a tailored cover letter from your resume, target company, and job description with AI. Draft for free and export clean PDFs for ₹79 one-time via UPI.",
        featureList: [
          "Generate directly from NextCV resume or uploaded PDF/DOCX",
          "Job description keyword & role alignment",
          "Multiple writing tones (Professional, Enthusiastic, Concise, Confident)",
          "Live draft editor & print-ready PDF export for ₹79 via UPI",
        ],
        offers: {
          "@type": "Offer",
          price: "79",
          priceCurrency: "INR",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.nextcv.in/ai-cover-letter-generator#breadcrumb",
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
            name: "Products",
            item: "https://www.nextcv.in/product",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "AI Cover Letter Generator",
            item: "https://www.nextcv.in/ai-cover-letter-generator",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.nextcv.in/ai-cover-letter-generator#faq",
        mainEntity: faqs.map(faq => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FFFEF9] text-[#171714]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="border-b border-[#DCD9D0] bg-[#FFFEF9]">
        <div className="nc-container pb-16 pt-28 sm:pb-24 sm:pt-36">
          <ProductBreadcrumbs items={breadcrumbItems} />

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-8 bg-[#171714]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#66655E]">
                  Context-aware writing tool
                </span>
              </div>

              <h1 className="max-w-3xl font-display text-4xl leading-[1.04] tracking-tight text-[#171714] sm:text-5xl lg:text-6xl">
                Generate a job-specific
                <br />
                <span className="italic">cover letter with AI.</span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-7 text-[#66655E] sm:text-lg">
                Turn your resume and target job description into a personalized cover letter in
                seconds. Draft and edit for free, pick your tone, and unlock a clean PDF for ₹79
                one-time via UPI—no subscriptions.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/dashboard/cover-letter"
                  className="inline-flex h-12 items-center justify-center gap-2 border border-[#171714] bg-[#171714] px-6 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
                >
                  Create a Cover Letter
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/ai-resume-builder"
                  className="inline-flex h-12 items-center justify-center gap-2 border border-[#DCD9D0] bg-transparent px-5 text-sm font-medium text-[#171714] transition-colors hover:bg-[#F5F3EC]"
                >
                  Pair with AI Resume Builder
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs text-[#66655E]">
                <span className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#171714]" />
                  Draft &amp; edit free
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#171714]" />
                  ₹79 one-time PDF via UPI
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#171714]" />
                  Zero recurring subscriptions
                </span>
              </div>
            </div>

            <div>
              <ProductScreenshot
                src="/products/cover-letter/generated-letter.png"
                alt="NextCV AI Cover Letter preview and editor"
                caption="Generated cover letter draft matched with applicant skills and target company requirements."
                label="Cover Letter Studio"
                priority={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* THE DILEMMA */}
      <section className="border-b border-[#DCD9D0] bg-[#F5F3EC] py-16 sm:py-20">
        <div className="nc-container">
          <div className="mb-10 max-w-2xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#77766E]">
              The problem with generic letters
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-[#171714] sm:text-4xl">
              A cover letter should explain
              <br />
              <span className="italic">why you fit this role.</span>
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            <div className="border-t border-[#DCD9D0] pt-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77766E]">
                01 / The copy-paste trap
              </p>
              <h3 className="mt-4 font-display text-2xl text-[#171714]">
                Generic letters get skipped.
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[#66655E]">
                Sending the same generic template to 50 companies with just the company name changed
                fails to highlight why your specific projects or experience matter for their role.
              </p>
            </div>

            <div className="border-t border-[#171714] pt-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77766E]">
                02 / The job-matched alternative
              </p>
              <h3 className="mt-4 font-display text-2xl text-[#171714]">
                A letter built around your experience.
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[#66655E]">
                NextCV connects the exact technologies and accomplishments in your resume with the
                responsibilities outlined in the job description, producing a cohesive pitch for
                your application.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-b border-[#DCD9D0] bg-[#FFFEF9] py-16 sm:py-20">
        <div className="nc-container">
          <div className="max-w-3xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#77766E]">
              Guided generation flow
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-[#171714] sm:text-4xl">
              From your resume
              <br />
              <span className="italic">to a tailored application.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#66655E]">
              Add your resume and job details, generate a tailored draft for free, and unlock your
              print-ready PDF with a one-time ₹79 UPI payment.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Choose Resume Source",
                desc: "Select a resume saved in your NextCV account or upload an existing PDF or DOCX file up to 5 MB.",
                detail: "Your role, skills, and projects anchor the draft.",
                icon: FileText,
              },
              {
                step: "02",
                title: "Job Details & Tone",
                desc: "Enter the company name and paste the job description, then pick a writing tone and letter length.",
                detail: "Matches your pitch directly to the role.",
                icon: Building,
              },
              {
                step: "03",
                title: "Generate & Edit",
                desc: "Generate a tailored first draft, then edit phrasing and personal details in the live editor.",
                detail: "Save drafts and refine anytime for free.",
                icon: Wand2,
              },
              {
                step: "04",
                title: "Preview & Download",
                desc: "Preview the finished letter before unlocking its watermark-free PDF for ₹79 via UPI.",
                detail: "One-time purchase; no monthly subscription.",
                icon: Check,
              },
            ].map(item => {
              const Icon = item.icon;

              return (
                <div key={item.step} className="flex flex-col border-t border-[#DCD9D0] pt-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-[#77766E]">{item.step}</span>
                    <Icon className="h-4 w-4 text-[#171714]" strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-5 font-display text-xl text-[#171714]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#66655E]">{item.desc}</p>

                  <div className="mt-auto border-t border-[#DCD9D0] pt-4">
                    <p className="text-xs leading-5 text-[#77766E]">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISUAL WORKFLOW */}
      <section className="border-b border-[#DCD9D0] bg-[#F5F3EC] py-16 sm:py-20">
        <div className="nc-container">
          <div className="max-w-2xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#77766E]">
              Interface overview
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-[#171714] sm:text-4xl">
              Inside the Cover Letter Studio
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#66655E]">
              Inspect input parameters, tone selection, and real-time output controls.
            </p>
          </div>

          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <div>
              <ProductScreenshot
                src="/products/cover-letter/inputs.png"
                alt="NextCV Cover letter input section with resume selector"
                caption="Select saved resumes or upload a new file, and enter company name & job requirements."
                label="Step 01 & 02: Inputs"
              />
              <h3 className="mt-5 font-display text-xl text-[#171714]">
                Contextual input controls
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#66655E]">
                Flexible resume selection lets you feed either your NextCV dashboard resume or an
                uploaded file.
              </p>
            </div>

            <div>
              <ProductScreenshot
                src="/products/cover-letter/writing-styles.png"
                alt="NextCV writing tone options"
                caption="Choose between Professional, Enthusiastic, and Concise writing tones."
                label="Tone & Style Customization"
              />
              <h3 className="mt-5 font-display text-xl text-[#171714]">Writing style selection</h3>
              <p className="mt-2 text-sm leading-6 text-[#66655E]">
                Adapt tone for different industries—from formal banking institutions to agile tech
                startups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INDIAN HIRING USE CASES */}
      <section className="border-b border-[#DCD9D0] bg-[#FFFEF9] py-16 sm:py-20">
        <div className="nc-container">
          <div className="max-w-2xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#77766E]">
              Where cover letters help
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-[#171714] sm:text-4xl">
              Startups, internships
              <br />
              <span className="italic">and off-campus outreach.</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: GraduationCap,
                number: "01",
                title: "Internships & First Jobs",
                desc: "Explain how your coursework, hackathons, and deployed projects translate into day-one value when you lack formal experience.",
              },
              {
                icon: Send,
                number: "02",
                title: "Cold Emails & Referrals",
                desc: "Turn a Concise-tone draft into a crisp outreach note for hiring managers on LinkedIn, Wellfound, or direct email.",
              },
              {
                icon: Briefcase,
                number: "03",
                title: "Career Switches & Senior Roles",
                desc: "Connect transferable achievements across domains clearly so recruiters immediately understand your transition story.",
              },
            ].map(item => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="border-t border-[#DCD9D0] pt-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#77766E]">{item.number}</span>
                    <Icon className="h-4 w-4 text-[#171714]" strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-5 font-display text-xl text-[#171714]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#66655E]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMBINED RESUME + COVER LETTER */}
      <section className="border-b border-[#DCD9D0] bg-[#F5F3EC] py-16 sm:py-20">
        <div className="nc-container">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#77766E]">
                Combined advantage
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-[#171714] sm:text-4xl">
                Pair your cover letter
                <br />
                <span className="italic">with an ATS resume.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#66655E]">
                Recruiters appreciate consistency. Build your single-column resume, verify your
                keyword match with our free{" "}
                <Link
                  href="/ats-resume-checker"
                  className="font-medium text-[#171714] underline decoration-[#B7B3A8] underline-offset-4 hover:decoration-[#171714]"
                >
                  AI ATS Resume Checker
                </Link>
                , and generate a matching cover letter in minutes.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/ai-resume-builder"
                  className="inline-flex h-11 items-center justify-center gap-2 border border-[#171714] bg-[#171714] px-5 text-xs font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
                >
                  Build Resume First
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  href="/templates"
                  className="inline-flex h-11 items-center justify-center gap-2 border border-[#DCD9D0] bg-[#FFFEF9] px-5 text-xs font-medium text-[#171714] transition-colors hover:bg-white"
                >
                  Browse ATS Templates
                </Link>

                <Link
                  href="/pricing"
                  className="inline-flex h-11 items-center justify-center gap-2 border border-[#DCD9D0] bg-[#FFFEF9] px-5 text-xs font-medium text-[#171714] transition-colors hover:bg-white"
                >
                  View Resume Plans
                </Link>
              </div>
            </div>

            <div className="border-y border-[#DCD9D0] py-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77766E]">
                Resume plans and cover letters
              </p>

              <ul className="mt-5 space-y-4 text-sm text-[#66655E]">
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#171714]" />
                  High-resolution ATS resume PDF from ₹49
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#171714]" />
                  AI Cover Letter available separately for ₹79 via UPI
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#171714]" />
                  Public resume sharing link (/r/yourname)
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#171714]" />
                  Online portfolio website builder (/p/yourname)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="border-b border-[#DCD9D0] bg-[#FFFEF9] py-16 sm:py-20">
        <div className="nc-container">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#171714]" />
                <HelpCircle className="h-4 w-4 text-[#171714]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#77766E]">
                  Common questions
                </span>
              </div>

              <h2 className="font-display text-3xl leading-tight tracking-tight text-[#171714] sm:text-4xl">
                Frequently asked
                <br />
                <span className="italic">questions.</span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#66655E]">
                Details on resume inputs, UPI pricing, tone selection, and draft editing.
              </p>
            </div>

            <div className="border-t border-[#DCD9D0]">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="group border-b border-[#DCD9D0]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-sm font-medium text-[#171714]">
                    <span className="flex items-start gap-4">
                      <span className="pt-0.5 font-mono text-[10px] text-[#77766E]">
                        0{index + 1}
                      </span>
                      <span>{faq.question}</span>
                    </span>

                    <span className="flex h-6 w-6 shrink-0 items-center justify-center text-lg font-light text-[#171714] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="max-w-2xl pb-6 pl-9 text-sm leading-7 text-[#66655E]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <RelatedProducts currentPath="/ai-cover-letter-generator" />

      {/* FINAL CONVERSION CTA */}
      <ProductConversionBanner
        badge="Tailored Applications"
        title="Draft your next cover letter in minutes"
        description="Stop sending identical generic letters. Match your resume with target job descriptions for free, and export clean PDFs for ₹79 one-time via UPI."
        primaryCtaText="Launch Cover Letter Generator"
        primaryCtaHref="/dashboard/cover-letter"
      />
    </div>
  );
}
