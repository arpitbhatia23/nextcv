import React from "react";
import ReactMarkdown from "react-markdown";
import { CareerFAQ } from "./CareerFAQ";
import { CareerChecklist } from "./CareerChecklist";
import { CareerSalary } from "./CareerSalary";
import { Check } from "lucide-react";

export function CareerSection({ section, index, salaryData }) {
  if (!section || !section.content || !section.content.trim()) return null;

  const headingLower = (section.heading || "").toLowerCase();
  const numStr = String(index + 1).padStart(2, "0");

  const isFAQ = headingLower.includes("frequently asked questions") || headingLower.includes("faq");
  const isChecklist = headingLower.includes("checklist");
  const isSalary = headingLower.includes("salary");

  return (
    <section id={section.id} className="scroll-mt-28 border-t border-[#EAE8E0] py-12 sm:py-16">
      {/* Section number */}
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-[11px] font-medium tabular-nums tracking-[0.12em] text-[#68769D]">
          {numStr}
        </span>
        <span className="h-px w-8 bg-[#D8D6CD]" />
      </div>

      {/* Section heading */}
      <h2 className="mb-7 max-w-3xl font-display text-3xl leading-tight tracking-[-0.035em] text-[#24231F] sm:mb-9 sm:text-4xl">
        {section.heading}
      </h2>

      {/* FAQ, checklist, and salary sections */}
      {isFAQ ? (
        <CareerFAQ content={section.content} />
      ) : isChecklist ? (
        <CareerChecklist content={section.content} />
      ) : isSalary ? (
        <CareerSalary content={section.content} salaryData={salaryData} />
      ) : (
        <div className="prose-nextcv text-base leading-8 text-[#62645D]">
          <ReactMarkdown
            components={{
              h3: ({ children }) => (
                <h3 className="mb-4 mt-9 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-[#24231F] sm:text-2xl">
                  {children}
                </h3>
              ),

              p: ({ children }) => <p className="mb-6 leading-8 text-[#62645D]">{children}</p>,

              ul: ({ children }) => <ul className="my-6 space-y-2 pl-0">{children}</ul>,

              ol: ({ children }) => (
                <ol className="my-6 list-decimal space-y-3 pl-5 marker:font-mono marker:text-xs marker:text-[#68769D]">
                  {children}
                </ol>
              ),

              li: ({ children, ordered }) =>
                ordered ? (
                  <li className="py-1 pl-1 text-[#62645D]">{children}</li>
                ) : (
                  <li className="flex items-start gap-3 border-b border-[#EAE8E0] py-3 text-sm leading-6 text-[#62645D] last:border-b-0">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#68769D]" />
                    <span className="min-w-0">{children}</span>
                  </li>
                ),

              blockquote: ({ children }) => (
                <blockquote className="my-8 border-l-2 border-[#68769D] bg-[#F5F3EC] py-4 pl-5 pr-4 text-[#24231F] sm:pl-6">
                  <div className="text-base leading-7">{children}</div>
                </blockquote>
              ),

              strong: ({ children }) => (
                <strong className="font-semibold text-[#24231F]">{children}</strong>
              ),

              a: ({ href, children }) => {
                const isExternal = href?.startsWith("http");

                return (
                  <a
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer noopener" : undefined}
                    className="font-medium text-[#455781] underline decoration-[#68769D]/40 underline-offset-4 transition-colors hover:text-[#24231F] hover:decoration-[#24231F]"
                  >
                    {children}
                  </a>
                );
              },
            }}
          >
            {section.content}
          </ReactMarkdown>
        </div>
      )}
    </section>
  );
}
