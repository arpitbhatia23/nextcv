import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Minus,
  DollarSign,
  HelpCircle,
  ChevronDown,
} from "lucide-react";

import {
  comparisonPages,
  getComparisonBySlug,
  comparisonFeatureLabels,
  featureStatusLabels,
} from "../../comparison_pages.js";
import { createSeoMetadata } from "@/shared/utils/seo.js";

// ---------------------------------------------------------
// STATIC PARAMS
// ---------------------------------------------------------

export async function generateStaticParams() {
  return comparisonPages.map(page => ({
    slug: page.slug,
  }));
}

// ---------------------------------------------------------
// METADATA
// ---------------------------------------------------------

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getComparisonBySlug(slug);

  if (!page) {
    return {};
  }

  return createSeoMetadata({
    title: page.seo.title,
    description: page.seo?.description,
    path: `/resume-builder-comparison/${page.slug}`,
  });
}

// ---------------------------------------------------------
// FEATURE STATUS
// ---------------------------------------------------------

function FeatureValue({ value }) {
  const status = featureStatusLabels[value];

  if (!status) {
    return <span className="text-sm text-[#66655E]">{String(value)}</span>;
  }

  if (value === "available") {
    return (
      <span className="inline-flex items-center gap-2 text-sm font-medium text-[#171714]">
        <Check className="h-4 w-4 shrink-0" />
        {status.label}
      </span>
    );
  }

  if (value === "paid") {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-[#66655E]">
        <DollarSign className="h-4 w-4 shrink-0" />
        Paid
      </span>
    );
  }

  if (value === "limited") {
    return <span className="text-sm text-[#66655E]">Limited</span>;
  }

  if (value === "not_verified") {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-[#77766E]">
        <HelpCircle className="h-4 w-4 shrink-0" />
        Not verified
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 text-sm text-[#77766E]">
      <Minus className="h-4 w-4 shrink-0" />
      Not found
    </span>
  );
}

// ---------------------------------------------------------
// NEXTCV FEATURE STATUS
// ---------------------------------------------------------

const nextcvFeatures = {
  resumeBuilder: "available",
  aiWriter: "available",
  atsChecker: "available",
  jdMatching: "available",
  keywordOptimization: "available",
  coverLetter: "available",
  templates: "available",
  resumeSharing: "available",
  portfolio: "available",
  jobSearch: "not_found",
  jobTracker: "not_found",
  interviewPrep: "not_found",
  mobile: "available",
  translation: "not_found",
};

// ---------------------------------------------------------
// COMPARISON TABLE
// ---------------------------------------------------------

function ComparisonTable({ page }) {
  const featureKeys = Object.keys(comparisonFeatureLabels);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-190">
        <div className="grid grid-cols-[1.5fr_1fr_1fr] border-b border-[#DCD9D0]">
          <div className="py-4 pr-4 text-xs font-medium uppercase tracking-[0.14em] text-[#66655E] sm:py-5">
            Feature
          </div>

          <div className="border-l border-[#DCD9D0] px-4 py-4 font-display text-lg sm:px-5 sm:py-5">
            NextCV
          </div>

          <div className="border-l border-[#DCD9D0] px-4 py-4 font-display text-lg sm:px-5 sm:py-5">
            {page.competitor}
          </div>
        </div>

        {featureKeys.map((featureKey, index) => {
          const featureName = comparisonFeatureLabels[featureKey];
          const nextcvValue = nextcvFeatures[featureKey] || "not_found";
          const competitorValue = page.features?.[featureKey] || "not_found";

          return (
            <div
              key={featureKey}
              className={`grid grid-cols-[1.5fr_1fr_1fr] ${
                index !== featureKeys.length - 1 ? "border-b border-[#DCD9D0]" : ""
              }`}
            >
              <div className="py-4 pr-4 text-sm leading-6 text-[#66655E] sm:py-5">
                {featureName}
              </div>

              <div className="border-l border-[#DCD9D0] px-4 py-4 sm:px-5 sm:py-5">
                <FeatureValue value={nextcvValue} />
              </div>

              <div className="border-l border-[#DCD9D0] px-4 py-4 sm:px-5 sm:py-5">
                <FeatureValue value={competitorValue} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// PRICING COMPARISON
// ---------------------------------------------------------

function PricingComparison({ page }) {
  const pricing = page.pricing || {};

  return (
    <div className="grid gap-x-12 sm:grid-cols-2">
      <div className="border-t border-[#DCD9D0] py-7 sm:py-8">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#66655E]">NextCV</p>

        <h3 className="mt-3 font-display text-2xl tracking-[-0.03em] sm:text-3xl">
          Built for Indian job seekers
        </h3>

        <div className="mt-7 space-y-3 text-sm text-[#66655E]">
          <PricingRow label="Free plan" value="Yes" available />
          <PricingRow label="Paid plan" value="Yes" available />
          <PricingRow label="Recurring subscription" value="No for core resume purchase" />
          <PricingRow label="One-time payment" value="Yes" available />
          <PricingRow label="Entry pricing" value="From ₹49" available />
        </div>
      </div>

      <div className="border-t border-[#DCD9D0] py-7 sm:py-8">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#66655E]">
          {page.competitor}
        </p>

        <h3 className="mt-3 font-display text-2xl tracking-[-0.03em] sm:text-3xl">
          Current pricing model
        </h3>

        <div className="mt-7 space-y-3 text-sm text-[#66655E]">
          <PricingRow label="Model" value={pricing.model} />

          <PricingRow
            label="Free plan"
            value={pricing.free ? "Yes" : "No"}
            available={pricing.free}
          />

          <PricingRow
            label="Paid plan"
            value={pricing.paid ? "Yes" : "No"}
            available={pricing.paid}
          />

          <PricingRow
            label="Recurring"
            value={pricing.recurring ? "Yes" : "No"}
            available={!pricing.recurring}
          />

          <PricingRow
            label="Lifetime"
            value={pricing.lifetime ? "Yes" : "No"}
            available={pricing.lifetime}
          />

          {pricing.oneTime && <PricingRow label="One-time" value="Available" available />}
        </div>
      </div>
    </div>
  );
}

function PricingRow({ label, value, available = false }) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-[#DCD9D0] pb-3 last:border-0">
      <span>{label}</span>

      <span
        className={
          available ? "text-right font-medium text-[#171714]" : "text-right text-[#66655E]"
        }
      >
        {value}
      </span>
    </div>
  );
}

// ---------------------------------------------------------
// SECTION HEADING
// ---------------------------------------------------------

function SectionHeading({ eyebrow, heading, description }) {
  return (
    <div className="mb-10 max-w-3xl">
      {eyebrow && (
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#66655E]">{eyebrow}</p>
      )}

      <h2 className="mt-3 font-display text-3xl tracking-[-0.035em] sm:text-4xl">{heading}</h2>

      {description && (
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#66655E]">{description}</p>
      )}
    </div>
  );
}

// ---------------------------------------------------------
// GENERIC CONTENT SECTION
// ---------------------------------------------------------

function ContentSection({ eyebrow = "Comparison", heading, description, bullets = [] }) {
  return (
    <section className="border-t border-[#DCD9D0] py-16 sm:py-20">
      <SectionHeading eyebrow={eyebrow} heading={heading} description={description} />

      {bullets.length > 0 && (
        <div className="grid gap-x-10 sm:grid-cols-2">
          {bullets.map(item => (
            <div key={item} className="flex items-start gap-3 border-b border-[#DCD9D0] py-4">
              <Check className="mt-1 h-4 w-4 shrink-0 text-[#171714]" />

              <span className="text-sm leading-6 text-[#66655E]">{item}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------
// DYNAMIC CONTENT SECTIONS
// ---------------------------------------------------------

function ComparisonContent({ page }) {
  const sections = page.sections || [];

  return (
    <>
      {sections.map((section, index) => {
        const sectionName = typeof section === "string" ? section.toLowerCase() : "";

        if (sectionName.includes("pricing")) {
          return (
            <section
              key={`${section}-${index}`}
              className="border-t border-[#DCD9D0] py-16 sm:py-20"
            >
              <SectionHeading
                eyebrow="Pricing"
                heading={`NextCV vs ${page.competitor} pricing`}
                description="Compare the pricing structure before choosing a resume builder. Pricing and feature availability can change over time."
              />

              <PricingComparison page={page} />
            </section>
          );
        }

        if (sectionName.includes("ats") || sectionName.includes("optimization")) {
          return (
            <ContentSection
              key={`${section}-${index}`}
              eyebrow="ATS"
              heading={`ATS optimization: NextCV vs ${page.competitor}`}
              description={`ATS compatibility is one of the most important factors when comparing ${page.competitor} with NextCV. The goal is not simply a high score, but a readable resume with relevant structure, keywords and job-specific content.`}
              bullets={[
                "ATS-focused resume structure",
                "Resume analysis",
                "Job-description keyword comparison",
                "Readable professional layouts",
                "Keyword-focused application workflow",
              ]}
            />
          );
        }

        if (sectionName.includes("ai") || sectionName.includes("writing")) {
          return (
            <ContentSection
              key={`${section}-${index}`}
              eyebrow="AI Resume Tools"
              heading={`AI resume writing: NextCV vs ${page.competitor}`}
              description="AI tools can accelerate resume creation, but the final quality depends on the candidate's actual experience, projects, skills and target role."
              bullets={[
                "AI-generated professional summaries",
                "AI-assisted bullet points",
                "Skills suggestions",
                "Job-specific resume content",
                "AI-assisted career documents",
              ]}
            />
          );
        }

        if (
          sectionName.includes("job description") ||
          sectionName.includes("job matching") ||
          sectionName.includes("keyword")
        ) {
          return (
            <ContentSection
              key={`${section}-${index}`}
              eyebrow="Job Matching"
              heading="Job-description matching and keywords"
              description="Job-description matching helps identify the skills and keywords that matter for a specific role. This is especially useful when creating multiple versions of a resume for different applications."
              bullets={[
                "Job-description analysis",
                "Keyword gap identification",
                "Targeted resume improvements",
                "Relevant skills and phrases",
                "More tailored application content",
              ]}
            />
          );
        }

        if (sectionName.includes("cover letter")) {
          return (
            <ContentSection
              key={`${section}-${index}`}
              eyebrow="Cover Letter"
              heading={`Cover letters with NextCV and ${page.competitor}`}
              description="A resume builder becomes more useful when the same career information can be reused for a targeted cover letter."
              bullets={[
                "AI-assisted cover letter creation",
                "Job-specific content",
                "Resume information reuse",
                "Professional formatting",
              ]}
            />
          );
        }

        if (sectionName.includes("template")) {
          return (
            <ContentSection
              key={`${section}-${index}`}
              eyebrow="Templates"
              heading="Resume templates"
              description="Templates should balance visual quality with readability and ATS compatibility. The best template depends on the type of company and role you are applying to."
              bullets={[
                "Professional resume layouts",
                "ATS-friendly structure",
                "Multiple design options",
                "Different career-stage layouts",
                "Readable typography and spacing",
              ]}
            />
          );
        }

        if (sectionName.includes("sharing") || sectionName.includes("portfolio")) {
          return (
            <ContentSection
              key={`${section}-${index}`}
              eyebrow="Online Resume"
              heading="Resume sharing and portfolio"
              description="A resume does not have to stop at a PDF. Online resume links and portfolios can give recruiters another way to review a candidate's work."
              bullets={[
                "Public resume sharing",
                "Online professional profile",
                "Portfolio workflow",
                "Recruiter-friendly access",
                "Resume-to-portfolio journey",
              ]}
            />
          );
        }

        if (sectionName.includes("job search") || sectionName.includes("job tracker")) {
          return (
            <ContentSection
              key={`${section}-${index}`}
              eyebrow="Career Tools"
              heading="Career and job-search tools"
              description="Some resume platforms are also career platforms. Compare whether the additional job-search and application-management features are actually useful for your workflow."
              bullets={[
                "Job-search capabilities",
                "Application tracking",
                "Resume tailoring",
                "Career workflow support",
              ]}
            />
          );
        }

        if (sectionName.includes("fresher") || sectionName.includes("indian")) {
          return (
            <ContentSection
              key={`${section}-${index}`}
              eyebrow="For Indian Freshers"
              heading="Which option is better for Indian students and freshers?"
              description="For Indian students and freshers, affordability, ATS compatibility, projects, education, skills and easy resume customization are particularly important."
              bullets={[
                "Student-friendly resume workflow",
                "Project-focused sections",
                "Education and certification support",
                "ATS-focused applications",
                "Affordable entry pricing",
              ]}
            />
          );
        }

        if (sectionName.includes("mobile")) {
          return (
            <ContentSection
              key={`${section}-${index}`}
              eyebrow="Accessibility"
              heading="Mobile experience"
              description="Mobile availability can be useful when candidates need to update resumes or apply for jobs away from a desktop."
              bullets={[
                "Responsive resume creation",
                "Accessible editing workflow",
                "Easy access to saved resumes",
              ]}
            />
          );
        }

        if (sectionName.includes("interview")) {
          return (
            <ContentSection
              key={`${section}-${index}`}
              eyebrow="Interview Preparation"
              heading="Interview preparation"
              description="Resume tools increasingly include interview preparation. This can be useful, but it should be evaluated separately from the quality of the resume itself."
              bullets={[
                "Interview question preparation",
                "Role-specific preparation",
                "Career preparation tools",
              ]}
            />
          );
        }

        if (sectionName.includes("comparison")) {
          return (
            <section
              key={`${section}-${index}`}
              className="border-t border-[#DCD9D0] py-16 sm:py-20"
            >
              <SectionHeading
                eyebrow="Feature Comparison"
                heading={`NextCV vs ${page.competitor}`}
                description="Compare the major resume and career features available on both platforms."
              />

              <ComparisonTable page={page} />
            </section>
          );
        }

        return null;
      })}
    </>
  );
}

// ---------------------------------------------------------
// STRENGTHS
// ---------------------------------------------------------

function StrengthsSection({ page }) {
  return (
    <section className="border-t border-[#DCD9D0] py-16 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#66655E]">
            {page.competitor}
          </p>

          <h2 className="mt-3 font-display text-3xl tracking-[-0.035em]">
            Where {page.competitor} is strong
          </h2>

          <div className="mt-7">
            {(page.competitorStrengths || []).map(item => (
              <div key={item} className="flex items-start gap-3 border-b border-[#DCD9D0] py-4">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#66655E]" />

                <span className="text-sm leading-6 text-[#66655E]">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#66655E]">NextCV</p>

          <h2 className="mt-3 font-display text-3xl tracking-[-0.035em]">
            Where NextCV is different
          </h2>

          <div className="mt-7">
            {(page.nextcvAdvantages || []).map(item => (
              <div key={item} className="flex items-start gap-3 border-b border-[#DCD9D0] py-4">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#171714]" />

                <span className="text-sm leading-6 text-[#66655E]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------
// VERDICT
// ---------------------------------------------------------

function VerdictSection({ page }) {
  return (
    <section className="border-t border-[#DCD9D0] py-16 sm:py-20">
      <SectionHeading
        eyebrow="Our Take"
        heading={`NextCV vs ${page.competitor}: which should you choose?`}
      />

      <p className="max-w-3xl border-l-2 border-[#171714] pl-6 text-base leading-8 text-[#66655E]">
        {page.verdict}
      </p>
    </section>
  );
}

// ---------------------------------------------------------
// FAQ
// ---------------------------------------------------------

function FAQSection({ page }) {
  if (!page.faq?.length) {
    return null;
  }

  return (
    <section className="border-t border-[#DCD9D0] py-16 sm:py-20">
      <SectionHeading
        eyebrow="FAQ"
        heading="Frequently asked questions"
        description={`Common questions about NextCV and ${page.competitor}.`}
      />

      <div className="border-t border-[#DCD9D0]">
        {page.faq.map((item, index) => (
          <details
            key={item.question}
            className="group border-b border-[#DCD9D0]"
            open={index === 0}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left marker:hidden [&::-webkit-details-marker]:hidden">
              <span className="text-base font-medium leading-6 text-[#171714] transition-colors group-hover:text-[#66655E] sm:text-lg">
                {item.question}
              </span>

              <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#77766E] transition-transform duration-300 group-open:rotate-180">
                <ChevronDown className="h-5 w-5" />
              </span>
            </summary>

            <div className="max-w-3xl pb-6 pr-10">
              <p className="text-sm leading-7 text-[#66655E]">{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------
// MAIN PAGE
// ---------------------------------------------------------

export default async function ComparisonPage({ params }) {
  const { slug } = await params;
  const page = getComparisonBySlug(slug);

  if (!page) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: page.seo?.title || page.hero?.title,
        description: page.seo?.description || page.hero?.description,
        url: `https://www.nextcv.in/resume-builder-comparison/${page.slug}`,
      },
      {
        "@type": "BreadcrumbList",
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
            name: "Resume Builder Comparison",
            item: "https://www.nextcv.in/resume-builder-comparison",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.hero?.title || `NextCV vs ${page.competitor}`,
            item: `https://www.nextcv.in/resume-builder-comparison/${page.slug}`,
          },
        ],
      },
      ...(page.faq?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: page.faq.map(item => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="min-h-screen bg-[#FFFEF9] text-[#171714]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 lg:px-10 lg:pb-24 lg:pt-20">
        <Link
          href="/resume-builder-comparison"
          className="inline-flex items-center gap-2 text-sm text-[#66655E] transition-colors hover:text-[#171714]"
        >
          <ArrowLeft className="h-4 w-4" />
          All comparisons
        </Link>

        <div className="mt-14 max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#66655E]">
            {page.hero.eyebrow}
          </p>

          <h1 className="mt-5 font-display text-4xl leading-[1.06] tracking-[-0.045em] sm:text-5xl lg:text-7xl">
            {page.hero.title}
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#66655E] sm:text-lg">
            {page.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#171714] px-6 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
            >
              Build Your Resume Free
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 border border-[#DCD9D0] px-6 py-3.5 text-sm font-medium text-[#171714] transition-colors hover:bg-[#F5F3EC]"
            >
              View NextCV Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-6xl">
          <section className="border-t border-[#DCD9D0] py-16 sm:py-20">
            <SectionHeading
              eyebrow="At a Glance"
              heading={`NextCV vs ${page.competitor}`}
              description={`A feature-by-feature comparison of NextCV and ${page.competitor}.`}
            />

            <ComparisonTable page={page} />
          </section>

          <ComparisonContent page={page} />

          <StrengthsSection page={page} />

          <VerdictSection page={page} />

          <FAQSection page={page} />
        </div>
      </section>

      {/* CTA */}
      <section className="mt-10 border-t border-[#DCD9D0]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#66655E]">NextCV</p>

            <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-tight tracking-[-0.04em] sm:text-5xl">
              Build your resume
              <span className="italic text-[#77766E]"> before you pay.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#66655E]">
              Create, edit and improve your resume with NextCV, then choose the plan that fits your
              application.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-[#171714] px-7 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
              >
                Create Your Resume
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <Link
                href="/resume-builder-comparison"
                className="inline-flex items-center gap-2 border border-[#DCD9D0] px-7 py-3.5 text-sm font-medium text-[#171714] transition-colors hover:bg-[#F5F3EC]"
              >
                Compare More Builders
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
