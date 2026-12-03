"use client";

import { useState } from "react";
import { Sparkles, Copy, Check, RefreshCw, ArrowRight, Bot } from "lucide-react";
import Link from "next/link";

const ROLE_SAMPLES = {
  "Software Engineer": {
    summary:
      "Results-driven Software Engineer with expertise in React, Next.js, Node.js, and cloud deployments. Proven track record of optimizing REST API latency by 45% and building scalable microservices.",
    bullets: [
      "Engineered high-throughput RESTful APIs using Node.js and Express, cutting response latency by 42%.",
      "Architected responsive frontend interfaces with Next.js & Tailwind CSS, boosting user engagement by 35%.",
      "Integrated CI/CD pipelines using GitHub Actions, automating testing and reducing deployment errors by 60%.",
    ],
    skills: [
      "React.js",
      "Next.js",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "AWS",
      "REST APIs",
    ],
  },
  "Data Analyst": {
    summary:
      "Analytical Data Analyst skilled in Python, SQL, Tableau, and automated reporting. Adept at transforming raw datasets into actionable business intelligence that boosts ROI.",
    bullets: [
      "Built interactive Tableau dashboards tracking monthly KPIs, saving executive decision-makers 15+ hours weekly.",
      "Optimized complex SQL queries across 2M+ row database, reducing query execution times by 50%.",
      "Conducted exploratory data analysis (EDA) using Pandas & Seaborn to identify customer churn triggers.",
    ],
    skills: [
      "Python",
      "SQL",
      "Tableau",
      "PowerBI",
      "Pandas",
      "NumPy",
      "Excel",
      "Data Visualization",
    ],
  },
  "Digital Marketer": {
    summary:
      "Creative Digital Marketing Specialist with 2+ years experience in performance marketing, SEO, content strategy, and meta ad campaigns driving 3.5x ROAS.",
    bullets: [
      "Managed Google & Meta ad campaigns with ₹500K+ budget, achieving a 3.4x average Return on Ad Spend (ROAS).",
      "Spearheaded organic SEO overhaul, elevating keyword rankings into Top 3 Google results and driving 120% traffic boost.",
      "Designed automated email drip campaigns using Mailchimp, boosting click-through rates by 28%.",
    ],
    skills: [
      "Google Ads",
      "Meta Ads Manager",
      "SEO",
      "Google Analytics 4",
      "Copywriting",
      "Email Automation",
    ],
  },
  "UI/UX Designer": {
    summary:
      "User-centric UI/UX Designer specialized in high-conversion landing page design, design systems, interactive Figma prototypes, and user research.",
    bullets: [
      "Redesigned SaaS web application onboarding flow, increasing signup conversion rate by 34%.",
      "Created comprehensive Figma design system with 200+ accessible components, cutting design time in half.",
      "Conducted usability testing sessions with 25+ target users to validate wireframe prototypes.",
    ],
    skills: [
      "Figma",
      "Wireframing",
      "User Research",
      "Prototyping",
      "Design Systems",
      "UI Animation",
    ],
  },
};

const TABS = [
  { id: "bullets", label: "Experience bullets" },
  { id: "summary", label: "Professional summary" },
  { id: "skills", label: "Key skills" },
];

export default function AIPlayground() {
  const [selectedRole, setSelectedRole] = useState("Software Engineer");
  const [activeTab, setActiveTab] = useState("bullets");
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const currentData = ROLE_SAMPLES[selectedRole];

  const handleCopy = async text => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSimulateRegenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 600);
  };

  const getCopyContent = () => {
    if (activeTab === "bullets") return currentData.bullets.join("\n");
    if (activeTab === "summary") return currentData.summary;
    return currentData.skills.join(", ");
  };

  const getCopyLabel = () => {
    if (activeTab === "bullets") return "Copy bullets";
    if (activeTab === "summary") return "Copy summary";
    return "Copy skills";
  };

  return (
    <section className="relative overflow-hidden border-y border-[#DCD9D0] bg-[#FFFEF9]">
      {/* Playground header */}
      <div className="flex flex-col gap-6 border-b border-[#DCD9D0] px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#DCD9D0] text-[#171714]">
            <Bot className="h-5 w-5" />
          </div>

          <div>
            <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
              Interactive preview
            </p>
            <h3 className="font-display text-xl text-[#171714] sm:text-2xl">
              Resume content, <span className="italic">by role.</span>
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#66655E]">
              Explore example summaries, experience bullets, and skills for different career paths.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSimulateRegenerate}
          disabled={isGenerating}
          className="inline-flex w-full items-center justify-center gap-2 border border-[#DCD9D0] px-4 py-3 text-xs font-medium text-[#171714] transition-colors hover:bg-[#F5F3EC] disabled:cursor-wait disabled:opacity-60 sm:w-auto"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isGenerating ? "animate-spin" : ""}`} />
          {isGenerating ? "Refreshing preview..." : "Refresh preview"}
        </button>
      </div>

      <div className="px-5 py-7 sm:px-8 sm:py-9">
        {/* Role selector */}
        <div className="mb-8">
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
            Choose a job role
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {Object.keys(ROLE_SAMPLES).map(role => (
              <button
                key={role}
                type="button"
                onClick={() => {
                  setSelectedRole(role);
                  setCopied(false);
                }}
                className={`border-b pb-2 text-sm transition-colors ${
                  selectedRole === role
                    ? "border-[#171714] font-medium text-[#171714]"
                    : "border-transparent text-[#77766E] hover:border-[#DCD9D0] hover:text-[#171714]"
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Content tabs */}
        <div className="flex flex-wrap gap-x-6 border-b border-[#DCD9D0]">
          {TABS.map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setCopied(false);
              }}
              className={`relative -mb-px border-b pb-3 text-xs transition-colors sm:text-sm ${
                activeTab === tab.id
                  ? "border-[#171714] font-medium text-[#171714]"
                  : "border-transparent text-[#77766E] hover:text-[#171714]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Output */}
        <div className="pt-6">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                Sample output
              </p>
              <p className="mt-1 text-sm text-[#171714]">{selectedRole}</p>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(getCopyContent())}
              className="inline-flex items-center gap-2 self-start border border-[#DCD9D0] px-3 py-2 text-xs font-medium text-[#171714] transition-colors hover:bg-[#F5F3EC] sm:self-auto"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : getCopyLabel()}
            </button>
          </div>

          <div aria-live="polite" className="min-h-55 border-y border-[#DCD9D0] py-5">
            {isGenerating ? (
              <div className="flex min-h-45 flex-col items-center justify-center gap-3 text-center">
                <Sparkles className="h-6 w-6 animate-pulse text-[#77766E]" />
                <p className="text-xs text-[#66655E]">Refreshing the sample preview...</p>
              </div>
            ) : (
              <>
                {activeTab === "bullets" && (
                  <ul className="divide-y divide-[#EAE8E0]">
                    {currentData.bullets.map((bullet, index) => (
                      <li
                        key={index}
                        className="flex gap-4 py-4 text-sm leading-6 text-[#393832] first:pt-0 last:pb-0"
                      >
                        <span className="mt-0.5 shrink-0 font-display text-sm italic text-[#99978E]">
                          0{index + 1}
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === "summary" && (
                  <p className="max-w-3xl font-display text-lg leading-8 text-[#393832] sm:text-xl sm:leading-9">
                    “{currentData.summary}”
                  </p>
                )}

                {activeTab === "skills" && (
                  <div className="flex flex-wrap gap-x-3 gap-y-2">
                    {currentData.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="border-b border-[#DCD9D0] pb-1 text-sm text-[#393832]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          <p className="mt-4 text-xs leading-5 text-[#77766E]">
            These are illustrative examples. Use accurate details from your own experience and
            verify any metrics before adding them to your resume.
          </p>
        </div>

        {/* Footer CTA */}
        <div className="mt-8 flex flex-col gap-4 border-t border-[#DCD9D0] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-6 text-[#66655E]">
            Build your own resume with content tailored to your experience and target role.
          </p>

          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-3 bg-[#171714] px-6 py-3 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832] sm:w-auto"
          >
            Use AI writer in builder
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
