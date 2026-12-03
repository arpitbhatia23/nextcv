"use client";

import { useEffect, useRef, useState } from "react";
import { Search, ArrowRight, Eye, FileText, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import BuildButton from "@/shared/components/landing/BuildButton";

export const EXAMPLES_DATA = [
  {
    id: "fullstack-dev",
    role: "Full Stack Developer",
    category: "Tech & IT",
    expLevel: "1 - 3 Years Exp",
    atsScore: 98,
    templateName: "Google Tech Template",
    templateImg: "/googletech.webp",
    summary:
      "Results-oriented Full Stack Developer specializing in React, Next.js, Node.js, and MongoDB. Proven track record of architecting scalable web applications.",
    skills: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS", "TypeScript"],
    bullets: [
      "Built responsive web applications serving 50,000+ monthly active users with Next.js & Tailwind CSS.",
      "Optimized MongoDB aggregations and index pipelines, reducing database response times by 40%.",
      "Integrated Razorpay payment gateways and OAuth authentication with 99.9% uptime.",
    ],
  },
  {
    id: "bcom-accounts-fresher",
    role: "BCom Accounts Fresher",
    category: "Finance & Accounting",
    expLevel: "Fresher / 0 Exp",
    atsScore: 94,
    templateName: "Classic Accounting Template",
    templateImg: "/classic.webp",
    summary:
      "Detail-oriented B.Com graduate with strong basics in accounting, GST filing, ledger management, and reconciliations. Ready to support finance operations with accuracy and accountability.",
    skills: [
      "Accounting",
      "Tally",
      "GST",
      "Bookkeeping",
      "MS Excel",
      "Invoice Processing",
      "Ledger Reconciliation",
    ],
    bullets: [
      "Maintained daily accounting records and reconciled ledger entries to support accurate monthly close reports.",
      "Prepared GST and invoice documentation, ensuring timely filing and error-free financial records.",
      "Used Excel formulas and dashboards to track expenses, vendor payments, and outstanding balances.",
    ],
  },
  {
    id: "accountant",
    role: "Accountant",
    category: "Finance & Accounting",
    expLevel: "0 - 2 Years Exp",
    atsScore: 96,
    templateName: "Finance Professional Template",
    templateImg: "/executivegray.webp",
    summary:
      "Finance professional with hands-on experience in accounts reconciliation, expense management, journal entries, and compliance tracking for business operations.",
    skills: [
      "Accounting",
      "Bookkeeping",
      "Excel",
      "Journal Entries",
      "Tally",
      "GST Compliance",
      "Cash Flow",
    ],
    bullets: [
      "Recorded and reviewed financial transactions to ensure accurate trial balance, profit loss statements, and balance sheet reporting.",
      "Supported month-end close by reconciling vendor statements, bank entries, and expense reimbursements.",
      "Maintained compliance checks for tax filings, GST return preparation, and document retention workflows.",
    ],
  },
  {
    id: "btech-fresher",
    role: "B.Tech CS / IT Fresher",
    category: "Freshers & Graduates",
    expLevel: "Fresher / 0 Exp",
    atsScore: 99,
    templateName: "TCS Digital Template",
    templateImg: "/tcs.webp",
    summary:
      "Motivated CS Graduate with strong fundamentals in Data Structures, Algorithms, Java, and Web Development. Eager to contribute to high-growth software teams.",
    skills: ["Java", "Data Structures", "Python", "HTML/CSS", "JavaScript", "Git", "SQL"],
    bullets: [
      "Developed an AI-based Resume Analyzer for final year project using Python and NLP techniques.",
      "Completed 6-month Software Engineering internship at tech startup, resolving 35+ Jira bug tickets.",
      "Ranked Top 5% in College Hackathon out of 120 participating engineering teams.",
    ],
  },
  {
    id: "data-analyst",
    role: "Data Analyst",
    category: "Tech & IT",
    expLevel: "0 - 2 Years Exp",
    atsScore: 96,
    templateName: "Clean Minimalist",
    templateImg: "/milimalist.webp",
    summary:
      "Detail-oriented Data Analyst proficient in SQL, Python, Tableau, and Excel reporting. Expert at converting complex datasets into strategic insights.",
    skills: ["SQL", "Python", "Tableau", "PowerBI", "Excel", "Data Wrangling", "Statistics"],
    bullets: [
      "Created automated Tableau dashboards tracking company sales performance, saving 10 hours of manual work weekly.",
      "Performed SQL queries on 1M+ row transactional database to identify key customer retention trends.",
      "Collaborated with marketing team to optimize ad spend allocation based on conversion funnels.",
    ],
  },
  {
    id: "infosys-fresher",
    role: "Systems Engineer Fresher",
    category: "Freshers & Graduates",
    expLevel: "Fresher / Campus placement",
    atsScore: 98,
    templateName: "Infosys System Template",
    templateImg: "/infosys.webp",
    summary:
      "Engineered fresher candidate with certified skills in C++, Python, MySQL, and Software Development Life Cycle (SDLC).",
    skills: ["C++", "Python", "SQL", "OOPs", "DBMS", "Operating Systems", "Networking"],
    bullets: [
      "Built Smart Attendance System using OpenCV and Python with 98% accuracy.",
      "Qualified Infosys InfyTQ certification program with high distinction score.",
      "Organized National Tech Symposium managing 500+ student delegates.",
    ],
  },
  {
    id: "business-analyst",
    role: "Business Analyst / MBA",
    category: "Business & Operations",
    expLevel: "Fresher / Experienced",
    atsScore: 97,
    templateName: "Executive Gray Template",
    templateImg: "/executivegray.webp",
    summary:
      "Strategic MBA graduate specializing in requirements gathering, process mapping, Agile methodology, and stakeholder communication.",
    skills: ["Agile/Scrum", "Jira", "Process Mapping", "SQL", "Requirements Gathering", "Excel"],
    bullets: [
      "Authored 15+ Business Requirement Documents (BRD) and System Requirement Specifications (SRS).",
      "Facilitated daily Scrum standups, sprint planning, and retrospective meetings for dev team of 8.",
      "Identified process bottlenecks in client supply chain, reducing order processing latency by 20%.",
    ],
  },
  {
    id: "business-operations",
    role: "Business Operations",
    category: "Business & Operations",
    expLevel: "Fresher / 1 - 2 Years Exp",
    atsScore: 95,
    templateName: "Operations Executive Template",
    templateImg: "/professionalclean.webp",
    summary:
      "Operations-focused candidate skilled in process coordination, team scheduling, vendor communication, reporting, and daily business support across cross-functional teams.",
    skills: [
      "Operations",
      "Coordination",
      "Vendor Management",
      "Reporting",
      "MS Excel",
      "Communication",
      "Process Improvement",
    ],
    bullets: [
      "Coordinated daily operations across departments to ensure timely task completion and smooth workflow management.",
      "Prepared operation dashboards and performance reports that reduced delays in issue tracking and follow-up workflows.",
      "Managed external vendor updates, task scheduling, and documentation to maintain on-time business support.",
    ],
  },
  {
    id: "finance-fresher",
    role: "Finance Fresher",
    category: "Finance & Accounting",
    expLevel: "Fresher / 0 Exp",
    atsScore: 93,
    templateName: "Bright Finance Template",
    templateImg: "/minimalist.webp",
    summary:
      "Aspiring finance professional with knowledge of financial statements, invoice processing, Excel analysis, and core accounting functions. Motivated to support business finance operations.",
    skills: ["Finance", "Excel", "Accounts", "Invoices", "Reporting", "Cash Flow", "MS Office"],
    bullets: [
      "Analyzed expense data and prepared organized financial summaries to support budgeting and reporting tasks.",
      "Maintained accurate records of invoices and payment schedules while ensuring compliance with internal documentation standards.",
      "Used Excel to reconcile data, identify discrepancies, and improve the speed of monthly financial reporting.",
    ],
  },
  {
    id: "marketing-fresher",
    role: "Marketing Fresher",
    category: "Marketing & Sales",
    expLevel: "Fresher / 0 Exp",
    atsScore: 94,
    templateName: "Creative Campaign Template",
    templateImg: "/creativeteal.webp",
    summary:
      "Recent graduate with a passion for brand communication, social media promotions, customer engagement, and marketing campaign planning across digital channels.",
    skills: [
      "Marketing",
      "Social Media",
      "Campaign Planning",
      "Content Writing",
      "SEO",
      "Market Research",
      "Canva",
    ],
    bullets: [
      "Supported social media content planning and campaign execution to improve reach, engagement, and follower growth.",
      "Conducted audience research and competitor analysis to identify campaign themes aligned with target customer behavior.",
      "Created branded creatives and promotional content using Canva and marketing insights to support digital outreach.",
    ],
  },
  {
    id: "hr-fresher",
    role: "HR Fresher",
    category: "HR & People",
    expLevel: "Fresher / 0 Exp",
    atsScore: 92,
    templateName: "People Operations Template",
    templateImg: "/modern.webp",
    summary:
      "HR graduate focused on employee engagement, onboarding support, document coordination, and recruitment operations. Strong interest in people processes and organizational culture.",
    skills: [
      "HR",
      "Recruitment",
      "Onboarding",
      "Employee Engagement",
      "Documentation",
      "Communication",
      "MS Excel",
    ],
    bullets: [
      "Assisted recruitment coordination by scheduling interviews, maintaining candidate records, and tracking hiring updates.",
      "Supported onboarding activities including documentation, employee welcome communication, and new joiner coordination.",
      "Helped maintain organized HR files and employee records to improve process efficiency and service quality.",
    ],
  },
  {
    id: "digital-marketing",
    role: "Digital Marketing Specialist",
    category: "Marketing & Sales",
    expLevel: "1 - 4 Years Exp",
    atsScore: 95,
    templateName: "Creative Teal Template",
    templateImg: "/creativeteal.webp",
    summary:
      "Performance marketer experienced in Google Ads, Meta Ads Manager, SEO strategy, and conversion rate optimization (CRO).",
    skills: ["Google Ads", "SEO", "Meta Ads", "Google Analytics 4", "Copywriting", "HubSpot"],
    bullets: [
      "Scaled paid acquisition ad campaigns from ₹1k to ₹500K monthly budget maintaining 3.2x ROAS.",
      "Increased organic website traffic by 140% in 6 months through targeted long-tail SEO content strategy.",
      "A/B tested email subject lines and landing page CTAs, increasing email conversion rates by 22%.",
    ],
  },
  {
    id: "uiux-designer",
    role: "UI/UX Product Designer",
    category: "Design & Creative",
    expLevel: "0 - 3 Years Exp",
    atsScore: 97,
    templateName: "Apple Creative Template",
    templateImg: "/applecreative.webp",
    summary:
      "Product Designer passionate about intuitive user flows, accessible UI design systems, interactive wireframes, and usability testing.",
    skills: [
      "Figma",
      "User Research",
      "Wireframing",
      "Design Systems",
      "Prototyping",
      "Usability Testing",
    ],
    bullets: [
      "Designed end-to-end mobile app interface for fintech startup, achieving 4.8★ App Store rating.",
      "Established centralized Figma design token system, cutting frontend handoff time by 40%.",
      "Conducted user interviews with 30+ customers to refine checkout funnel experience.",
    ],
  },
  {
    id: "wipro-fresher",
    role: "Project Engineer / Wipro",
    category: "Freshers & Graduates",
    expLevel: "Fresher / Off-Campus",
    atsScore: 97,
    templateName: "Wipro Modern Template",
    templateImg: "/wipro.webp",
    summary:
      "Enthusiastic Engineering graduate with strong analytical thinking, Java programming skills, and cloud computing fundamentals.",
    skills: ["Java", "Spring Boot", "SQL", "Git", "Linux", "REST API"],
    bullets: [
      "Created E-Commerce Backend System using Java Spring Boot and MySQL.",
      "Solved 250+ LeetCode coding problems focused on Arrays, Strings, and Dynamic Programming.",
      "Co-authored research paper on Cloud Security published in IEEE student conference.",
    ],
  },
];

const CATEGORIES = [
  "All",
  "Tech & IT",
  "Freshers & Graduates",
  "Business & Operations",
  "Finance & Accounting",
  "Marketing & Sales",
  "HR & People",
  "Design & Creative",
];

export const EMPTY_SEARCH_SUGGESTIONS = [
  "BCom Accounts Fresher",
  "Accountant",
  "Business Operations",
  "Finance Fresher",
  "Marketing Fresher",
  "HR Fresher",
];

export default function ExamplesGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewExample, setPreviewExample] = useState(null);
  const closePreviewRef = useRef(null);
  const previewTriggerRef = useRef(null);

  useEffect(() => {
    if (!previewExample) {
      previewTriggerRef.current?.focus();
      previewTriggerRef.current = null;
      return undefined;
    }

    closePreviewRef.current?.focus();

    const handleKeyDown = event => {
      if (event.key === "Escape") setPreviewExample(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewExample]);

  const filteredExamples = EXAMPLES_DATA.filter(item => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;

    const query = searchQuery.toLowerCase();

    const matchesSearch =
      item.role.toLowerCase().includes(query) ||
      item.skills.some(skill => skill.toLowerCase().includes(query)) ||
      item.summary.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10">
      {/* Search and category filters */}
      <div className="space-y-6 border-y border-[#DCD9D0] py-6">
        <div className="relative max-w-2xl">
          <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77766E]" />

          <label htmlFor="example-search" className="sr-only">
            Search resume examples by role or skill
          </label>

          <Input
            id="example-search"
            type="text"
            placeholder="Search by role or skill..."
            value={searchQuery}
            onChange={event => setSearchQuery(event.target.value)}
            className="h-12 rounded-none! border-0 border-b border-[#DCD9D0] bg-transparent pl-7 text-sm shadow-none placeholder:text-[#99978F] focus-visible:border-[#171714] focus-visible:ring-0"
          />
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {CATEGORIES.map(category => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`border-b pb-2 text-sm transition-colors ${
                activeCategory === category
                  ? "border-[#171714] font-medium text-[#171714]"
                  : "border-transparent text-[#77766E] hover:text-[#171714]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 text-xs text-[#77766E]">
          <span>
            {filteredExamples.length} examples
            {searchQuery ? ` matching “${searchQuery}”` : ""}
          </span>

          {(searchQuery || activeCategory !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="underline underline-offset-4 transition-colors hover:text-[#171714]"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Example gallery */}
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {filteredExamples.map(item => (
          <article
            key={item.id}
            className="group flex min-w-0 flex-col border-t border-[#DCD9D0] pt-5"
          >
            <div className="relative mb-5 aspect-4/3 overflow-hidden border border-[#DCD9D0] bg-[#F5F3EC]">
              <Image
                src={item.templateImg}
                alt={`${item.role} resume template preview`}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-[#171714]/70 to-transparent p-4 pt-12">
                <span className="text-xs font-medium text-white">{item.templateName}</span>

                <Link
                  href="/pricing"
                  className="shrink-0 text-xs text-white underline underline-offset-4 transition-opacity hover:opacity-75"
                >
                  Plans
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#77766E]">
              <span>{item.expLevel}</span>
              <span className="text-[#DCD9D0]">/</span>
              <span>{item.category}</span>
            </div>

            <div className="mt-3">
              <h3 className="font-display text-2xl leading-tight tracking-[-0.025em] text-[#171714]">
                {item.role}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#66655E]">{item.summary}</p>
            </div>

            <div className="mt-5 border-t border-[#DCD9D0] pt-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#77766E]">
                Example ATS score
              </p>

              <p className="mt-1 text-sm text-[#171714]">
                {item.atsScore}%
                <span className="ml-2 text-xs text-[#77766E]">Illustrative only</span>
              </p>
            </div>

            <div className="mt-5 border-t border-[#DCD9D0] pt-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#77766E]">
                Example bullet points
              </p>

              <ul className="mt-3 space-y-3">
                {item.bullets.slice(0, 2).map((bullet, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-xs leading-5 text-[#66655E]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#77766E]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-[#DCD9D0] pt-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#77766E]">
                Skills shown
              </p>

              <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5">
                {item.skills.map((skill, index) => (
                  <span key={index} className="text-xs text-[#66655E]">
                    {skill}
                    {index < item.skills.length - 1 && (
                      <span className="ml-2 text-[#DCD9D0]">/</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-auto flex items-center gap-5 border-t border-[#DCD9D0] pt-5">
              <button
                type="button"
                onClick={event => {
                  previewTriggerRef.current = event.currentTarget;
                  setPreviewExample(item);
                }}
                className="inline-flex items-center gap-2 text-sm text-[#66655E] transition-colors hover:text-[#171714]"
              >
                <Eye className="h-4 w-4" />
                Quick view
              </button>

              <span className="text-[#DCD9D0]">/</span>

              <BuildButton className="inline-flex items-center gap-2 bg-transparent! p-0! text-sm font-medium text-[#171714]! shadow-none! hover:bg-transparent! hover:text-[#66655E]!">
                Use template
                <ArrowRight className="h-4 w-4" />
              </BuildButton>
            </div>
          </article>
        ))}
      </div>

      {/* Empty search state */}
      {filteredExamples.length === 0 && (
        <div className="border-y border-[#DCD9D0] py-14">
          <FileText className="mb-5 h-8 w-8 text-[#77766E]" />

          <h3 className="font-display text-2xl tracking-[-0.025em]">No examples found</h3>

          <p className="mt-3 max-w-md text-sm leading-6 text-[#66655E]">
            Try a different role or skill, or choose one of these common searches to browse more
            examples.
          </p>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
            {EMPTY_SEARCH_SUGGESTIONS.map(suggestion => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  setSearchQuery(suggestion);
                  setActiveCategory("All");
                }}
                className="text-sm text-[#66655E] underline decoration-[#DCD9D0] underline-offset-4 transition-colors hover:text-[#171714] hover:decoration-[#171714]"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All");
            }}
            className="mt-7 inline-flex items-center gap-2 bg-[#171714] px-5 py-3 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
          >
            Reset filters
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Quick view modal */}
      {previewExample && (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center bg-[#171714]/65 p-4"
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setPreviewExample(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="example-preview-title"
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#DCD9D0] bg-[#FFFEF9] p-5 sm:p-8"
          >
            <div className="flex items-start justify-between gap-5 border-b border-[#DCD9D0] pb-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  {previewExample.category}
                </p>

                <h2
                  id="example-preview-title"
                  className="mt-2 font-display text-2xl leading-tight tracking-[-0.03em] sm:text-3xl"
                >
                  {previewExample.role}
                </h2>

                <p className="mt-2 text-sm text-[#77766E]">{previewExample.expLevel}</p>
              </div>

              <Button
                ref={closePreviewRef}
                variant="outline"
                size="sm"
                type="button"
                onClick={() => setPreviewExample(null)}
                aria-label="Close resume example preview"
                className="h-9 rounded-none! border-[#DCD9D0] bg-transparent! px-3 text-xs text-[#171714] shadow-none! hover:bg-[#F5F3EC]!"
              >
                Close
              </Button>
            </div>

            <div className="grid gap-8 py-6 md:grid-cols-[0.8fr_1.2fr]">
              {/* Template image */}
              <div>
                <div className="relative aspect-3/4 overflow-hidden border border-[#DCD9D0] bg-[#F5F3EC]">
                  <Image
                    src={previewExample.templateImg}
                    alt={`${previewExample.templateName} resume preview`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                </div>

                <div className="mt-4 border-t border-[#DCD9D0] pt-3">
                  <p className="text-sm font-medium text-[#171714]">
                    {previewExample.templateName}
                  </p>

                  <Link
                    href="/pricing"
                    className="mt-2 inline-flex items-center gap-2 text-xs text-[#66655E] underline underline-offset-4 transition-colors hover:text-[#171714]"
                  >
                    Compare plans
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              {/* Example content */}
              <div className="space-y-7">
                <section>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                    Professional summary
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#66655E]">{previewExample.summary}</p>
                </section>

                <section className="border-t border-[#DCD9D0] pt-5">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                    Example achievements
                  </p>

                  <ul className="mt-4 divide-y divide-[#DCD9D0]">
                    {previewExample.bullets.map((bullet, index) => (
                      <li key={index} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#77766E]" />
                        <span className="text-sm leading-6 text-[#66655E]">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="border-t border-[#DCD9D0] pt-5">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                    Key skills
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-2 gap-y-2">
                    {previewExample.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="border-b border-[#DCD9D0] pb-1 text-xs text-[#66655E]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>

                <section className="border-t border-[#DCD9D0] pt-5">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                    Example ATS score
                  </p>

                  <p className="mt-2 font-display text-3xl text-[#171714]">
                    {previewExample.atsScore}%
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#77766E]">
                    Illustrative score only. Actual ATS results vary by system and job description.
                  </p>
                </section>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCD9D0] pt-5">
              <button
                type="button"
                onClick={() => setPreviewExample(null)}
                className="text-sm text-[#66655E] underline underline-offset-4 transition-colors hover:text-[#171714]"
              >
                Back to examples
              </button>

              <Link
                href="/"
                className="group inline-flex items-center gap-3 bg-[#171714] px-5 py-3 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
              >
                Create my resume
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
