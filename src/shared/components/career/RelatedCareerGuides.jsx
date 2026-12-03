import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function RelatedCareerGuides({ currentSlug, allPages }) {
  if (!allPages || allPages.length === 0) return null;

  // Select 3 related guides excluding current page
  const related = allPages.filter(p => p.slug !== currentSlug).slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="border-t border-[#EAE8E0] py-12 sm:py-16">
      <div className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#68769D]">
          Recommended reading
        </p>

        <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.035em] text-[#24231F] sm:text-4xl">
          Related Career Guides
        </h2>
      </div>

      <div className="border-t border-[#EAE8E0]">
        {related.map((item, index) => (
          <Link
            key={item.slug}
            href={`/career/${item.slug}`}
            className="group flex items-center justify-between gap-5 border-b border-[#EAE8E0] py-5 transition-colors hover:bg-[#F5F3EC] sm:py-6"
          >
            <div className="flex min-w-0 items-start gap-4 sm:gap-5">
              <span className="mt-1 font-mono text-[11px] tabular-nums text-[#68769D]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#777970]">
                  Career guide
                </p>

                <h3 className="mt-1 font-display text-lg leading-snug tracking-[-0.02em] text-[#24231F] transition-colors group-hover:text-[#455781] sm:text-xl">
                  {item.title}
                </h3>
              </div>
            </div>

            <span className="flex shrink-0 items-center gap-2 text-xs font-medium text-[#68769D] transition-colors group-hover:text-[#24231F]">
              <span className="hidden sm:inline">Read guide</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
