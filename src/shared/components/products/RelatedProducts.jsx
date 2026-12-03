import Link from "next/link";
import { FileText, Sparkles, Globe, Share2, ArrowRight } from "lucide-react";

const products = [
  {
    href: "/ai-resume-builder",
    title: "AI Resume Builder",
    description: "Build an ATS-ready resume with AI bullet optimization and clean typography.",
    icon: FileText,
  },
  {
    href: "/ai-cover-letter-generator",
    title: "AI Cover Letter Generator",
    description: "Generate tailored cover letters tailored to your job description and resume.",
    icon: Sparkles,
  },
  {
    href: "/shareable-resume",
    title: "Shareable Resume Link",
    description: "Publish your resume online with privacy controls and instant recruiter access.",
    icon: Share2,
  },
  {
    href: "/resume-to-portfolio",
    title: "Resume-to-Portfolio Builder",
    description: "Convert your resume data into a modern personal portfolio website.",
    icon: Globe,
  },
];

/**
 * RelatedProducts
 *
 * Internal cross-linking grid for product pages.
 */
export default function RelatedProducts({ currentPath }) {
  const filtered = products.filter(p => p.href !== currentPath);

  return (
    <section className="border-t border-[#EAE8E0] bg-[#FFFEF9] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#68769D]">
            Connected Product Suite
          </p>

          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#24231F] sm:text-4xl">
            More tools to advance your career
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#62645D]">
            Explore other features designed to help you land interviews faster.
          </p>
        </div>

        <div className="mt-10">
          {filtered.map((product, index) => {
            const Icon = product.icon;

            return (
              <Link
                key={product.href}
                href={product.href}
                className="group relative flex items-center gap-5 border-t border-[#EAE8E0] py-6 transition-colors hover:bg-[#F5F3EC]/60 sm:gap-8 sm:py-8"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center text-[#68769D]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-lg font-medium text-[#24231F] sm:text-xl">
                    {product.title}
                  </h3>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#62645D]">
                    {product.description}
                  </p>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-black text-white transition-colors group-hover:bg-[#333333]">
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
          <div className="border-t border-[#EAE8E0]" />
        </div>
      </div>
    </section>
  );
}
