import React from "react";
import ReactMarkdown from "react-markdown";
import { MapPin, TrendingUp, IndianRupee, Briefcase } from "lucide-react";

export function CareerSalary({ content, salaryData }) {
  if (!content && !salaryData) return null;

  return (
    <div className="space-y-10">
      {salaryData && (
        <div className="overflow-hidden border-y border-[#EAE8E0]">
          <div className="grid sm:grid-cols-3">
            {/* Entry Level */}
            <div className="border-b border-[#EAE8E0] py-6 pr-5 sm:border-b-0 sm:border-r sm:pr-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#777970]">
                Entry-Level
              </p>
              <p className="mt-1 text-xs text-[#777970]">0–2 years</p>

              <p className="mt-4 font-display text-2xl leading-tight tracking-[-0.03em] text-[#24231F] sm:text-3xl">
                {salaryData.entryLevel}
              </p>

              <p className="mt-2 text-xs leading-5 text-[#777970]">Freshers & early career</p>
            </div>

            {/* Mid Level */}
            <div className="border-b border-[#EAE8E0] py-6 sm:border-b-0 sm:border-r sm:px-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#68769D]">
                Mid-Level
              </p>
              <p className="mt-1 text-xs text-[#777970]">3–6 years</p>

              <p className="mt-4 font-display text-2xl leading-tight tracking-[-0.03em] text-[#455781] sm:text-3xl">
                {salaryData.midLevel}
              </p>

              <p className="mt-2 text-xs leading-5 text-[#777970]">Independent contributors</p>
            </div>

            {/* Senior Level */}
            <div className="py-6 sm:pl-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#777970]">
                Senior / Lead
              </p>
              <p className="mt-1 text-xs text-[#777970]">7+ years</p>

              <p className="mt-4 font-display text-2xl leading-tight tracking-[-0.03em] text-[#24231F] sm:text-3xl">
                {salaryData.seniorLevel}
              </p>

              <p className="mt-2 text-xs leading-5 text-[#777970]">Leads, managers & architects</p>
            </div>
          </div>
        </div>
      )}

      {/* Salary insights */}
      {content && (
        <div className="prose-nextcv text-base leading-8 text-[#62645D]">
          <ReactMarkdown
            components={{
              h3: ({ children }) => (
                <h3 className="mb-3 mt-8 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-[#24231F] sm:text-2xl">
                  {children}
                </h3>
              ),

              p: ({ children }) => <p className="mb-5 leading-8 text-[#62645D]">{children}</p>,

              ul: ({ children }) => <ul className="my-5 space-y-1 pl-0">{children}</ul>,

              li: ({ children }) => (
                <li className="flex items-start gap-3 border-b border-[#EAE8E0] py-3 text-sm leading-6 text-[#62645D] last:border-b-0">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#68769D]"
                  />
                  <span className="min-w-0">{children}</span>
                </li>
              ),

              strong: ({ children }) => (
                <strong className="font-semibold text-[#24231F]">{children}</strong>
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      )}
    </div>
  );
}
