import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock, BookOpen } from "lucide-react";

export function CareerHero({ title, eyebrow, description, readTime, category, author, updatedAt }) {
  return (
    <header className="relative overflow-hidden border-b border-[#EAE8E0] bg-[#F5F3EC] pt-10 pb-14 sm:pt-16 sm:pb-20">
      {/* Subtle editorial grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-[30%] border-l border-[#EAE8E0] bg-[linear-gradient(90deg,transparent_49.8%,rgba(36,35,31,0.035)_50%,transparent_50.2%)] bg-size[:48px_48px] lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <div className="mb-10 sm:mb-14">
          <Link
            href="/career"
            className="group inline-flex items-center gap-2 text-sm text-[#62645D] transition-colors hover:text-[#455781]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            All Career Guides
          </Link>
        </div>

        <div className="max-w-4xl">
          {/* Eyebrow and metadata */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#455781]">
              {eyebrow || "CAREER GUIDE"}
            </span>

            {category && (
              <>
                <span aria-hidden="true" className="text-[#B9B8B0]">
                  /
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#777970]">
                  {category}
                </span>
              </>
            )}

            {readTime && (
              <>
                <span aria-hidden="true" className="text-[#B9B8B0]">
                  /
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#777970]">
                  <Clock className="h-3.5 w-3.5" />
                  {readTime} min read
                </span>
              </>
            )}
          </div>

          {/* Title */}
          <h1 className="mt-6 max-w-4xl font-display text-4xl leading-[1.08] tracking-[-0.04em] text-[#24231F] sm:text-5xl sm:leading-[1.06] lg:text-7xl">
            {title}
          </h1>

          {/* Description */}
          {description && (
            <p className="mt-6 max-w-3xl text-base leading-8 text-[#62645D] sm:mt-7 sm:text-lg sm:leading-8">
              {description}
            </p>
          )}

          {/* Author and update date */}
          {(author || updatedAt) && (
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#EAE8E0] pt-4 text-xs text-[#777970]">
              {author && (
                <span>
                  Reviewed by <strong className="font-medium text-[#24231F]">{author}</strong>
                </span>
              )}

              {author && updatedAt && (
                <span aria-hidden="true" className="text-[#B9B8B0]">
                  /
                </span>
              )}

              {updatedAt && (
                <time dateTime={updatedAt}>
                  Updated{" "}
                  {new Date(`${updatedAt}T00:00:00`).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
              )}
            </div>
          )}

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
            <Link
              href="/dashboard/builder"
              className="group inline-flex min-h-12 items-center justify-center gap-2 bg-[#24231F] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#455781] sm:px-6"
            >
              Build Your Resume Free
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/templates"
              className="group inline-flex min-h-12 items-center justify-center gap-2 border border-[#D8D6CD] bg-transparent px-5 py-3 text-sm font-medium text-[#24231F] transition-colors hover:border-[#68769D] hover:bg-[#F0F1F6] hover:text-[#455781] sm:px-6"
            >
              <BookOpen className="h-4 w-4 text-[#68769D]" />
              View Resume Templates
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
