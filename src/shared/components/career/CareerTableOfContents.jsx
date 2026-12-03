export function CareerTableOfContents({ sections }) {
  const validSections = (sections || []).filter(
    sec => sec?.heading && sec?.content && sec.content.trim()
  );

  if (validSections.length === 0) return null;

  return (
    <nav aria-label="Table of contents" className="border-t border-[#EAE8E0] pt-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#68769D]">
        On this page
      </p>

      <ol className="mt-5 divide-y divide-[#EAE8E0]">
        {validSections.map((sec, idx) => {
          const num = String(idx + 1).padStart(2, "0");

          return (
            <li key={sec.id || idx}>
              <a
                href={`#${sec.id}`}
                className="group flex items-start gap-3 py-3.5 transition-colors hover:text-[#455781]"
              >
                <span className="mt-0.5 min-w-6 font-mono text-[11px] tabular-nums text-[#68769D]">
                  {num}
                </span>

                <span className="text-sm leading-6 text-[#62645D] transition-colors group-hover:text-[#24231F]">
                  {sec.heading}
                </span>

                <span
                  aria-hidden="true"
                  className="ml-auto pt-0.5 text-sm text-[#B9B8B0] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                >
                  →
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
