import React from "react";
import ReactMarkdown from "react-markdown";
import { Check } from "lucide-react";

export function CareerChecklist({ content }) {
  if (!content) return null;

  const lines = content
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean);
  const checklistItems = [];

  lines.forEach(line => {
    const match = line.match(/^[-*]\s+\[([ xX])\]\s*(.+)$/);

    if (match) {
      checklistItems.push({
        text: match[2].trim(),
        checked: match[1].toLowerCase() === "x",
      });
    }
  });

  if (checklistItems.length === 0) {
    return (
      <div className="prose-nextcv text-sm leading-7 text-[#62645D]">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    );
  }

  return (
    <div className="border-y border-[#EAE8E0]">
      {checklistItems.map((item, idx) => (
        <div
          key={idx}
          className="flex items-start gap-4 border-b border-[#EAE8E0] py-4 last:border-b-0 sm:gap-5 sm:py-5"
        >
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
              item.checked
                ? "border-[#68769D] bg-[#F0F1F6] text-[#455781]"
                : "border-[#D8D6CD] bg-transparent text-transparent"
            }`}
          >
            <Check className="h-3.5 w-3.5" />
          </span>

          <div
            className={`min-w-0 text-sm leading-7 ${
              item.checked ? "text-[#24231F]" : "text-[#62645D]"
            }`}
          >
            <ReactMarkdown
              components={{
                p: ({ children }) => <span>{children}</span>,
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
                      className="font-medium text-[#455781] underline decoration-[#68769D]/40 underline-offset-4 hover:text-[#24231F]"
                    >
                      {children}
                    </a>
                  );
                },
              }}
            >
              {item.text}
            </ReactMarkdown>
          </div>
        </div>
      ))}
    </div>
  );
}
