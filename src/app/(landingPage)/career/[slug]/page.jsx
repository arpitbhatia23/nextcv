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
  if (title.includes("Resume") || title.includes("Cover Letter") || title.includes("ATS"))
    return "Resume Guide";
  return "Career Guide";
}

function getThinContentExpansion(career) {
  const sectionText = (career.sections || []).map(section => section.content || "").join(" ");
  const renderedWordCount = sectionText.trim().split(/\s+/).filter(Boolean).length;

  if (renderedWordCount >= 900) return [];

  const slug = career.slug || "";

  if (slug.includes("interview-process") || slug.includes("interview-round-guide")) {
    return [
      {
        id: "practical-preparation-framework",
        heading: "Practical Preparation Framework",
        content: `Build preparation around evidence from the actual vacancy rather than a universal script. Review the role's responsibilities, seniority, tools and work constraints, then prepare a short explanation for each one. Use concrete examples that show what you personally did, why you chose an approach, what changed and what you learned.\n\n### Structure Your Practice\n\n- Create six to eight role-specific scenarios instead of memorizing answers.\n- Prepare one 60-second introduction, two examples of success, two examples of failure or conflict, and one question for the interviewer.\n- Practice the first and final three minutes of every answer aloud. That forces you to state context, evidence and takeaway clearly.\n- For a technical or work-sample round, explain assumptions before solving. State constraints, compare options and identify what you would validate next.\n- For a behavioral round, describe your own contribution. Avoid presenting team activity as personal achievement.\n- Ask for feedback after mock interviews and track the same weakness across sessions.\n\n### Verify the Real Process\n\nEmployer processes vary by role and location. Confirm the platform, format, number of interviews, time limit and whether an exercise is paid or unpaid directly with the recruiter. Do not describe an example process as a company-wide rule unless the employer publishes that information. Keep a written checklist of what was confirmed and be ready to adapt your preparation at short notice.`,
      },
      {
        id: "answer-quality-check",
        heading: "Answer Quality Check",
        content: `A useful answer has enough context for the interviewer to understand the situation, but it remains focused on decisions and outcomes. Before your interview, write each example as a problem statement, an action you owned, evidence of progress and a final lesson.\n\n### Before You Finish Practising\n\n- Can the interviewer identify your exact role in a team effort?\n- Did you explain constraints that mattered?\n- Did you show judgment, not only the final result?\n- Did you name a trade-off or uncertainty honestly?\n- Can you answer two follow-up questions about the method?\n- If there was a metric, can you explain how it was measured?\n- Does the example match the level and responsibilities in the vacancy?\n\nKeep one-page notes during practice, but do not read long scripts in the interview. Record a timed mock response and remove repeated phrases, unsupported claims and background details that do not help the interviewer evaluate you. After feedback, revise the example rather than creating an entirely new story for every question.`,
      },
    ];
  }

  if (
    slug.includes("resume") ||
    slug.includes("cover-letter") ||
    slug.includes("ats-friendly") ||
    slug.includes("fresher-entry") ||
    slug.includes("resume-format") ||
    slug.includes("common-resume-mistakes") ||
    slug.includes("resume-action-verbs") ||
    slug.includes("career-change") ||
    slug.includes("experienced-professional")
  ) {
    return [
      {
        id: "apply-this-guide-with-evidence",
        heading: "Apply This Guide With Evidence",
        content: `Treat every resume decision as an evidence decision. Start with the target vacancy, identify the responsibilities and outcomes that appear repeatedly, and place the strongest matching proof near the top. Keep a separate master resume containing complete work history, projects and accurate dates. Tailor a copy for each role instead of adding an oversized skills list to every application.\n\n### A Better Review Sequence\n\n- Read the job description and mark only the requirements you can substantiate.\n- For each priority requirement, write a project or work example that shows context, your contribution and the result.\n- Replace vague task lists with concise action bullets. Include scope, method or result where it is accurate; omit a number if you cannot verify it.\n- Check that job titles, employers, dates, locations and links match supporting records.\n- Use a plain-text export to inspect the document's reading order, then open the visual PDF and verify that headings, bullets and page breaks remain clear.\n- Ask a recruiter or hiring manager in the same field to review one page. Judge feedback against your target role rather than redesigning for every opinion.\n\n### Final Quality Check\n\nA strong document should be easy to skim and easy to verify. Each major claim should be explainable in an interview. If a statement cannot be supported by real work, training or a project, revise it rather than making the wording more impressive. Keep formatting consistent, follow the employer's requested file type and save every submitted version so you can answer follow-up questions accurately.`,
      },
      {
        id: "worked-evidence-example",
        heading: "Worked Evidence Example",
        content: `A useful application entry answers three questions: what changed, what you did and how the reviewer can verify it. Keep the wording proportional to your real contribution.\n\n### Example Review\n\nWeak: “Helped improve reporting and worked with stakeholders.”\n\nStronger: “Built a weekly reporting template for two regional teams, reduced preparation time and prepared a clear handoff that managers could reuse.” This becomes credible only if the task, method and claimed outcome are real and explainable.\n\nWhen describing a project, include the problem, inputs, tools, constraints, decisions and outcome. If no accurate number is available, state a verifiable scope: the number of records handled, users served, stakeholders involved, process frequency or project duration.\n\nBefore submission, review every bullet and ask: Did I perform this task, could I demonstrate it, and does it match the vacancy? Remove claims that create more interview risk than value. Keep the final document consistent with your LinkedIn, portfolio and application answers; inconsistency is harder to correct than a short resume.`,
      },
    ];
  }

  return [
    {
      id: "practical-next-steps",
      heading: "Practical Next Steps",
      content: `Turn this career guide into a short, evidence-based plan. Begin by comparing at least ten current vacancies for the target role. Separate must-have responsibilities from preferred requirements, then assess which skills you already demonstrate and which need a new project or supervised work experience.\n\n### Build a Credible 30-Day Plan\n\n- **Week 1:** collect vacancy examples and record repeated tools, outcomes and eligibility requirements.\n- **Week 2:** complete one small project that matches a real responsibility. Document the problem, your approach, constraints and result.\n- **Week 3:** rewrite the resume and portfolio around evidence rather than task lists. Make your individual contribution clear.\n- **Week 4:** run two role-specific mock interviews, ask for structured feedback and revise weak answers.\n\n### Evaluate Opportunities Carefully\n\nCompare the complete role, not only the title or advertised salary. Confirm location, work arrangement, schedule, probation, reporting line, required credentials and variable compensation. Qualifications and hiring stages vary by employer, seniority and jurisdiction. For regulated work, verify requirements with the relevant employer or professional body.\n\nKeep a simple application log containing the vacancy, date, evidence used, interview feedback and next action. This makes progress measurable and prevents repeated applications with the same weak examples.`,
    },
  ];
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

  const sections = getThinContentExpansion(career).length
    ? [...(career.sections || []), ...getThinContentExpansion(career)]
    : career.sections || [];
  const wordCount = sections
    .map(section => section.content || "")
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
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
