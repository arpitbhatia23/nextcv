import Link from "next/link";
import { ArrowUpRight, Check, Lightbulb, Sparkles } from "lucide-react";

const tools = [
  {
    title: "Bullet generator",
    description: "Turn notes into clear, impact-focused experience bullets.",
  },
  {
    title: "Professional summary",
    description: "Draft a concise introduction from your real background.",
  },
  {
    title: "Skills suggestions",
    description: "Explore relevant skills to consider for your target role.",
  },
  {
    title: "AI Writer",
    description: "Rewrite and refine resume content while keeping your voice.",
  },
];

export default function AIWritingSection() {
  return (
    <section className="bg-[#FFFEF9] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          {/* Editorial AI writing example */}
          <div className="order-2 lg:order-1">
            <div className="border-y border-[#EAE8E0] py-6 sm:py-8">
              <div className="flex items-center justify-between border-b border-[#EAE8E0] pb-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#24231F]">
                  <Sparkles aria-hidden="true" className="h-4 w-4 text-[#24231F]" />
                  AI writing · example
                </div>
                <span className="text-[10px] text-[#777970]">Experience bullet</span>
              </div>

              <div className="pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#777970]">
                  Your notes
                </p>
                <p className="mt-2 bg-[#F7F6F0] p-3 text-xs leading-5 text-[#62645D]">
                  Worked on checkout page, fixed load times, worked with design team.
                </p>

                <div className="my-5 flex items-center gap-2 text-[10px] font-medium text-[#62645D]">
                  <span className="h-px flex-1 bg-[#EAE8E0]" />
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                  Suggested rewrite
                  <span className="h-px flex-1 bg-[#EAE8E0]" />
                </div>

                <div className="border-l-2 border-[#24231F] pl-4 py-1">
                  <p className="text-sm leading-6 text-[#24231F]">
                    Improved checkout experience by refining the React interface and collaborating
                    with design to reduce friction across key purchase steps.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE8E0] pt-3">
                    <span className="flex items-center gap-1.5 text-[10px] text-[#62645D]">
                      <Lightbulb aria-hidden="true" className="h-3.5 w-3.5" />
                      Review and edit before using
                    </span>
                    <span className="text-[9px] text-[#777970]">Example content</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial content */}
          <div className="order-1 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#62645D]">
              AI Writer — built into the resume builder
            </p>

            <h2 className="mt-3 max-w-lg font-serif text-3xl leading-tight text-[#24231F] sm:text-4xl">
              Turn Your Experience Into Stronger Resume Content
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-6 text-[#62645D]">
              Improve your experience descriptions, project details, and professional summary with
              AI assistance. Create clearer, role-relevant content while keeping your resume
              accurate to your actual experience.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-6 text-[#62645D]">
              AI suggestions are a starting point. Review every draft for accuracy, remove
              unsupported claims, and keep details that genuinely reflect your experience.
            </p>

            <ul className="mt-7 divide-y divide-[#EAE8E0] border-y border-[#EAE8E0]">
              {tools.map(tool => (
                <li key={tool.title} className="flex gap-3 py-4">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#24231F]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#24231F]">{tool.title}</h3>
                    <p className="mt-1 text-xs leading-5 text-[#62645D]">{tool.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              href="/ai-writer"
              className="mt-8 inline-flex min-h-11 items-center gap-2 bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3A3933] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24231F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFEF9]"
            >
              Explore AI Writer
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
