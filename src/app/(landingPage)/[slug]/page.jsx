import Link from "next/link";
import { notFound } from "next/navigation";
import { createSeoMetadata } from "@/shared/utils/seo";
import seoPages from "../seo-pages.json";
import { ArrowRight, Clock } from "lucide-react";
import { Fraunces, DM_Sans, IBM_Plex_Mono } from "next/font/google";

const editorial = Fraunces({
  variable: "--font-editorial",
  subsets: ["latin"],
  display: "swap",
});

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const getPage = slug => seoPages.find(page => page.slug === slug);

const ARTICLE_DATE_PATTERN =
  /^\d{4}-\d{2}-\d{2}(?:T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/;
const articleDateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "long",
  timeZone: "UTC",
});

function getArticleDate(value) {
  if (
    typeof value !== "string" ||
    !ARTICLE_DATE_PATTERN.test(value) ||
    !Number.isFinite(Date.parse(value))
  ) {
    return undefined;
  }

  const day = value.slice(0, 10);
  const calendarDate = new Date(`${day}T00:00:00Z`);
  if (!Number.isFinite(calendarDate.getTime()) || !calendarDate.toISOString().startsWith(day)) {
    return undefined;
  }

  return { value, day, label: articleDateFormatter.format(calendarDate) };
}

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
        <strong key={idx} className="font-semibold text-[#24231F]">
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
    <div className="mt-6 space-y-6 font-(--font-body) text-[16px] leading-[1.9] text-[#55544D] sm:text-[17px]">
      {paragraphs.map((pText, pIdx) => {
        const lines = pText.split("\n");

        const hasBullets = lines.some(
          line => line.trim().startsWith("- ") || line.trim().startsWith("* ")
        );

        if (hasBullets) {
          return (
            <div key={pIdx} className="my-6 space-y-4">
              {lines.map((line, lIdx) => {
                const trimmed = line.trim();

                if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
                  const bulletText = trimmed.replace(/^[-*]\s+/, "");

                  return (
                    <div key={lIdx} className="flex items-start gap-4">
                      <span className="mt-[0.9em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#A19D91]" />
                      <span>{renderBold(bulletText)}</span>
                    </div>
                  );
                }

                if (!trimmed.length) return null;

                return <p key={lIdx}>{renderBold(trimmed)}</p>;
              })}
            </div>
          );
        }

        return <p key={pIdx}>{renderBold(pText)}</p>;
      })}
    </div>
  );
}

function getExpandedGuideContent(page) {
  const primaryKeyword = (page.keywords || [])[0] || page.h1 || page.title;
  const secondaryKeywords = (page.keywords || []).slice(1, 3);
  const keywordContext = secondaryKeywords.length
    ? `Keep terms such as ${secondaryKeywords.join(" and ")} in context, but prioritize accuracy over repetition.`
    : "Keep the advice relevant to the specific role or document type, rather than repeating generic keywords.";

  return [
    {
      title: "Key takeaway",
      content: `Use this guide as a practical decision aid for ${primaryKeyword}. The goal is not to copy every example. It is to select the requirements that are accurate for your role, verify them against the live vacancy or application instructions, and produce a clear, consistent final document.`,
    },
    {
      title: "Build the answer from evidence",
      content: `Start by separating facts you can verify from assumptions you still need to check. Confirm the employer, programme, role, qualification, date, location, fee, format or portal instruction directly from the most recent official source. For a personal document, gather the original marksheets, job descriptions, project files and profile details before drafting or revising. ${keywordContext}`,
    },
    {
      title: "Use a three-pass review",
      content: `First, complete the structure: check section order, headings and missing information. Second, test the substance: remove unsupported claims, vague statements and details that do not help the reader choose or evaluate you. Third, test the final output across PDF or DOCX export, screen size, plain text and the application form. A clean final document should preserve the same names, dates, scores and claims everywhere it is submitted.`,
    },
    {
      title: "Common mistakes to avoid",
      content: `Do not make one piece of evidence answer every requirement, inflate a title or qualification, reuse an outdated document across unrelated roles, or rely only on a website preview. Avoid copying language from a posting when you cannot demonstrate it, leaving template prompts in place, and assuming that a visual format is also a reliable text-based format. Read the instructions carefully instead of applying advice without checking its context.`,
    },
    {
      title: "Final action plan",
      content: `Create a short checklist from this page, assign one pass to each section, and record the official source or application requirement for every material fact. Make a final copy only after the content, layout and downloadable file are consistent. Keep one dated master version and a separate tailored version for each application so later corrections do not overwrite the original evidence.`,
    },
  ];
}

function countWords(text) {
  return (text || "").trim().split(/\s+/).filter(Boolean).length;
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

  const sourceWordCount = (page.sections || []).reduce(
    (count, section) => count + countWords(section.content),
    0
  );

  const expandedGuideContent = sourceWordCount < 500 ? getExpandedGuideContent(page) : [];
  const visibleSections = [...(page.sections || []), ...expandedGuideContent];

  const totalWords = visibleSections.reduce(
    (count, section) => count + countWords(section.content),
    0
  );

  const readTime = Math.max(3, Math.ceil(totalWords / 200));
  const publishedDate = getArticleDate(page.publishedAt);
  const updatedDate = getArticleDate(page.contentUpdatedAt);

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

  const now = new Date().toISOString();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",

    headline: page.h1 || page.title,
    description: page.description,
    inLanguage: "en-IN",

    datePublished: page.publishedAt ? new Date(page.publishedAt).toISOString() : now,

    dateModified: page.updatedAt
      ? new Date(page.updatedAt).toISOString()
      : page.publishedAt
        ? new Date(page.publishedAt).toISOString()
        : now,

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
    <div
      className={`${editorial.variable} ${bodyFont.variable} ${monoFont.variable} min-h-screen bg-[#FFFEF9] font-(--font-body) text-[#24231F] selection:bg-[#E5E1D7] selection:text-[#24231F]`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Editorial article header */}
      <header className="mx-auto max-w-7xl px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-36 lg:px-10">
        <div className="max-w-5xl">
          <div className="mb-8 flex items-center gap-3 font-(--font-mono) text-[10px] uppercase tracking-[0.12em] text-[#77766E]">
            <Link href="/career" className="transition-colors hover:text-[#24231F]">
              Career guides
            </Link>
            <span className="h-px w-6 bg-[#DCD9D0]" />
            <span>NextCV editorial</span>
          </div>

          <h1 className="max-w-5xl font-(--font-editorial) text-[42px] leading-[1.04] tracking-[-0.045em] text-[#24231F] sm:text-6xl lg:text-[76px]">
            {page.h1}
          </h1>

          <p className="mt-7 max-w-3xl text-[17px] leading-[1.8] text-[#6D6B63] sm:text-xl sm:leading-[1.75]">
            {page.description}
          </p>

          <div className="mt-10 flex flex-col gap-4 border-y border-[#DCD9D0] py-5 text-xs text-[#77766E] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <Link href="/about-us" className="font-medium text-[#24231F] hover:underline">
                NextCV Editorial Team
              </Link>

              {publishedDate && (
                <>
                  <span aria-hidden="true" className="hidden text-[#C1BDB3] sm:inline">
                    /
                  </span>
                  <span>
                    Published <time dateTime={publishedDate.value}>{publishedDate.label}</time>
                  </span>
                </>
              )}

              {updatedDate && updatedDate.day !== publishedDate?.day && (
                <>
                  <span aria-hidden="true" className="hidden text-[#C1BDB3] sm:inline">
                    /
                  </span>
                  <span>
                    Updated <time dateTime={updatedDate.value}>{updatedDate.label}</time>
                  </span>
                </>
              )}

              <span className="hidden text-[#C1BDB3] sm:inline">/</span>

              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" />
                {readTime} min read
              </span>

              <span className="hidden text-[#C1BDB3] sm:inline">/</span>

              <span>Resume &amp; career advice</span>
            </div>

            <Link
              href={showTemplates ? "/templates" : "/dashboard/builder"}
              className="inline-flex items-center gap-2 self-start font-medium text-[#24231F] transition-colors hover:text-[#77766E]"
            >
              {showTemplates ? "View templates" : "Build a resume"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Article reading area */}
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-24">
          <article className="min-w-0 max-w-190">
            {/* At a glance */}
            <div className="mb-14 border-y border-[#DCD9D0] py-7">
              <div className="flex items-center gap-3 font-(--font-mono) text-[10px] uppercase tracking-[0.12em] text-[#77766E]">
                <span>At a glance</span>
                <span className="h-px w-8 bg-[#DCD9D0]" />
              </div>

              <p className="mt-4 text-[15px] leading-[1.85] text-[#6D6B63] sm:text-base">
                This guide explores{" "}
                <span className="font-medium text-[#24231F]">{page.h1 || page.title}</span>. Use the
                recommendations below to understand the topic and make informed decisions when
                preparing your resume or job application.
              </p>
            </div>

            {/* Article sections */}
            <div className="divide-y divide-[#EAE8E0]">
              {visibleSections.length > 0 ? (
                visibleSections.map((section, index) => {
                  const stepNum = String(index + 1).padStart(2, "0");
                  const sectionId = `section-${index + 1}`;

                  return (
                    <section
                      key={section.title || index}
                      id={sectionId}
                      className="scroll-mt-28 py-12 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3 font-(--font-mono) text-[10px] uppercase tracking-[0.12em] text-[#99978E]">
                        <span className="text-[#77766E]">{stepNum}</span>
                        <span className="h-px w-7 bg-[#DCD9D0]" />
                        <span>Section</span>
                      </div>

                      <h2 className="mt-5 font-(--font-editorial) text-[29px] leading-[1.16] tracking-[-0.025em] text-[#24231F] sm:text-[36px]">
                        {section.title}
                      </h2>

                      <FormattedSectionContent content={section.content} />
                    </section>
                  );
                })
              ) : (
                <section className="py-8">
                  <p className="text-base leading-8 text-[#55544D] sm:text-lg">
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
                  <p className="font-(--font-mono) text-[10px] uppercase tracking-[0.12em] text-[#77766E]">
                    Common questions
                  </p>

                  <h2 className="mt-4 font-(--font-editorial) text-3xl tracking-[-0.03em] text-[#24231F] sm:text-4xl">
                    Frequently asked questions
                  </h2>
                </div>

                <div className="divide-y divide-[#EAE8E0]">
                  {page.faqs.map((faq, idx) => (
                    <details key={faq.q || idx} className="group py-6 first:pt-2 last:pb-2">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-5 font-(--font-editorial) text-lg leading-snug text-[#24231F] marker:hidden sm:text-xl">
                        <span>{faq.q}</span>

                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-xl font-light text-[#77766E] transition-transform duration-200 group-open:rotate-45">
                          +
                        </span>
                      </summary>

                      <p className="mt-4 max-w-3xl text-[14px] leading-[1.9] text-[#6D6B63] sm:text-base">
                        {faq.a}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Article CTA */}
            <section className="mt-20 border-t border-[#DCD9D0] pt-12">
              <p className="font-(--font-mono) text-[10px] uppercase tracking-[0.12em] text-[#77766E]">
                Take the next step
              </p>

              <div className="mt-5 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-xl">
                  <h2 className="font-(--font-editorial) text-3xl leading-[1.12] tracking-[-0.035em] text-[#24231F] sm:text-4xl">
                    Ready to build your resume?
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-[#6D6B63]">
                    Put these ideas into practice with NextCV&apos;s resume builder. Free to build,
                    with one-time download plans.
                  </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:shrink-0">
                  <Link
                    href={showTemplates ? "/templates" : "/ats-resume-builder"}
                    className="inline-flex items-center justify-center gap-3 bg-[#24231F] px-6 py-3.5 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#45443D]"
                  >
                    {showTemplates ? "Browse templates" : "Build resume"}
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/ats-resume-checker"
                    className="inline-flex items-center justify-center gap-2 border border-[#DCD9D0] px-6 py-3 text-sm font-medium text-[#24231F] transition-colors hover:bg-[#F5F3EC]"
                  >
                    Check your resume
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </section>

            {/* Expanded guide content */}
            {totalWords < 500 && (
              <div className="mt-20 rounded-lg border border-[#DCD9D0] bg-[#F5F3EC] p-6">
                <div className="mb-6">
                  <p className="font-(--font-mono) text-[10px] uppercase tracking-[0.12em] text-[#77766E]">
                    Tailored guidance
                  </p>

                  <h2 className="mt-4 font-(--font-editorial) text-3xl tracking-[-0.03em] text-[#24231F] sm:text-4xl">
                    Practical tips for using this guide
                  </h2>
                </div>

                <div className="space-y-6">
                  {getExpandedGuideContent(page).map((block, idx) => (
                    <div key={idx}>
                      <h3 className="font-(--font-editorial) text-[22px] leading-[1.1] text-[#24231F] sm:text-[24px]">
                        {block.title}
                      </h3>

                      <p className="mt-2 text-[15px] leading-[1.8] text-[#6D6B63] sm:text-base">
                        {block.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Editorial sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-12">
              {/* Table of contents */}
              {page.sections && page.sections.length > 0 && (
                <div>
                  <p className="font-(--font-mono) text-[10px] uppercase tracking-[0.12em] text-[#77766E]">
                    On this page
                  </p>

                  <nav className="mt-5 space-y-4">
                    {visibleSections.map((section, idx) => (
                      <a
                        key={idx}
                        href={`#section-${idx + 1}`}
                        className="group flex items-start gap-3 text-xs leading-5 text-[#77766E] transition-colors hover:text-[#24231F]"
                      >
                        <span className="font-(--font-mono) text-[10px] text-[#A09E95] group-hover:text-[#24231F]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="line-clamp-2">{section.title}</span>
                      </a>
                    ))}

                    {hasFaqs && (
                      <a
                        href="#faqs"
                        className="group flex items-start gap-3 border-t border-[#DCD9D0] pt-4 text-xs leading-5 text-[#77766E] transition-colors hover:text-[#24231F]"
                      >
                        <span className="font-(--font-mono) text-[10px] text-[#A00E95] group-hover:text-[#24231F]">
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
                  <p className="font-(--font-mono) text-[10px] uppercase tracking-[0.12em] text-[#77766E]">
                    Related reading
                  </p>

                  <div className="mt-5 divide-y divide-[#EAE8E0]">
                    {relatedGuides.map(guide => (
                      <Link
                        key={guide.slug}
                        href={`/${guide.slug}`}
                        className="group block py-4 first:pt-0 last:pb-0"
                      >
                        <p className="text-[13px] leading-[1.65] text-[#55544D] transition-colors group-hover:text-[#24231F]">
                          {guide.title}
                        </p>

                        <span className="mt-2 inline-flex items-center gap-1.5 font-(--font-mono) text-[10px] text-[#99978E] transition-colors group-hover:text-[#24231F]">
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
                <p className="font-(--font-mono) text-[10px] uppercase tracking-[0.12em] text-[#77766E]">
                  NextCV pricing
                </p>

                <p className="mt-4 text-[13px] leading-[1.8] text-[#6D6B63]">
                  Build your resume for free. Pay once when you&apos;re ready to download, with no
                  recurring subscription.
                </p>

                <Link
                  href="/pricing"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#24231F] transition-colors hover:text-[#77766E]"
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
