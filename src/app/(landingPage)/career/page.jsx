import Link from "next/link";
import careerPages from "../career-pages.json";
import { createSeoMetadata } from "@/shared/utils/seo";
import {
  Briefcase,
  Layers,
  TrendingUp,
  FileText,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export const metadata = createSeoMetadata({
  title: "Career Guides: Job Paths, Salaries & Interview Tips | NextCV",
  description:
    "Explore 120+ comprehensive career guides. Learn in-demand skills, salary benchmarks in India, day-to-day responsibilities, interview loops, and resume tips.",
  path: "/career",
  keywords: [
    "career guides",
    "career guide",
    "career advice India",
    "career paths and salaries",
    "software engineer career guide",
    "job search tips",
    "interview preparation guide",
    "tech career roadmaps",
    "career guide for freshers",
    "highest paying jobs in India",
    "resume tips by industry",
  ],
});

const ITEMS_PER_PAGE = 9;

const popularRoles = [
  { name: "Software Engineer", slug: "software-engineer-career-guide" },
  { name: "Data Scientist", slug: "data-scientist-career-guide" },
  { name: "Product Manager", slug: "product-manager-career-guide" },
  { name: "UX Designer", slug: "ux-designer-career-guide" },
  { name: "Data Analyst", slug: "data-analyst-career-guide" },
  { name: "Business Analyst", slug: "business-analyst-career-guide" },
  { name: "Digital Marketing", slug: "digital-marketing-manager-career-guide" },
  { name: "HR Manager", slug: "hr-manager-career-guide" },
];

const guidePillars = [
  {
    icon: Briefcase,
    title: "Responsibilities & Realities",
    desc: "Understand what professionals actually do day-to-day, key decision frameworks, and cross-team workflows.",
  },
  {
    icon: Layers,
    title: "Must-Have vs. Bonus Skills",
    desc: "Distinguish between baseline technical requirements, core tools, and high-leverage differentiating competencies.",
  },
  {
    icon: TrendingUp,
    title: "Salary Benchmarks in India",
    desc: "Realistic compensation bands (LPA) across Junior (0–2 yrs), Mid-level (3–6 yrs), and Senior (7+ yrs) stages.",
  },
  {
    icon: CheckCircle2,
    title: "Interview Loops & STAR Prep",
    desc: "Breakdowns of recruiter screens, technical assessments, system design, and structured behavioral questions.",
  },
  {
    icon: FileText,
    title: "ATS Resume Writing Strategy",
    desc: "Proven action verbs, quantifiable achievement bullets, and formatting rules to pass automated filters.",
  },
];

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getCategory(item) {
  return item.category || item.type || item.industry || "Career Guide";
}

function getReadTime(item) {
  if (item.readTime) return item.readTime;

  const content = item.content || "";
  const words = content
    .replace(/[#*_`>-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function getExcerpt(item) {
  if (item.excerpt) return item.excerpt;

  const content = item.content || "";

  return content
    .replace(/#{1,6}\s+/g, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`(.*?)`/g, "$1")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/>\s?/g, "")
    .replace(/\n+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 150)
    .concat(content.length > 150 ? "…" : "");
}

function getTitle(item) {
  return item.title || item.name || "Career Guide";
}

function getSlug(item) {
  return item.slug || slugify(getTitle(item));
}

function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 1) return [1];

  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = [1];

  if (currentPage > 4) pages.push("left-ellipsis");

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (currentPage < totalPages - 3) {
    pages.push("right-ellipsis");
  }

  pages.push(totalPages);

  return pages;
}

export default async function CareerList({ searchParams }) {
  const params = await searchParams;
  const rawPage = Number(params?.page) || 1;

  const totalItems = careerPages.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const page = Math.min(Math.max(rawPage, 1), totalPages);

  const startIdx = (page - 1) * ITEMS_PER_PAGE;
  const currentItems = careerPages.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  const pageNumbers = getPageNumbers(page, totalPages);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "NextCV Career Guides Hub",
        url: "https://www.nextcv.in/career",
        description:
          "Comprehensive career guides covering job roles, in-demand technical skills, salary benchmarks in India, and interview preparation roadmaps.",
        publisher: {
          "@type": "Organization",
          name: "NextCV",
          url: "https://www.nextcv.in",
        },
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
            name: "Career Guides",
            item: "https://www.nextcv.in/career",
          },
        ],
      },
      {
        "@type": "ItemList",
        name: `Career Guides - Page ${page}`,
        numberOfItems: currentItems.length,
        itemListElement: currentItems.map((item, idx) => ({
          "@type": "ListItem",
          position: startIdx + idx + 1,
          name: getTitle(item),
          url: `https://www.nextcv.in/career/${getSlug(item)}`,
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#FFFEF9] text-[#24231F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="border-b border-[#EAE8E0] bg-[#FFFEF9]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-24 lg:px-12 lg:pb-24 lg:pt-28">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] text-[#68769D]">
              <span className="h-px w-8 bg-[#68769D]" />
              120+ In-Depth Career Guides
            </div>

            <h1 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-[#24231F] sm:text-5xl lg:text-6xl">
              Comprehensive Career Guides:
              <br />
              <span className="text-[#777970]">Job Roles, Salaries & Roadmaps</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-7 text-[#62645D] sm:text-lg sm:leading-8">
              Explore 120+ practical career guides covering in-demand technical skills, salary
              benchmarks in India, daily responsibilities, interview loops, and ATS resume tips.
            </p>

            {/* Popular roles */}
            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777970]">
                Popular career paths
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                {popularRoles.map(role => (
                  <Link
                    key={role.slug}
                    href={`/career/${role.slug}`}
                    className="group inline-flex items-center gap-1.5 border-b border-[#EAE8E0] pb-1.5 text-sm font-medium text-[#62645D] transition-colors hover:border-[#68769D] hover:text-[#455781]"
                  >
                    {role.name}
                    <ArrowRight className="h-3.5 w-3.5 text-[#9A9B94] transition-transform group-hover:translate-x-0.5 group-hover:text-[#68769D]" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#EAE8E0] pt-7 sm:grid-cols-3 sm:gap-8">
              <div>
                <p className="font-display text-3xl font-medium tracking-tight text-[#24231F]">
                  {totalItems}+
                </p>
                <p className="mt-1.5 text-sm text-[#777970]">Career guides</p>
              </div>

              <div>
                <p className="font-display text-3xl font-medium tracking-tight text-[#24231F]">
                  India Salaries
                </p>
                <p className="mt-1.5 text-sm text-[#777970]">LPA benchmarks</p>
              </div>

              <div>
                <p className="font-display text-3xl font-medium tracking-tight text-[#24231F]">
                  100% Free
                </p>
                <p className="mt-1.5 text-sm text-[#777970]">Open access for all</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GUIDE PILLARS */}
      <section className="border-b border-[#EAE8E0] bg-[#F5F3EC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#68769D]">
              Inside every guide
            </p>

            <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.03em] text-[#24231F] sm:text-4xl">
              What Each Career Guide Covers
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#62645D]">
              Our guides are engineered to give job seekers clear, actionable frameworks rather than
              generic career advice.
            </p>
          </div>

          <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
            {guidePillars.map((pillar, index) => {
              const Icon = pillar.icon;

              return (
                <article key={pillar.title} className="border-t border-[#DCD9CF] py-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium tabular-nums text-[#A1A198]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <Icon className="h-5 w-5 text-[#68769D]" strokeWidth={1.6} />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-medium leading-snug text-[#24231F]">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#777970]">{pillar.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAREER DIRECTORY */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="mb-9 flex flex-col gap-4 border-b border-[#EAE8E0] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#68769D]">
              Career directory
            </p>

            <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#24231F] sm:text-4xl">
              Explore All 120+ Career Roadmaps
            </h2>
          </div>

          <p className="text-sm text-[#777970]">
            Showing <span className="font-medium text-[#24231F]">{startIdx + 1}</span> –{" "}
            <span className="font-medium text-[#24231F]">
              {Math.min(startIdx + currentItems.length, totalItems)}
            </span>{" "}
            of <span className="font-medium text-[#24231F]">{totalItems} guides</span>
          </p>
        </div>

        {/* Guide list */}
        {currentItems.length > 0 ? (
          <div className="grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
            {currentItems.map((item, index) => {
              const title = getTitle(item);
              const slug = getSlug(item);
              const category = getCategory(item);
              const readTime = getReadTime(item);
              const excerpt = getExcerpt(item);

              return (
                <article
                  key={`${slug}-${index}`}
                  className="group flex h-full flex-col border-t border-[#EAE8E0] py-7 transition-colors hover:border-[#68769D]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="max-w-[70%] truncate text-[11px] font-semibold uppercase tracking-widest text-[#68769D]">
                      {category}
                    </span>

                    <span className="shrink-0 text-xs text-[#9A9B94]">{readTime}</span>
                  </div>

                  <div className="mt-6 text-xs font-medium tracking-[0.14em] text-[#B4B3AA]">
                    {String(startIdx + index + 1).padStart(2, "0")}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-medium leading-tight tracking-[-0.025em] text-[#24231F] transition-colors group-hover:text-[#455781]">
                    <Link
                      href={`/career/${slug}`}
                      className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#68769D] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFFEF9]"
                    >
                      {title}
                    </Link>
                  </h3>

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-[#777970]">{excerpt}</p>

                  <div className="mt-auto pt-7">
                    <Link
                      href={`/career/${slug}`}
                      className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#24231F] transition-colors hover:text-[#455781]"
                    >
                      Read guide
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="border-y border-[#EAE8E0] py-20 text-center">
            <h3 className="font-display text-2xl font-medium text-[#24231F]">
              No career guides found
            </h3>

            <p className="mt-3 text-sm text-[#777970]">Try returning to the first page.</p>

            <Link
              href="/career?page=1"
              className="mt-7 inline-flex items-center gap-2 bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#24231F]"
            >
              View career guides
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <nav
            aria-label="Career guides pagination"
            className="mt-12 flex flex-col items-center justify-center gap-5 border-t border-[#EAE8E0] pt-8 sm:flex-row"
          >
            {page > 1 ? (
              <Link
                href={`/career?page=${page - 1}`}
                className="inline-flex h-11 items-center gap-2 border border-[#EAE8E0] px-5 text-sm font-semibold text-[#62645D] transition hover:border-[#68769D] hover:text-[#455781]"
                aria-label="Previous page"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M13 8H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path
                    d="M7 4L3 8L7 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Previous
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex h-11 cursor-not-allowed items-center gap-2 border border-[#EAE8E0] px-5 text-sm font-semibold text-[#B4B3AA]"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M13 8H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path
                    d="M7 4L3 8L7 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Previous
              </span>
            )}

            <div className="flex items-center gap-1">
              {pageNumbers.map((item, index) => {
                if (item === "left-ellipsis" || item === "right-ellipsis") {
                  return (
                    <span
                      key={`${item}-${index}`}
                      className="flex h-11 w-9 items-center justify-center text-sm text-[#9A9B94]"
                    >
                      …
                    </span>
                  );
                }

                const isActive = item === page;

                return (
                  <Link
                    key={item}
                    href={`/career?page=${item}`}
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "flex h-11 min-w-11 items-center justify-center px-3 text-sm font-semibold transition-colors",
                      isActive
                        ? "bg-[#24231F] text-white"
                        : "text-[#62645D] hover:bg-[#F5F3EC] hover:text-[#24231F]",
                    ].join(" ")}
                  >
                    {item}
                  </Link>
                );
              })}
            </div>

            {page < totalPages ? (
              <Link
                href={`/career?page=${page + 1}`}
                className="inline-flex h-11 items-center gap-2 border border-[#EAE8E0] px-5 text-sm font-semibold text-[#62645D] transition hover:border-[#68769D] hover:text-[#455781]"
                aria-label="Next page"
              >
                Next
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path
                    d="M9 4L13 8L9 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex h-11 cursor-not-allowed items-center gap-2 border border-[#EAE8E0] px-5 text-sm font-semibold text-[#B4B3AA]"
              >
                Next
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path
                    d="M9 4L13 8L9 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            )}
          </nav>
        )}
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-[#EAE8E0] bg-[#F5F3EC]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#68769D]">
                <Sparkles className="h-4 w-4" />
                Ready for your next opportunity?
              </p>

              <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-[-0.03em] text-[#24231F] sm:text-4xl lg:text-5xl">
                Build a Resume Tailored to Your Target Career
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-7 text-[#62645D]">
                Combine role-specific insights from our career guides with NextCV&apos;s ATS resume
                builder. Pass automated screening filters and land more interviews.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/ats-resume-builder"
                className="inline-flex items-center justify-center gap-2 bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#24231F]"
              >
                Build ATS Resume Free
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/ats-resume-checker"
                className="inline-flex items-center justify-center gap-2 border border-[#DCD9CF] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#24231F] transition hover:border-[#68769D] hover:bg-[#F0F1F6] hover:text-[#455781]"
              >
                Check Resume Score
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
