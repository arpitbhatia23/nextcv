import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Minus,
  DollarSign,
  ChevronDown,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { createSeoMetadata } from "@/shared/utils/seo";
import { comparisonPages } from "../comparison_pages.js";

export const metadata = createSeoMetadata({
  title: "Resume Builder Comparison (2026): NextCV vs Top 9 Tools | NextCV",
  description:
    "Compare NextCV with Zety, Resume.io, Canva, Novorésumé & Naukri. Compare ATS scores, AI writing, and one-time ₹49 pricing vs $25/month recurring subscriptions.",
  path: "/resume-builder-comparison",
  keywords: [
    "resume builder comparison",
    "best resume builder india",
    "nextcv vs resume io",
    "nextcv vs zety",
    "nextcv vs canva",
    "ats resume builder india",
    "affordable resume builder",
    "resume builder comparison 2026",
  ],
});

const categories = [
  "All",
  "Resume Builder",
  "ATS Resume Builder",
  "AI Resume Builder",
  "India Resume Builder",
  "Design Resume Builder",
];

const faqs = [
  {
    q: "Why does NextCV charge ₹49 one-time instead of a monthly subscription?",
    a: "Many global resume builders offer subscription plans that can cost $15–$25 per month. NextCV was built with Indian students and freshers in mind: you can build and preview your resume for free, then pay from ₹49 for a download, without a recurring subscription.",
  },
  {
    q: "Can I use Canva instead of an ATS resume builder?",
    a: "Canva is a flexible graphic design tool and can be useful for visually creative resumes. However, ATS compatibility depends on the specific template and how the exported file is structured. NextCV focuses on clean, text-selectable resume PDFs designed to be easier for applicant tracking systems to read. No resume format can guarantee perfect parsing across every ATS.",
  },
  {
    q: "Which resume builder is best for Indian freshers and campus placements?",
    a: "NextCV is designed for the Indian hiring ecosystem, with resume fields and templates suited to students and freshers. You can include education details such as CGPA, Class 10th and 12th marks, project descriptions, technical skills, and links to GitHub or deployed projects.",
  },
  {
    q: "Can I test my resume and check my ATS score before paying?",
    a: "Yes. You can build, format, and preview your resume on NextCV for free. You can also use the NextCV ATS Resume Checker to review your resume and identify possible improvements before downloading.",
  },
  {
    q: "Can I edit my resume after downloading it?",
    a: "Your resume can remain saved in your NextCV dashboard so you can return to update project details, add skills, or tailor your experience for different job applications.",
  },
];

function getFeatureTags(page) {
  const features = page.features || {};
  const tags = [];

  if (features.atsChecker === "available" || features.atsChecker === "paid") {
    tags.push("ATS");
  }
  if (features.aiWriter === "available" || features.aiWriter === "paid") {
    tags.push("AI");
  }
  if (features.templates === "available" || features.templates === "paid") {
    tags.push("Templates");
  }
  if (features.jdMatching === "available" || features.jdMatching === "paid") {
    tags.push("Job Matching");
  }
  if (features.coverLetter === "available" || features.coverLetter === "paid") {
    tags.push("Cover Letter");
  }
  if (features.portfolio === "available" || features.portfolio === "paid") {
    tags.push("Portfolio");
  }

  return tags.slice(0, 5);
}

function FeatureMiniStatus({ value }) {
  if (value === "available") {
    return (
      <span className="inline-flex items-center gap-1.5 font-medium text-[#171714]">
        <Check className="h-3.5 w-3.5" />
        Available
      </span>
    );
  }

  if (value === "paid") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[#66655E]">
        <DollarSign className="h-3.5 w-3.5" />
        Paid
      </span>
    );
  }

  if (value === "limited") {
    return <span className="text-[#66655E]">Limited</span>;
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-[#77766E]">
      <Minus className="h-3.5 w-3.5" />
      Not available
    </span>
  );
}

function ComparisonCard({ page }) {
  const tags = getFeatureTags(page);
  const features = page.features || {};

  return (
    <Link
      href={`/resume-builder-comparison/${page.slug}`}
      className="group block border-t border-[#DCD9D0] bg-transparent py-7 transition-colors duration-300 hover:border-[#171714] sm:py-8"
    >
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#66655E]">
            {page.category}
          </p>

          <h2 className="mt-3 font-display text-2xl tracking-[-0.03em] text-[#171714] sm:text-3xl">
            NextCV vs {page.competitor}
          </h2>
        </div>

        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#77766E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#171714]" />
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-[#66655E]">{page.hero.description}</p>

      {tags.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#77766E]">
          {tags.map((tag, index) => (
            <span key={tag} className="flex items-center gap-4">
              {index > 0 && (
                <span aria-hidden="true" className="text-[#DCD9D0]">
                  /
                </span>
              )}
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-[#DCD9D0] pt-5 sm:grid-cols-2">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-[#66655E]">ATS Checker</span>
          <FeatureMiniStatus value={features.atsChecker} />
        </div>

        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-[#66655E]">AI Writer</span>
          <FeatureMiniStatus value={features.aiWriter} />
        </div>

        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-[#66655E]">Job Matching</span>
          <FeatureMiniStatus value={features.jdMatching} />
        </div>

        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-[#66655E]">Portfolio</span>
          <FeatureMiniStatus value={features.portfolio} />
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#171714]">
        Read comparison
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}

function CategoryFilter({ activeCategory }) {
  return (
    <nav
      aria-label="Filter comparisons by category"
      className="mb-10 flex gap-6 overflow-x-auto border-b border-[#DCD9D0]"
    >
      {categories.map(category => {
        const isActive = activeCategory === category;

        const href =
          category === "All"
            ? "/resume-builder-comparison"
            : `/resume-builder-comparison?category=${encodeURIComponent(category)}`;

        return (
          <Link
            key={category}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`shrink-0 border-b-2 px-1 py-3 text-sm transition-colors ${
              isActive
                ? "border-[#171714] font-medium text-[#171714]"
                : "border-transparent text-[#77766E] hover:text-[#171714]"
            }`}
          >
            {category}
          </Link>
        );
      })}
    </nav>
  );
}

export default async function ResumeBuilderComparisonPage({ searchParams }) {
  const params = await searchParams;
  const requestedCategory = typeof params?.category === "string" ? params.category : "All";

  const activeCategory = categories.includes(requestedCategory) ? requestedCategory : "All";

  const filteredPages =
    activeCategory === "All"
      ? comparisonPages
      : comparisonPages.filter(page => page.category === activeCategory);

  const sortedPages = [...filteredPages].sort((a, b) => a.priority - b.priority);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Resume Builder Comparison Hub",
        description:
          "Compare NextCV with Zety, Resume.io, Canva, Novorésumé & Naukri. Compare ATS scores, AI writing, and one-time pricing vs recurring subscriptions.",
        url: "https://www.nextcv.in/resume-builder-comparison",
      },
      {
        "@type": "ItemList",
        name: "Resume Builder Comparisons",
        numberOfItems: comparisonPages.length,
        itemListElement: comparisonPages.map((page, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `NextCV vs ${page.competitor}`,
          url: `https://www.nextcv.in/resume-builder-comparison/${page.slug}`,
        })),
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
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: {
            "@type": "Answer",
            text: a,
          },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#FFFEF9] text-[#171714]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 lg:px-10 lg:pb-20 lg:pt-32">
        <div className="max-w-4xl">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#66655E]">
            <Sparkles className="h-4 w-4" />
            Comprehensive Resume Builder Benchmark (2026)
          </p>

          <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-7xl">
            Compare NextCV with
            <span className="italic text-[#77766E]"> popular resume builders.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-[#66655E] sm:text-lg">
            Compare one-time pricing against monthly subscriptions, evaluate ATS compatibility, and
            explore AI bullet generation to choose the right platform for your job hunt.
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
              className="inline-flex items-center gap-2 border border-[#DCD9D0] bg-transparent px-6 py-3.5 text-sm font-medium text-[#171714] transition-colors hover:bg-[#F5F3EC]"
            >
              View Transparent Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* EXECUTIVE COMPARISON TABLE */}
      <section className="border-y border-[#DCD9D0] bg-[#F5F3EC] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#66655E]">
              Quick Benchmark
            </p>

            <h2 className="mt-3 font-display text-3xl tracking-[-0.035em] text-[#171714] sm:text-4xl">
              NextCV vs Industry Competitor Categories
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#66655E]">
              How NextCV's pay-once architecture compares to global subscription platforms, graphic
              design suites, and job portals.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-170 text-left text-sm">
              <thead className="border-b border-[#DCD9D0] text-xs font-medium uppercase tracking-wider text-[#66655E]">
                <tr>
                  <th className="px-5 py-4 font-medium">Platform Category</th>
                  <th className="px-5 py-4 font-medium">Pricing Model</th>
                  <th className="px-5 py-4 font-medium">Auto-Debit Risk</th>
                  <th className="px-5 py-4 font-medium">ATS Parseability</th>
                  <th className="px-5 py-4 font-medium">AI Bullet Tuning</th>
                  <th className="px-5 py-4 font-medium">India Hiring Fit</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#DCD9D0] text-[#171714]">
                <tr>
                  <td className="px-5 py-5 font-medium">
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      NextCV
                    </span>
                  </td>
                  <td className="px-5 py-5 font-medium">From ₹49 (One-Time)</td>
                  <td className="px-5 py-5">No recurring auto-debit</td>
                  <td className="px-5 py-5">Text-selectable PDF</td>
                  <td className="px-5 py-5">Included free</td>
                  <td className="px-5 py-5">CGPA, +91, Indian IT</td>
                </tr>

                <tr>
                  <td className="px-5 py-5 font-medium">Global Builders (Resume.io, Zety)</td>
                  <td className="px-5 py-5 text-[#66655E]">$15–$25 / month</td>
                  <td className="px-5 py-5 text-[#66655E]">Recurring monthly</td>
                  <td className="px-5 py-5 text-[#66655E]">Often text-based formats</td>
                  <td className="px-5 py-5 text-[#66655E]">Paid features vary</td>
                  <td className="px-5 py-5 text-[#66655E]">USD pricing</td>
                </tr>

                <tr>
                  <td className="px-5 py-5 font-medium">Design Suites (Canva)</td>
                  <td className="px-5 py-5 text-[#66655E]">Free or Pro subscription</td>
                  <td className="px-5 py-5 text-[#66655E]">Recurring for Pro</td>
                  <td className="px-5 py-5 text-[#66655E]">Varies by template</td>
                  <td className="px-5 py-5 text-[#66655E]">General design AI</td>
                  <td className="px-5 py-5 text-[#66655E]">Flexible design layouts</td>
                </tr>

                <tr>
                  <td className="px-5 py-5 font-medium">Job Boards (Naukri)</td>
                  <td className="px-5 py-5 text-[#66655E]">Free basic / paid services</td>
                  <td className="px-5 py-5 text-[#66655E]">Depends on service</td>
                  <td className="px-5 py-5 text-[#66655E]">Standard text formats</td>
                  <td className="px-5 py-5 text-[#66655E]">Varies by service</td>
                  <td className="px-5 py-5 text-[#66655E]">India-focused</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* COMPARISON GRID */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#66655E]">
              Platform Head-to-Head
            </p>

            <h2 className="mt-3 font-display text-3xl tracking-[-0.035em] sm:text-4xl">
              Choose a specific comparison
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[#66655E]">
            Detailed breakdowns comparing pricing structures, feature tables, ATS parsers, and
            candidate use cases.
          </p>
        </div>

        <CategoryFilter activeCategory={activeCategory} />

        {sortedPages.length > 0 ? (
          <div className="grid gap-x-10 md:grid-cols-2">
            {sortedPages.map(page => (
              <ComparisonCard key={page.slug} page={page} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <h3 className="font-display text-2xl">No comparisons found</h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#66655E]">
              Try selecting another category above.
            </p>

            <Link
              href="/resume-builder-comparison"
              className="mt-6 inline-flex items-center gap-2 bg-[#171714] px-5 py-3 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
            >
              View All Comparisons
            </Link>
          </div>
        )}
      </section>
      {/* FAQ SECTION */}
      <section className="border-t border-[#DCD9D0] bg-[#F5F3EC] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#66655E]">
              Clear Answers
            </p>

            <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.035em] text-[#171714] sm:text-4xl">
              Frequently asked questions
              <span className="italic text-[#77766E]"> about resume builders.</span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#66655E]">
              Compare pricing, ATS readability, and resume-building features before choosing the
              right tool for your next application.
            </p>
          </div>

          <div className="border-t border-[#DCD9D0]">
            {faqs.map(({ q, a }, index) => (
              <details key={q} className="group border-b border-[#DCD9D0]" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="text-base font-medium leading-6 text-[#171714] transition-colors group-hover:text-[#66655E] sm:text-lg">
                    {q}
                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#77766E] transition-transform duration-300 group-open:rotate-180">
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </summary>

                <div className="max-w-3xl pb-6 pr-10">
                  <p className="text-sm leading-7 text-[#66655E]">{a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-[#DCD9D0] bg-[#FFFEF9]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#66655E]">
              Get Started
            </p>

            <h2 className="mt-4 font-display text-4xl leading-tight tracking-[-0.04em] sm:text-5xl">
              Build your resume
              <span className="italic text-[#77766E]"> before you pay.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-[#66655E]">
              Test your ATS score, customize bullet points with AI, and download your final PDF for
              just ₹49 one-time.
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
                href="/pricing"
                className="inline-flex items-center gap-2 border border-[#DCD9D0] bg-transparent px-7 py-3.5 text-sm font-medium text-[#171714] transition-colors hover:bg-[#F5F3EC]"
              >
                View Transparent Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
