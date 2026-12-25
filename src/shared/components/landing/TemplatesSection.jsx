"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Eye, X } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { getTemplateByName } from "@/modules/resume/services/templateMap";
import { templatesMetadata } from "@/shared/utils/template-metadata";
import BuildButton from "./BuildButton";

const filters = ["All", "ATS", "Modern", "Classic", "Tech", "Creative", "Freshers"];
const templatesPerPage = 6;

const featuredTemplates = {
  MinimalistTemplate: {
    title: "Minimal",
    audience: "Software engineers · Freshers · MNC applications",
    categories: ["ATS", "Freshers"],
  },
  classicTemplate: {
    audience: "Business roles · Traditional industries",
    categories: ["ATS", "Classic"],
  },
  modernTemplate: {
    audience: "Early-career professionals · Business roles",
    categories: ["Modern", "Freshers"],
  },
  TechDark: {
    title: "Tech",
    audience: "Developers · Engineering · Digital teams",
    categories: ["Tech", "Modern"],
  },
  CreativeTeal: {
    title: "Creative",
    audience: "Designers · Marketing · Creative roles",
    categories: ["Creative", "Modern"],
  },
  CompactModern: {
    audience: "Candidates with detailed experience",
    categories: ["ATS", "Modern"],
  },
};

const categoryPatterns = {
  ATS: /\bATS\b/i,
  Modern: /\bmodern\b/i,
  Classic: /\bclassic\b/i,
  Tech: /\b(?:tech|technical|technology|ERP)\b/i,
  Creative: /\bcreative\b/i,
};

const featuredOrder = Object.keys(featuredTemplates);

const templates = templatesMetadata
  .map(({ key, label, image }, index) => {
    const catalogTemplate = getTemplateByName(key);
    const featured = featuredTemplates[key];
    const style = catalogTemplate?.style?.replace(/^🔥\s*/, "");
    const categories = new Set(featured?.categories);

    for (const [category, pattern] of Object.entries(categoryPatterns)) {
      if (pattern.test(`${label} ${style ?? ""}`)) categories.add(category);
    }

    if (catalogTemplate?.tier === "Basic" || catalogTemplate?.tier === "Standard") {
      categories.add("Freshers");
    }

    const featuredIndex = featuredOrder.indexOf(key);

    return {
      catalogKey: key,
      image,
      title: featured?.title ?? label,
      audience: featured?.audience ?? style,
      alt: `${label} resume layout preview`,
      categories,
      priceLabel: catalogTemplate
        ? `${catalogTemplate.tier} · ₹${catalogTemplate.priceDiscounted}`
        : "Price unavailable",
      order: featuredIndex === -1 ? featuredOrder.length + index : featuredIndex,
    };
  })
  .sort((first, second) => first.order - second.order);

export default function TemplatesSection({
  showViewAll = true,
  maxTemplates,
  title = "Resume Templates for Different Career Goals",
  description = "Choose a resume template that fits your experience and career goals, then personalize it with your education, skills, projects, and work history.",
} = {}) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [preview, setPreview] = useState(null);

  const galleryId = useId();
  const galleryRef = useRef(null);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  const isAllFilter = activeFilter === "All";
  const filteredTemplates = templates
    .filter(template => isAllFilter || template.categories.has(activeFilter))
    .slice(0, maxTemplates);
  const pageCount = isAllFilter ? Math.ceil(filteredTemplates.length / templatesPerPage) : 1;
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const firstIndex = (currentPage - 1) * templatesPerPage;
  const visibleTemplates = isAllFilter
    ? filteredTemplates.slice(firstIndex, firstIndex + templatesPerPage)
    : filteredTemplates;

  const selectFilter = filter => {
    setActiveFilter(filter);
    setPage(1);
  };

  const selectPage = nextPage => {
    if (nextPage === currentPage) return;

    setPage(nextPage);
    galleryRef.current?.focus({ preventScroll: true });
    galleryRef.current?.scrollIntoView({ block: "start" });
  };

  // Preview modal keyboard handling and focus management
  useEffect(() => {
    if (!preview) {
      triggerRef.current?.focus();
      triggerRef.current = null;
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = event => {
      if (event.key === "Escape") {
        setPreview(null);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [preview]);

  return (
    <section id="templates" className="bg-[#FFFEF9] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col gap-5 border-b border-[#EAE8E0] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#62645D]">
              A good starting point
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#24231F] sm:text-4xl">
              {title}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#62645D]">{description}</p>
          </div>

          {showViewAll && (
            <Link
              href="/templates"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#24231F] underline decoration-[#A5A59B] underline-offset-4 hover:text-[#62645D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24231F]"
            >
              View all resume templates
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Category filters */}
        <div
          className="mt-6 flex gap-2 overflow-x-auto pb-2"
          role="group"
          aria-label="Filter resume templates"
        >
          {filters.map(filter => (
            <Button
              key={filter}
              variant="ghost"
              size="sm"
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => selectFilter(filter)}
              className={`min-h-10 shrink-0 rounded-none border-b px-3.5 text-xs font-medium ${
                activeFilter === filter
                  ? "border-[#24231F] bg-transparent text-[#24231F]"
                  : "border-transparent bg-transparent text-[#62645D] hover:border-[#A5A59B] hover:bg-transparent"
              }`}
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Template grid */}
        <div
          id={galleryId}
          ref={galleryRef}
          role="group"
          aria-label="Resume template results"
          tabIndex={-1}
          className="mt-5 scroll-mt-20"
        >
          {pageCount > 1 && (
            <p role="status" className="mb-4 text-xs text-[#62645D]">
              Showing {firstIndex + 1}–{firstIndex + visibleTemplates.length} of{" "}
              {filteredTemplates.length} templates
            </p>
          )}
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTemplates.map(template => (
              <article key={template.catalogKey} className="group min-w-0">
                {/* Image / preview */}
                <button
                  type="button"
                  onClick={event => {
                    triggerRef.current = event.currentTarget;
                    setPreview(template);
                  }}
                  className="relative block aspect-4/3 w-full overflow-hidden border border-[#EAE8E0] bg-[#F8F6EF] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24231F] focus-visible:ring-offset-2"
                  aria-label={`Preview ${template.title} resume template`}
                >
                  <Image
                    src={template.image}
                    alt={template.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />

                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#FFFEF9]/95 px-2.5 py-1.5 text-[10px] font-semibold text-[#24231F]">
                    <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                    Preview
                  </span>
                </button>

                {/* Template details */}
                <div className="mt-4 flex items-start justify-between gap-4 border-t border-[#EAE8E0] pt-4">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#24231F]">{template.title}</h3>

                    {template.audience && (
                      <p className="mt-1.5 text-xs leading-5 text-[#62645D]">{template.audience}</p>
                    )}

                    <span className="mt-2 inline-flex border-l border-[#EAE8E0] py-1 pl-2 text-xs font-semibold text-[#24231F]">
                      {template.priceLabel}
                    </span>
                  </div>

                  <BuildButton className="min-h-10 shrink-0 px-3 py-2 text-xs">
                    Use Template
                  </BuildButton>
                </div>
              </article>
            ))}
          </div>
        </div>

        {pageCount > 1 && (
          <nav aria-label="Template pages" className="mt-8 flex flex-wrap justify-center gap-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-label="Previous page"
              aria-controls={galleryId}
              disabled={currentPage === 1}
              onClick={() => selectPage(currentPage - 1)}
              className="min-w-9 border-[#EAE8E0] bg-[#FFFEF9] px-0 text-[#24231F] shadow-none"
            >
              <ChevronLeft aria-hidden="true" />
            </Button>

            {Array.from({ length: pageCount }, (_, index) => {
              const pageNumber = index + 1;
              const isCurrentPage = pageNumber === currentPage;

              return (
                <Button
                  key={pageNumber}
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label={`Page ${pageNumber}`}
                  aria-current={isCurrentPage ? "page" : undefined}
                  aria-controls={galleryId}
                  onClick={() => selectPage(pageNumber)}
                  className={`min-w-9 px-0 text-xs shadow-none ${
                    isCurrentPage
                      ? "border-[#24231F] bg-[#24231F] text-[#FFFEF9] hover:bg-[#3A3933] hover:text-[#FFFEF9]"
                      : "border-[#EAE8E0] bg-[#FFFEF9] text-[#24231F]"
                  }`}
                >
                  {pageNumber}
                </Button>
              );
            })}

            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-label="Next page"
              aria-controls={galleryId}
              disabled={currentPage === pageCount}
              onClick={() => selectPage(currentPage + 1)}
              className="min-w-9 border-[#EAE8E0] bg-[#FFFEF9] px-0 text-[#24231F] shadow-none"
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </nav>
        )}

        {/* Empty state */}
        {visibleTemplates.length === 0 && (
          <div className="mt-10 border-y border-[#EAE8E0] py-10 text-center">
            <p className="text-sm text-[#62645D]">No templates found for this category.</p>

            <Button
              variant="ghost"
              size="sm"
              className="mt-4 text-[#24231F] underline underline-offset-4"
              onClick={() => selectFilter("All")}
            >
              View all templates
            </Button>
          </div>
        )}

        {/* Bottom CTA */}
        {showViewAll && (
          <div className="mt-10 flex flex-col items-start gap-3 border-t border-[#EAE8E0] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[#62645D]">
              Find a layout that works for your next application.
            </p>

            <Link
              href="/templates"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#24231F] hover:text-[#62645D]"
            >
              Explore all templates
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Preview modal */}
      {preview && (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center bg-[#24231F]/70 p-4"
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setPreview(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="template-preview-title"
            ref={dialogRef}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden bg-[#FFFEF9]"
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#EAE8E0] px-4 py-3 sm:px-5">
              <div>
                <h3 id="template-preview-title" className="text-sm font-semibold text-[#24231F]">
                  {preview.title} template
                </h3>

                <p className="mt-0.5 text-xs text-[#62645D]">
                  {[preview.priceLabel, preview.audience].filter(Boolean).join(" · ")}
                </p>
              </div>

              <Button
                variant="ghost"
                size="icon"
                ref={closeButtonRef}
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close template preview"
                className="shrink-0 text-[#24231F] hover:bg-[#F7F6F0]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </Button>
            </div>

            {/* Preview image */}
            <div className="relative min-h-0 flex-1 overflow-auto p-4 sm:p-6">
              <div className="relative mx-auto aspect-4/3 max-h-[65vh] w-full max-w-xl overflow-hidden border border-[#EAE8E0] bg-[#F8F6EF]">
                <Image
                  src={preview.image}
                  alt={preview.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 700px"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Modal footer */}
            <div className="flex flex-col gap-3 border-t border-[#EAE8E0] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="flex items-center gap-2 text-xs text-[#62645D]">
                <Check aria-hidden="true" className="h-4 w-4 text-[#24231F]" />
                Free to build; pay once when ready to download.
              </p>

              <BuildButton className="min-h-10 px-4 py-2 text-xs">Use Template</BuildButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
