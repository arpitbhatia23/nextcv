import React from "react";
import ReactMarkdown from "react-markdown";

export function CareerFAQ({ content }) {
  if (!content) return null;

  // Extract ### questions and answers
  const parts = content.split(/(?=^###\s+)/m);
  const items = [];

  parts.forEach(part => {
    const trimmed = part.trim();
    if (!trimmed) return;

    if (trimmed.startsWith("### ")) {
      const firstLineEnd = trimmed.indexOf("\n");
      let q = "";
      let a = "";

      if (firstLineEnd !== -1) {
        q = trimmed.substring(4, firstLineEnd).trim();
        a = trimmed.substring(firstLineEnd + 1).trim();
      } else {
        q = trimmed.substring(4).trim();
      }

      items.push({ question: q, answer: a });
    }
  });

  if (items.length === 0) {
    return (
      <div className="prose-nextcv max-w-none text-base leading-8 text-[#62645D]">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    );
  }

  return (
    <div className="border-y border-[#EAE8E0]">
      {items.map((item, index) => (
        <details key={index} className="group border-b border-[#EAE8E0] last:border-b-0">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5 text-base font-medium leading-7 text-[#24231F] transition-colors hover:text-[#455781] [&::-webkit-details-marker]:hidden">
            <span className="flex min-w-0 items-start gap-3">
              <span className="mt-0.5 font-mono text-[11px] tabular-nums text-[#68769D]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item.question}</span>
            </span>

            <span
              aria-hidden="true"
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center  text-lg font-normal leading-none text-[#68769D] transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>

          {item.answer && (
            <div className="max-w-3xl pb-6 pl-8 text-sm leading-7 text-[#62645D]">
              <div className="prose-nextcv">
                <ReactMarkdown
                  components={{
                    p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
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
                          className="font-medium text-black underline decoration-[#68769D]/40 underline-offset-4 transition-colors hover:text-[#24231F]"
                        >
                          {children}
                        </a>
                      );
                    },
                  }}
                >
                  {item.answer}
                </ReactMarkdown>
              </div>
            </div>
          )}
        </details>
      ))}
    </div>
  );
}
