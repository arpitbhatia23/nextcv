import Link from "next/link";
import { createSeoMetadata } from "@/shared/utils/seo";
import {
  Check,
  FileSearch,
  FileText,
  Sparkles,
  BriefcaseBusiness,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  LayoutTemplate,
} from "lucide-react";

import BuildButton from "@/shared/components/landing/BuildButton";
import TemplatesSection from "@/shared/components/landing/TemplatesSection";

export const metadata = createSeoMetadata({
  title: "ATS Resume Templates (2026): Freshers & Pros India | NextCV",
  description:
    "Browse ATS-friendly resume templates for Indian freshers & pros (2026). Preview clean, recruiter-ready layouts & export PDFs from ₹49 one-time via UPI.",
  path: "/templates",
  keywords: [
    "resume templates",
    "ATS-friendly resume templates",
    "resume templates for freshers India",
    "resume format India",
    "simple resume template",
    "fresher resume format PDF",
    "one page resume template India",
    "IT resume templates India",
    "professional resume templates",
    "Indian resume format",
  ],
});

const faqs = [
  {
    question: "Which resume format is best for freshers in India?",
    answer:
      "A clean, single-column reverse-chronological layout is the strongest format for Indian freshers. Place your education (with CGPA/percentage), core technical skills, internships, and 2–3 deployed academic or personal projects near the top so campus and off-campus recruiters can scan your fit in under 6 seconds.",
  },
  {
    question: "Are NextCV resume templates ATS-friendly?",
    answer:
      "NextCV templates use clean text layers, standard section headings, and a logical reading order to support resume readability. ATS behavior varies between employers and systems, so review the final document with the free NextCV ATS checker.",
  },
  {
    question: "Can I use these resume templates for IT & MNC campus placements?",
    answer:
      "Yes. Our Basic, Standard, and Premium tiers include layouts tailored for TCS, Infosys, Wipro, Cognizant, Accenture, and product MNC hiring drives, with dedicated space for technical stacks, coding profiles, academic cutoffs, and quantified project outcomes.",
  },
  {
    question: "Can experienced professionals use these resume templates?",
    answer:
      "Yes. Mid-level and senior professionals can select Classic, Modern, or Executive layouts that prioritize recent work history, leadership scope, and measurable STAR/X-Y-Z achievements while keeping formatting crisp and recruiter-ready.",
  },
  {
    question: "Can I preview a resume template before using it?",
    answer:
      "Yes. Click Preview on any template card to inspect its full layout, typography, and section hierarchy before choosing Use Template to start editing with your own details.",
  },
  {
    question: "Can I build and edit my resume for free?",
    answer:
      "Yes. Building, editing, AI bullet refinement, ATS score checking, and live web resume sharing (/r/yourname) are free on NextCV. When you are ready to export a print-ready vector PDF, one-time plans start at just ₹49 via UPI (Basic ₹49, Standard ₹99, Premium ₹199, Elite ₹399) with zero monthly subscriptions.",
  },
  {
    question: "Should I include a photo on my Indian resume?",
    answer:
      "For standard IT, software engineering, consulting, and corporate roles in India, skip the photo. Most enterprise ATS systems ignore images, and recruiters prefer clean text density. Only add a photo if an employer or specific industry (such as aviation or hospitality) explicitly requests one.",
  },
  {
    question: "How can I check if my resume passes ATS before applying?",
    answer:
      "After building your resume, run it through the free NextCV AI ATS Resume Checker against your target job description to spot missing keywords, weak bullet points, or section formatting gaps before you submit your application.",
  },
];

const showcasedTemplates = [
  {
    name: "Minimal ATS Resume Template",
    description:
      "Single-column minimalist layout for software engineers, freshers, and MNC applications.",
    url: "https://www.nextcv.in/templates",
  },
  {
    name: "Classic ATS Resume Template",
    description:
      "Traditional reverse-chronological format for business, finance, and consulting roles.",
    url: "https://www.nextcv.in/templates",
  },
  {
    name: "Modern Resume Template",
    description: "Balanced clean hierarchy for early-career professionals and product roles.",
    url: "https://www.nextcv.in/templates",
  },
  {
    name: "Tech Resume Template",
    description:
      "Developer-focused layout highlighting programming stacks, GitHub links, and deployed projects.",
    url: "https://www.nextcv.in/templates",
  },
  {
    name: "Creative Resume Template",
    description: "Structured modern layout for marketing, content, and design applicants.",
    url: "https://www.nextcv.in/templates",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.nextcv.in/templates#collection",
      name: "ATS Resume Templates for Freshers & Professionals in India",
      description:
        "Browse ATS-friendly resume templates for Indian freshers and experienced professionals. Preview clean layouts and export vector PDFs starting at ₹49 one-time via UPI.",
      url: "https://www.nextcv.in/templates",
      inLanguage: "en-IN",
      isPartOf: {
        "@type": "WebSite",
        name: "NextCV",
        url: "https://www.nextcv.in",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.nextcv.in/templates#list",
      name: "Featured NextCV Resume Templates",
      numberOfItems: showcasedTemplates.length,
      itemListElement: showcasedTemplates.map((tpl, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: tpl.name,
        description: tpl.description,
        url: tpl.url,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.nextcv.in/templates#breadcrumb",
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
          name: "Resume Templates",
          item: "https://www.nextcv.in/templates",
        },
      ],
    },
  ],
};

const formatTips = [
  {
    icon: GraduationCap,
    title: "Resume templates for freshers",
    description:
      "Put your degree, CGPA, technical skills, internships, and deployed capstone projects front and center for campus and off-campus drives.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Professional resume formats",
    description:
      "Lead with recent work history, leadership scope, and quantified STAR achievements tailored to mid-level and senior hiring managers.",
  },
  {
    icon: ShieldCheck,
    title: "ATS-friendly vector PDFs",
    description:
      "Built with clean text layers, standard headings, and zero graphic rating bars so Darwinbox, Workday, Taleo, and Naukri Resdex parse every line.",
  },
];

const templateTiers = [
  {
    tier: "Basic",
    price: "₹49",
    audience: "Students & Freshers",
    details:
      "Clean single-column ATS & modern layouts ideal for campus placements and mass IT hiring.",
  },
  {
    tier: "Standard",
    price: "₹99",
    audience: "IT & Service MNCs",
    details:
      "Company-tuned ATS templates optimized for TCS Digital, Infosys, and compact 1-page tech CVs.",
  },
  {
    tier: "Premium",
    price: "₹199",
    audience: "Corporate & Specialized Roles",
    details:
      "Expanded role-specific layouts for consulting, healthcare, operations, and mid-career switches.",
  },
  {
    tier: "Elite",
    price: "₹399",
    audience: "Senior & Executive Tracks",
    details:
      "High-density executive and leadership formats for senior engineers, managers, and directors.",
  },
];

const resumeSections = [
  "Contact details with clickable LinkedIn, GitHub & portfolio links",
  "Concise 2–3 line summary tailored to your target job title",
  "Categorized technical and domain skills (zero fake rating bars)",
  "Education with institution, graduation year, and CGPA/percentage",
  "Deployed projects, internships, and quantified work achievements",
  "Verified certifications and competitive coding/hackathon ranks",
];

const popularFormatGuides = [
  { label: "ATS-Friendly Resume Format India", href: "/ats-friendly-resume-format-india" },
  { label: "Fresher Resume Format India", href: "/fresher-resume-format-india" },
  { label: "TCS Resume Format for Freshers", href: "/tcs-resume-format-for-freshers" },
  { label: "Infosys Resume Format for Freshers", href: "/infosys-resume-format-for-freshers" },
  { label: "MNC Resume Format for Freshers", href: "/mnc-resume-format-for-freshers" },
  { label: "Non-IT Resume for Freshers", href: "/non-it-resume-for-freshers" },
];

export default async function TemplatesPage({ searchParams }) {
  const params = await searchParams;
  const requestedPlan = typeof params?.plan === "string" ? params.plan.toLowerCase() : "all";
  const initialPlan = ["basic", "standard", "premium", "elite"].includes(requestedPlan)
    ? requestedPlan
    : "all";

  return (
    <main className="min-h-screen bg-[#FFFEF9] text-[#24231F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <header className="border-b border-[#EAE8E0] bg-[#FFFEF9] pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-2 sm:px-8 lg:px-10 sm:pb-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#68769D]">
              <FileText aria-hidden="true" className="h-4 w-4" />
              Resume templates for the Indian job market
            </p>

            <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#24231F] sm:text-5xl lg:text-6xl">
              ATS Resume Templates for Freshers and Professionals in India
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-[#62645D]">
              Explore clean, recruiter-ready resume templates built for Indian campus placements, IT
              services, startups, and product MNCs. Preview layouts, refine bullets with AI, and
              export vector PDFs starting at ₹49 one-time via UPI.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <BuildButton className="h-12 bg-black px-6 text-sm font-semibold text-white transition-colors hover:bg-[#333333]">
                Build My Resume
              </BuildButton>

              <Link
                href="/ats-resume-checker"
                className="inline-flex h-12 items-center justify-center gap-2 border border-[#EAE8E0] px-5 text-sm font-medium text-[#24231F] transition-colors hover:bg-[#F5F3EC]"
              >
                Check My Resume
                <FileSearch aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-5 text-xs leading-5 text-[#777970]">
              Free to build, edit &amp; ATS-scan · ₹49–₹399 one-time PDF export via UPI · Zero
              monthly subscriptions
            </p>
          </div>

          <div className="mt-10 grid max-w-3xl gap-x-8 sm:grid-cols-2">
            {["Clean single-column & modern layouts", "Free web link & portfolio included"].map(
              item => (
                <div key={item} className="flex items-start gap-3 border-t border-[#EAE8E0] py-4">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#68769D]" />
                  <span className="text-sm text-[#62645D]">{item}</span>
                </div>
              )
            )}
          </div>
        </div>
      </header>

      {/* Existing template gallery */}
      <section aria-label="Browse resume templates">
        <TemplatesSection
          showViewAll={false}
          initialPlan={initialPlan}
          title="Browse Resume Templates"
          description="Filter by career stage or layout style, preview any template in full resolution, and start customizing for free."
        />
      </section>

      {/* Resume template selection guidance */}
      <section className="border-b border-[#EAE8E0] bg-[#FFFEF9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#68769D]">
              Find your starting point
            </p>

            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#24231F] sm:text-4xl">
              Choose a Resume Format That Fits Your Career
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#62645D]">
              The right resume template highlights your strongest qualifications in the first half
              of page one. Freshers applying to campus drives should foreground education, technical
              skills, and deployed projects, while experienced professionals should prioritize
              recent roles and quantified impact.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {formatTips.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className={`border-t border-[#EAE8E0] py-7 sm:px-5 lg:px-7 ${
                  index === 0 ? "sm:pl-0" : "sm:border-l sm:border-[#EAE8E0]"
                } ${index === 2 ? "lg:pr-0" : ""}`}
              >
                <Icon aria-hidden="true" className="h-5 w-5 text-[#68769D]" />
                <h3 className="mt-5 font-serif text-xl font-medium text-[#24231F]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#62645D]">{description}</p>
              </article>
            ))}
          </div>

          {/* Transparent One-Time Tiers */}
          <div className="mt-12 border-t border-[#EAE8E0] pt-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#24231F]">
                  Transparent One-Time Download Tiers (No Auto-Debit)
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#62645D]">
                  Build, edit, and share your web resume for free. Pay once via UPI, RuPay, or card
                  only when you export a PDF.
                </p>
              </div>

              <Link
                href="/pricing"
                className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#24231F] underline decoration-[#C8C6BC] underline-offset-4 transition-colors hover:text-[#68769D]"
              >
                Compare all plans
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 border-y border-[#EAE8E0] md:grid-cols-2 lg:grid-cols-4">
              {templateTiers.map((item, index) => (
                <article
                  key={item.tier}
                  className={`min-w-0 border-t border-[#EAE8E0] py-7 sm:px-5 md:border-t-0 lg:px-6 ${
                    index === 0 ? "md:pl-0" : "md:border-l md:border-[#EAE8E0]"
                  } ${index >= 2 ? "md:border-t md:border-[#EAE8E0] lg:border-t-0" : ""} ${
                    index === 3 ? "lg:pr-0" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-xs text-[#777970]">0{index + 1}</p>
                    <span className="font-serif text-4xl font-medium leading-none text-[#24231F]">
                      {item.price}
                    </span>
                  </div>

                  <h4 className="mt-7 font-serif text-2xl font-medium text-[#24231F]">
                    {item.tier}
                  </h4>

                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.08em] text-[#68769D]">
                    {item.audience}
                  </p>

                  <p className="mt-4 text-sm leading-6 text-[#62645D]">{item.details}</p>

                  <Link
                    href="/pricing"
                    className="group mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#24231F] underline decoration-[#C8C6BC] underline-offset-4 transition-colors hover:text-[#68769D]"
                  >
                    View {item.tier}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fresher resume formats */}
      <section className="border-b border-[#EAE8E0] bg-[#FFFEF9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#68769D]">
                For students and graduates
              </p>

              <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#24231F] sm:text-4xl">
                Resume Templates for Freshers in India
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#62645D]">
                You do not need years of corporate work history to land interviews at top IT firms
                or startups. Choose a fresher-friendly layout that spotlights your degree, CGPA,
                technical stack, internships, and 2–3 deployed projects with real links.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#62645D]">
                For campus placements at TCS, Infosys, Cognizant, Wipro, and Accenture, keep your
                resume to one clean page and align your bullet points with the exact keywords in the
                job description.
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <BuildButton className="h-12 bg-black px-6 text-sm font-semibold text-white transition-colors hover:bg-[#333333]">
                  Build a Fresher Resume
                </BuildButton>

                <Link
                  href="/fresher-resume-format-india"
                  className="group inline-flex items-center gap-2 self-center text-sm font-medium text-[#24231F] underline decoration-[#C8C6BC] underline-offset-4 transition-colors hover:text-[#68769D]"
                >
                  Read the Fresher Resume Guide
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>

            <div className="border-t border-[#EAE8E0] pt-7 lg:pl-10">
              <h3 className="font-serif text-2xl font-medium text-[#24231F]">
                What to include in a fresher resume
              </h3>

              <ul className="mt-6 divide-y divide-[#EAE8E0]">
                {resumeSections.map(section => (
                  <li key={section} className="flex items-start gap-3 py-4">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#68769D]" />
                    <span className="text-sm leading-6 text-[#62645D]">{section}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-[#EAE8E0] pt-5 text-sm leading-6 text-[#62645D]">
                Keep your layout focused—skip filler declarations, marital status, full home
                addresses, and generic hobbies unless directly relevant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ATS guidance */}
      <section className="border-b border-[#EAE8E0] bg-[#F5F3EC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#68769D]">
                Built for machine &amp; human screening
              </p>

              <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#24231F] sm:text-4xl">
                How Readable Resume Formats Support ATS Review
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#62645D]">
                Graphic design tools like Canva often export resumes as flattened shapes, floating
                text boxes, and multi-column tables. Enterprise ATS engines used in India—such as
                Workday, Darwinbox, Taleo, and Naukri Resdex—frequently scramble or drop text from
                those files.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#62645D]">
                NextCV templates use structured semantic headings, standard readable fonts, and
                clean vector PDF generation so both automated parsers and human recruiters read your
                qualifications in exact order. Verify your score anytime with our free AI ATS Resume
                Checker.
              </p>

              <Link
                href="/ats-resume-checker"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#24231F] underline decoration-[#C8C6BC] underline-offset-4 transition-colors hover:text-[#68769D]"
              >
                Scan your resume free with the ATS Checker
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="border-t border-[#EAE8E0] pt-7 md:ml-6">
              <ShieldCheck aria-hidden="true" className="h-7 w-7 text-[#68769D]" />

              <h3 className="mt-5 font-serif text-2xl font-medium text-[#24231F]">
                Before submitting your resume
              </h3>

              <ul className="mt-5 divide-y divide-[#EAE8E0]">
                <li className="py-3 text-sm leading-6 text-[#62645D]">
                  Use standard headings (Experience, Projects, Skills, Education).
                </li>
                <li className="py-3 text-sm leading-6 text-[#62645D]">
                  Verify clickable LinkedIn, GitHub, and NextCV portfolio links.
                </li>
                <li className="py-3 text-sm leading-6 text-[#62645D]">
                  Match role-specific keywords from the job description honestly.
                </li>
                <li className="py-3 text-sm leading-6 text-[#62645D]">
                  Replace visual skill bars or percentages with categorized skills.
                </li>
                <li className="py-3 text-sm leading-6 text-[#62645D]">
                  Run a free ATS check before exporting your final PDF.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Resume format guide & internal links */}
      <section className="border-b border-[#EAE8E0] bg-[#FFFEF9] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#68769D]">
            Resume format guidance
          </p>

          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#24231F] sm:text-4xl">
            How to Choose a Resume Format in India
          </h2>

          <div className="mt-6 space-y-5 text-sm leading-7 text-[#62645D]">
            <p>
              Start with your target role rather than visual decoration alone. Recruiter
              eye-tracking studies show hiring managers spend roughly 6 seconds on an initial
              scan—your template should make titles, dates, skills, and outcomes effortless to spot.
            </p>

            <p>
              <strong className="font-medium text-[#24231F]">
                For freshers &amp; campus placements:
              </strong>{" "}
              choose a single-column Minimal or Classic template that places education, core skills,
              internships, and 2–3 quantified projects on page one.
            </p>

            <p>
              <strong className="font-medium text-[#24231F]">For experienced professionals:</strong>{" "}
              use a Classic or Modern layout that leads with a sharp summary, recent roles, and
              measurable business metrics (revenue, latency, cost savings, or conversion lift).
            </p>

            <p>
              <strong className="font-medium text-[#24231F]">
                For tech, product &amp; design roles:
              </strong>{" "}
              pair your clean ATS PDF with a live{" "}
              <Link
                href="/shareable-resume"
                className="font-medium text-[#68769D] underline underline-offset-4"
              >
                shareable resume link
              </Link>{" "}
              and a 1-click{" "}
              <Link
                href="/resume-to-portfolio"
                className="font-medium text-[#68769D] underline underline-offset-4"
              >
                personal portfolio website
              </Link>{" "}
              so hiring managers can inspect live demos directly.
            </p>
          </div>

          <div className="mt-8 border-t border-[#EAE8E0] pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#777970]">
              Company &amp; Role Format Guides
            </p>

            <div className="mt-4 grid gap-x-8 sm:grid-cols-2 md:grid-cols-3">
              {popularFormatGuides.map(guide => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group flex items-center justify-between gap-3 border-t border-[#EAE8E0] py-4 text-sm text-[#24231F] transition-colors hover:text-[#68769D]"
                >
                  <span>{guide.label}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-[#68769D] transition-transform group-hover:translate-x-1"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Build with NextCV */}
      <section className="border-b border-[#EAE8E0] bg-[#F5F3EC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#68769D]">
              Create your resume
            </p>

            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#24231F] sm:text-4xl">
              Build Your Resume, Link &amp; Portfolio with NextCV
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#62645D]">
              Pick a template, enter your background once, refine bullet points with AI writing
              assistance, verify ATS compatibility for free, and publish both a downloadable PDF and
              a shareable career portfolio.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: LayoutTemplate,
                title: "1. Choose a template",
                description: "Preview structured layouts for freshers, IT roles, and MNC drives.",
              },
              {
                icon: Sparkles,
                title: "2. Refine with AI & ATS check",
                description: "Rewrite weak bullets into STAR format and check your ATS score free.",
              },
              {
                icon: FileText,
                title: "3. Export PDF & share live",
                description:
                  "Download your PDF from ₹49 via UPI and get a free /r/slug & /p/slug link.",
              },
            ].map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className={`border-t border-[#EAE8E0] py-7 sm:px-5 lg:px-7 ${
                  index === 0 ? "sm:pl-0" : "sm:border-l sm:border-[#EAE8E0]"
                } ${index === 2 ? "lg:pr-0" : ""}`}
              >
                <Icon aria-hidden="true" className="h-5 w-5 text-[#68769D]" />
                <h3 className="mt-5 font-serif text-xl font-medium text-[#24231F]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#62645D]">{description}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 border-t border-[#EAE8E0] pt-8 sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl font-medium text-[#24231F] sm:text-3xl">
                Ready to build your ATS resume?
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#62645D]">
                Create and edit for free. One-time PDF exports start at ₹49 via UPI—no recurring
                subscriptions.
              </p>
            </div>

            <div className="mt-6 shrink-0 sm:mt-0">
              <BuildButton className="h-12 bg-black px-6 text-sm font-semibold text-white transition-colors hover:bg-[#333333]">
                Build My Resume
              </BuildButton>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#FFFEF9] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="border-b border-[#EAE8E0] pb-6">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#68769D]">
              Frequently asked questions
            </p>

            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#24231F] sm:text-4xl">
              Resume Templates: Common Questions
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#62645D]">
              Answers on ATS compatibility, fresher resume layouts, UPI pricing, and how to stand
              out in Indian hiring drives.
            </p>
          </div>

          <div className="divide-y divide-[#EAE8E0]">
            {faqs.map(faq => (
              <details key={faq.question} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-medium text-[#24231F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#68769D] [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>

                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xl font-normal text-[#68769D] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <p className="max-w-3xl pb-6 pr-8 text-sm leading-7 text-[#62645D]">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#EAE8E0] pt-6 text-sm">
            <Link
              className="font-medium text-[#24231F] underline decoration-[#C8C6BC] underline-offset-4 transition-colors hover:text-[#68769D]"
              href="/pricing"
            >
              View resume builder pricing
            </Link>

            <Link
              className="font-medium text-[#24231F] underline decoration-[#C8C6BC] underline-offset-4 transition-colors hover:text-[#68769D]"
              href="/examples"
            >
              Explore resume examples
            </Link>

            <Link
              className="font-medium text-[#24231F] underline decoration-[#C8C6BC] underline-offset-4 transition-colors hover:text-[#68769D]"
              href="/ats-resume-checker"
            >
              Try the ATS Resume Checker
            </Link>

            <Link
              className="font-medium text-[#24231F] underline decoration-[#C8C6BC] underline-offset-4 transition-colors hover:text-[#68769D]"
              href="/resume-builder-comparison"
            >
              Compare NextCV vs Zety &amp; Canva
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
