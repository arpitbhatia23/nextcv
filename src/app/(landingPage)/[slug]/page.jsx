import Link from "next/link";
import { notFound } from "next/navigation";
import { createSeoMetadata } from "@/shared/utils/seo";
import seoPages from "../seo-pages.json";
import { ArrowRight, Clock } from "lucide-react";

const getPage = slug => seoPages.find(page => page.slug === slug);

const RELATED_GUIDE_LIMIT = 5;

const RELATED_GUIDE_STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "best",
  "between",
  "does",
  "format",
  "formats",
  "fresher",
  "freshers",
  "for",
  "from",
  "guide",
  "how",
  "in",
  "india",
  "layout",
  "meaning",
  "of",
  "on",
  "one",
  "or",
  "resume",
  "resumes",
  "sample",
  "samples",
  "template",
  "templates",
  "the",
  "to",
  "vs",
  "what",
  "with",
  "you",
  "your",
  "2026",
]);

const getGuideTerms = page => {
  const text = [page.slug, page.title, page.h1, ...(page.keywords || [])].join(" ");

  return new Set(
    text
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(term => term.length > 1 && !RELATED_GUIDE_STOP_WORDS.has(term))
  );
};

const getGuideTopics = page => {
  const slug = page.slug.toLowerCase();
  const topics = new Set();

  if (/(^|-)ats(-|$)|screening/.test(slug)) topics.add("ats");

  if (/(cognizant|ltimindtree|tech-mahindra|tcs|infosys|wipro|accenture|hcl|mnc)/.test(slug)) {
    topics.add("employer");
  }

  if (/(builder|price|payment|charges)/.test(slug)) {
    topics.add("builder");
  }

  if (slug.includes("cv")) topics.add("cv");

  if (/(fresher|non-it|bca|mca|career-objective)/.test(slug)) {
    topics.add("early-career");
  }

  if (slug.includes("format")) topics.add("format");

  return topics;
};

const getGuideFingerprint = page =>
  page.slug
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(term => term && !RELATED_GUIDE_STOP_WORDS.has(term))
    .join("-");

const getRelatedGuides = page => {
  const guidePages = [...new Map(seoPages.map(item => [item.slug, item])).values()];

  const documentFrequency = new Map();

  for (const guide of guidePages) {
    for (const term of getGuideTerms(guide)) {
      documentFrequency.set(term, (documentFrequency.get(term) || 0) + 1);
    }
  }

  const currentTerms = getGuideTerms(page);
  const currentTopics = getGuideTopics(page);
  const currentFingerprint = getGuideFingerprint(page);

  const currentKeywords = new Set(
    (page.keywords || []).map(keyword => keyword.toLowerCase().trim())
  );

  return guidePages
    .filter(guide => guide.slug !== page.slug && getGuideFingerprint(guide) !== currentFingerprint)
    .map(guide => {
      let score = 0;
      let sharedTermCount = 0;

      const guideTopics = getGuideTopics(guide);
      const sharesTopic = [...guideTopics].some(topic => currentTopics.has(topic));

      for (const topic of guideTopics) {
        if (currentTopics.has(topic)) score += 5;
      }

      for (const term of getGuideTerms(guide)) {
        if (currentTerms.has(term)) {
          sharedTermCount += 1;

          const frequency = documentFrequency.get(term) || 1;

          score += Math.log((guidePages.length + 1) / (frequency + 1));
        }
      }

      const sharesKeyword = (guide.keywords || []).some(keyword =>
        currentKeywords.has(keyword.toLowerCase().trim())
      );

      if (sharesKeyword) score += 4;

      return {
        guide,
        score,
        isRelevant: sharesTopic || sharedTermCount >= 2 || sharesKeyword,
      };
    })
    .filter(result => result.score > 0 && result.isRelevant)
    .sort((a, b) => b.score - a.score || a.guide.title.localeCompare(b.guide.title))
    .slice(0, RELATED_GUIDE_LIMIT)
    .map(({ guide }) => guide);
};

function renderBold(text) {
  if (!text.includes("**")) return text;

  const parts = text.split(/(\*\*.*?\*\*)/g);

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[#171714]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    return part;
  });
}

function FormattedSectionContent({ content }) {
  if (!content) return null;

  const paragraphs = content.split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="mt-5 space-y-5 text-base leading-[1.85] text-[#393832] sm:text-lg">
      {paragraphs.map((pText, pIdx) => {
        const lines = pText.split("\n");

        const hasBullets = lines.some(
          line => line.trim().startsWith("- ") || line.trim().startsWith("* ")
        );

        if (hasBullets) {
          return (
            <div key={pIdx} className="my-5 space-y-3">
              {lines.map((line, lIdx) => {
                const trimmed = line.trim();

                if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
                  const bulletText = trimmed.replace(/^[-*]\s+/, "");

                  return (
                    <div
                      key={lIdx}
                      className="flex items-start gap-4 text-base leading-[1.8] text-[#393832] sm:text-lg"
                    >
                      <span className="mt-[0.85em] h-1 w-1 shrink-0 bg-[#77766E]" />
                      <span>{renderBold(bulletText)}</span>
                    </div>
                  );
                }

                if (!trimmed.length) return null;

                return (
                  <p key={lIdx} className="text-base leading-[1.85] text-[#393832] sm:text-lg">
                    {renderBold(trimmed)}
                  </p>
                );
              })}
            </div>
          );
        }

        return (
          <p key={pIdx} className="text-base leading-[1.85] text-[#393832] sm:text-lg">
            {renderBold(pText)}
          </p>
        );
      })}
    </div>
  );
}

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return seoPages.map(page => ({ slug: page.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getPage(slug);

  if (!page) return {};

  return createSeoMetadata({
    title: page.title,
    description: page.description,
    path: `/${page.slug}`,
    keywords: page.keywords,
  });
}

export default async function SeoPage({ params }) {
  const { slug } = await params;
  const page = getPage(slug);

  if (!page) notFound();

  const hasFaqs = Array.isArray(page.faqs) && page.faqs.length > 0;

  const showTemplates = page.showTemplates === true;
  const relatedGuides = getRelatedGuides(page);

  const totalWords = (page.sections || []).reduce(
    (acc, section) => acc + (section.content || "").split(/\s+/).length,
    0
  );

  const readTime = Math.max(3, Math.ceil(totalWords / 200));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (page.faqs || []).map(faq => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1 || page.title,
    description: page.description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.nextcv.in/${page.slug}`,
    },
    author: {
      "@type": "Organization",
      name: "NextCV Editorial Team",
      url: "https://www.nextcv.in/about-us",
    },
    publisher: {
      "@type": "Organization",
      name: "NextCV",
      url: "https://www.nextcv.in",
    },
    keywords: Array.isArray(page.keywords) ? page.keywords.join(", ") : undefined,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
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
        name: page.h1,
        item: `https://www.nextcv.in/${page.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FFFEF9] text-[#171714] selection:bg-[#EAE8E0] selection:text-[#171714]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />

      {hasFaqs && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      {/* Article header */}
      <header className="mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36 lg:px-10">
        <div className="max-w-4xl">
          <div className="mb-6 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
            <Link href="/career-guides" className="transition-colors hover:text-[#171714]">
              Career guides
            </Link>
            <span className="h-px w-5 bg-[#DCD9D0]" />
            <span>NextCV editorial</span>
          </div>

          <h1 className="font-display text-4xl font-normal leading-[1.08] tracking-tight text-[#171714] sm:text-6xl lg:text-7xl">
            {page.h1}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#66655E] sm:text-xl sm:leading-9">
            {page.description}
          </p>

          {/* Article metadata */}
          <div className="mt-9 flex flex-col gap-4 border-y border-[#DCD9D0] py-4 text-xs text-[#77766E] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link href="/about-us" className="font-medium text-[#171714] hover:underline">
                NextCV Editorial Team
              </Link>

              <span className="hidden text-[#B8B5AC] sm:inline">/</span>

              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" />
                {readTime} min read
              </span>

              <span className="hidden text-[#B8B5AC] sm:inline">/</span>

              <span>Resume & career advice</span>
            </div>

            <Link
              href={showTemplates ? "/templates" : "/ats-resume-builder"}
              className="inline-flex items-center gap-2 self-start font-medium text-[#171714] transition-colors hover:text-[#66655E]"
            >
              {showTemplates ? "View templates" : "Build a resume"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Article reading area */}
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-20">
          <article className="min-w-0 max-w-3xl">
            {/* Quick summary */}
            <div className="mb-14 border-y border-[#DCD9D0] py-6">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                  At a glance
                </span>
                <span className="h-px w-8 bg-[#DCD9D0]" />
              </div>

              <p className="mt-3 text-sm leading-7 text-[#66655E] sm:text-base">
                This guide explores{" "}
                <span className="font-medium text-[#171714]">{page.h1 || page.title}</span>. Use the
                recommendations below to understand the topic and make informed decisions when
                preparing your resume or job application.
              </p>
            </div>

            {/* Article sections */}
            <div className="divide-y divide-[#EAE8E0]">
              {page.sections && page.sections.length > 0 ? (
                page.sections.map((section, index) => {
                  const stepNum = String(index + 1).padStart(2, "0");
                  const sectionId = `section-${index + 1}`;

                  return (
                    <section
                      key={section.title || index}
                      id={sectionId}
                      className="scroll-mt-28 py-12 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#77766E]">{stepNum}</span>
                        <span className="h-px w-7 bg-[#DCD9D0]" />
                        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#99978E]">
                          Section
                        </span>
                      </div>

                      <h2 className="mt-5 font-display text-2xl font-normal leading-tight tracking-tight text-[#171714] sm:text-3xl">
                        {section.title}
                      </h2>

                      <FormattedSectionContent content={section.content} />
                    </section>
                  );
                })
              ) : (
                <section className="py-8">
                  <p className="text-base leading-8 text-[#393832] sm:text-lg">
                    {showTemplates
                      ? "Use this guide to shape a clear, relevant resume for your next application. NextCV offers one-time download plans ranging from ₹49 to ₹399 with no monthly subscription."
                      : "Use this guide to shape a clear, relevant resume for your next application."}
                  </p>
                </section>
              )}
            </div>

            {/* FAQs */}
            {hasFaqs && (
              <section id="faqs" className="mt-20 scroll-mt-28 border-t border-[#DCD9D0] pt-14">
                <div className="mb-8">
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                    Common questions
                  </p>

                  <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-[#171714] sm:text-4xl">
                    Frequently asked questions
                  </h2>
                </div>

                <div className="divide-y divide-[#EAE8E0]">
                  {page.faqs.map((faq, idx) => (
                    <details key={faq.q || idx} className="group py-6 first:pt-2 last:pb-2">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-5 font-display text-lg font-normal text-[#171714] marker:hidden sm:text-xl">
                        <span>{faq.q}</span>

                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-xl font-light text-[#77766E] transition-transform duration-200 group-open:rotate-45">
                          +
                        </span>
                      </summary>

                      <p className="mt-4 max-w-3xl text-sm leading-7 text-[#66655E] sm:text-base sm:leading-8">
                        {faq.a}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Article CTA */}
            <section className="mt-20 border-t border-[#DCD9D0] pt-12">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                Take the next step
              </p>

              <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-xl">
                  <h2 className="font-display text-3xl font-normal leading-tight tracking-tight text-[#171714] sm:text-4xl">
                    Ready to build your resume?
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-[#66655E]">
                    Put these ideas into practice with NextCV&apos;s resume builder. Free to build,
                    with one-time download plans.
                  </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:shrink-0">
                  <Link
                    href={showTemplates ? "/templates" : "/ats-resume-builder"}
                    className="inline-flex items-center justify-center gap-3 bg-[#171714] px-6 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
                  >
                    {showTemplates ? "Browse templates" : "Build resume"}
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/ats-resume-checker"
                    className="inline-flex items-center justify-center gap-2 border border-[#DCD9D0] px-6 py-3 text-sm font-medium text-[#171714] transition-colors hover:bg-[#F5F3EC]"
                  >
                    Check your resume
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </section>
          </article>

          {/* Editorial sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-12">
              {/* Table of contents */}
              {page.sections && page.sections.length > 0 && (
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                    On this page
                  </p>

                  <nav className="mt-5 space-y-4">
                    {page.sections.map((section, idx) => (
                      <a
                        key={idx}
                        href={`#section-${idx + 1}`}
                        className="group flex items-start gap-3 text-xs leading-5 text-[#66655E] transition-colors hover:text-[#171714]"
                      >
                        <span className="font-mono text-[#99978E] group-hover:text-[#171714]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>

                        <span className="line-clamp-2">{section.title}</span>
                      </a>
                    ))}

                    {hasFaqs && (
                      <a
                        href="#faqs"
                        className="group flex items-start gap-3 border-t border-[#DCD9D0] pt-4 text-xs leading-5 text-[#66655E] transition-colors hover:text-[#171714]"
                      >
                        <span className="font-mono text-[#99978E] group-hover:text-[#171714]">
                          +
                        </span>

                        <span>Frequently asked questions</span>
                      </a>
                    )}
                  </nav>
                </div>
              )}

              {/* Related guides */}
              {relatedGuides.length > 0 && (
                <div className="border-t border-[#DCD9D0] pt-8">
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                    Related reading
                  </p>

                  <div className="mt-5 divide-y divide-[#EAE8E0]">
                    {relatedGuides.map(guide => (
                      <Link
                        key={guide.slug}
                        href={`/${guide.slug}`}
                        className="group block py-4 first:pt-0 last:pb-0"
                      >
                        <p className="text-sm leading-5 text-[#393832] transition-colors group-hover:text-[#171714]">
                          {guide.title}
                        </p>

                        <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-[#77766E] transition-colors group-hover:text-[#171714]">
                          Read guide
                          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Pricing */}
              <div className="border-t border-[#DCD9D0] pt-8">
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                  NextCV pricing
                </p>

                <p className="mt-3 text-sm leading-6 text-[#66655E]">
                  Build your resume for free. Pay once when you&apos;re ready to download, with no
                  recurring subscription.
                </p>

                <Link
                  href="/pricing"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#171714] transition-colors hover:text-[#66655E]"
                >
                  View plans
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
