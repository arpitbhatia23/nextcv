import React from "react";
import { notFound } from "next/navigation";
import careerPages from "../../career-pages.json";
import { createSeoMetadata } from "@/shared/utils/seo";
import { CareerHero } from "@/shared/components/career/CareerHero";
import Link from "next/link";
import { CareerTableOfContents } from "@/shared/components/career/CareerTableOfContents";
import { CareerSection } from "@/shared/components/career/CareerSection";
import { CareerCTA } from "@/shared/components/career/CareerCTA";
import { RelatedCareerGuides } from "@/shared/components/career/RelatedCareerGuides";

export async function generateStaticParams() {
  return careerPages.map(c => ({
    slug: c.slug,
  }));
}

export const dynamicParams = false;

/* -------------------------------------------------------------------------- */
/* Metadata                                                                   */
/* -------------------------------------------------------------------------- */

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const career = careerPages.find(c => c.slug === slug);

  if (!career) return {};

  return createSeoMetadata({
    title: career.seo?.title || career.title,
    description:
      career.seo?.description ||
      `${career.title} - Comprehensive career guide, skills, responsibilities, resume strategy, and interview preparation on NextCV.`,
    path: `/career/${career.slug}`,
  });
}

function getCategory(title) {
  if (title.includes("Interview")) return "Interview Prep";
  if (title.includes("Resume")) return "Resume Guide";
  return "Career Guide";
}

/* -------------------------------------------------------------------------- */
/* Page Component                                                             */
/* -------------------------------------------------------------------------- */

export default async function CareerPage({ params }) {
  const { slug } = await params;

  const career = careerPages.find(c => c.slug === slug);

  if (!career) {
    notFound();
  }

  const sections = career.sections || [];
  const wordCount = (career.content || "").split(/\s+/).length;
  const readTime = Math.max(1, Math.round(wordCount / 200));

  // Extract FAQs for Schema if available
  const faqSection = sections.find(
    s =>
      s.id === "frequently-asked-questions" ||
      (s.heading && s.heading.toLowerCase().includes("frequently asked questions"))
  );

  const faqItems = [];
  if (faqSection && faqSection.content) {
    const parts = faqSection.content.split(/(?=###\s+)/);
    parts
      .filter(p => p.startsWith("###"))
      .forEach(p => {
        const lines = p.split("\n");
        const q = lines[0].replace("###", "").trim();
        const a = lines.slice(1).join("\n").trim();

        if (q && a) {
          faqItems.push({
            "@type": "Question",
            name: q,
            acceptedAnswer: {
              "@type": "Answer",
              text: a,
            },
          });
        }
      });
  }

  const jsonLdGraph = [
    {
      "@type": "Article",
      "@id": `https://www.nextcv.in/career/${career.slug}#article`,
      headline: career.seo?.title || career.title,
      description: career.seo?.description || career.hero?.description,
      inLanguage: "en-IN",
      mainEntityOfPage: `https://www.nextcv.in/career/${career.slug}`,
      author: career.hero?.author
        ? {
            "@type": "Organization",
            name: career.hero.author,
            url: "https://www.nextcv.in/about-us",
          }
        : undefined,
      dateModified: career.hero?.updatedAt,
      datePublished: career.hero?.publishedAt || career.hero?.updatedAt,
      publisher: {
        "@type": "Organization",
        name: "NextCV",
        url: "https://www.nextcv.in",
        logo: {
          "@type": "ImageObject",
          url: "https://www.nextcv.in/logos/nextcvlogo.png",
        },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `https://www.nextcv.in/career/${career.slug}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.nextcv.in",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Career Guides",
          item: "https://www.nextcv.in/career",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: career.title,
          item: `https://www.nextcv.in/career/${career.slug}`,
        },
      ],
    },
  ];

  if (faqItems.length > 0) {
    jsonLdGraph.push({
      "@type": "FAQPage",
      "@id": `https://www.nextcv.in/career/${career.slug}#faq`,
      mainEntity: faqItems,
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": jsonLdGraph,
  };

  return (
    <main className="min-h-screen bg-[#FFFEF9] text-[#24231F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ------------------------------------------------------------------ */}
      {/* HERO                                                               */}
      {/* ------------------------------------------------------------------ */}
      <CareerHero
        title={career.title}
        eyebrow={career.hero?.eyebrow || "CAREER GUIDE"}
        description={career.hero?.description}
        readTime={readTime}
        category={getCategory(career.title)}
        author={career.hero?.author}
        updatedAt={career.hero?.updatedAt}
      />

      {/* ------------------------------------------------------------------ */}
      {/* NEXTCV TOOLS                                                        */}
      {/* ------------------------------------------------------------------ */}
      <div className="relative z-10 mx-auto -mt-5 max-w-7xl px-5 sm:px-8 lg:px-10">
        <nav
          aria-label="NextCV career tools"
          className="grid border-y border-[#EAE8E0] bg-[#FFFEF9] sm:grid-cols-2 lg:grid-cols-5"
        >
          <Link
            href="/ai-resume-builder"
            className="group flex min-h-14 items-center justify-between border-b border-[#EAE8E0] bg-[#24231F] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#455781] sm:border-r lg:border-b-0"
          >
            <span>AI Resume Builder</span>
            <span
              aria-hidden="true"
              className="ml-3 transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>

          <Link
            href="/ai-cover-letter-generator"
            className="group flex min-h-14 items-center justify-between border-b border-[#EAE8E0] px-4 py-3 text-sm font-medium text-[#455781] transition-colors hover:bg-[#F0F1F6] sm:border-r lg:border-b-0"
          >
            <span>AI Cover Letter</span>
            <span
              aria-hidden="true"
              className="ml-3 transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>

          <Link
            href="/ats-resume-checker"
            className="group flex min-h-14 items-center justify-between border-b border-[#EAE8E0] px-4 py-3 text-sm font-medium text-[#455781] transition-colors hover:bg-[#F0F1F6] lg:border-b-0 lg:border-r"
          >
            <span>ATS Resume Checker</span>
            <span
              aria-hidden="true"
              className="ml-3 transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>

          <Link
            href="/pricing"
            className="group flex min-h-14 items-center justify-between border-b border-[#EAE8E0] px-4 py-3 text-sm font-medium text-[#455781] transition-colors hover:bg-[#F0F1F6] sm:border-r lg:border-b-0"
          >
            <span>
              Pricing <span className="ml-1 text-[#777970]">₹49</span>
            </span>
            <span
              aria-hidden="true"
              className="ml-3 transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>

          <Link
            href="/templates"
            className="group flex min-h-14 items-center justify-between px-4 py-3 text-sm font-medium text-[#455781] transition-colors hover:bg-[#F0F1F6]"
          >
            <span>Resume Templates</span>
            <span
              aria-hidden="true"
              className="ml-3 transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </nav>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* MAIN CONTENT                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Table of Contents */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="border-t border-[#EAE8E0] pt-5">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#68769D]">
                On this page
              </p>
              <CareerTableOfContents sections={sections} />
            </div>
          </aside>

          {/* Article Sections */}
          <article className="min-w-0 lg:col-span-8">
            <div className="border-t border-[#EAE8E0]">
              {sections.map((section, index) => (
                <CareerSection
                  key={section.id || index}
                  section={section}
                  index={index}
                  salaryData={career.salaryData}
                />
              ))}
            </div>

            {/* Related Career Guides */}
            <div className="mt-14 border-t border-[#EAE8E0] pt-8 sm:mt-20">
              <RelatedCareerGuides currentSlug={career.slug} allPages={careerPages} />
            </div>
          </article>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* CTA FOOTER                                                          */}
      {/* ------------------------------------------------------------------ */}
      <div className="border-t border-[#EAE8E0] bg-[#F5F3EC]">
        <CareerCTA title={career.title} />
      </div>
    </main>
  );
}
