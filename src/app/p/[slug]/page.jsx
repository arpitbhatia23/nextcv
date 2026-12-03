import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { cache } from "react";
import { getPortfolioBySlug } from "@/modules/portfolio/services/getPortfolio";
import { Sparkles, ArrowLeft, ArrowUpRight } from "lucide-react";
import { createSeoMetadata } from "@/shared/utils/seo";

export const dynamicParams = true;

const getCachedPortfolio = cache(async slug => {
  return getPortfolioBySlug(slug);
});

const PublicPortfolioViewer = dynamic(
  () => import("@/modules/portfolio/components/PublicPortfolioViewer"),
  {
    loading: () => (
      <main className="landing-theme flex min-h-screen items-center justify-center bg-[#FFFEF9] px-5 text-[#171714] sm:px-8">
        <div className="w-full max-w-md">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src="/logos/nextcvlogolight.png"
              alt="NextCV"
              width={26}
              height={26}
              className="object-contain"
            />
            <span className="text-sm font-semibold tracking-tight">NextCV</span>
          </Link>

          <div className="mt-10 border-t border-[#DCD9D0] pt-8">
            <div className="flex items-center gap-3">
              <span className="h-4 w-4 shrink-0 animate-spin rounded-full border border-[#DCD9D0] border-t-[#171714]" />
              <p className="text-sm text-[#66655E]">Preparing portfolio...</p>
            </div>

            <p className="mt-16 text-[10px] font-medium uppercase tracking-[0.16em] text-[#99968D]">
              Professional portfolios · NextCV
            </p>
          </div>
        </div>
      </main>
    ),
  }
);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getCachedPortfolio(slug);

  if (!data?.resume) {
    return {
      title: "Portfolio Unavailable | NextCV",
      description: "This professional portfolio may have been removed or made private.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { resume } = data;
  const candidateName = resume?.name || "Professional";
  const candidateRole = resume?.jobRole || "Professional Portfolio";

  const title = `${candidateName} | ${candidateRole} | NextCV Portfolio`;

  const description =
    `Explore ${candidateName}'s professional portfolio, including ` +
    "work experience, projects, skills, education, certifications, " +
    "and professional background.";

  return createSeoMetadata({
    title,
    description,
    path: `/p/${slug}`,
  });
}

export default async function PublicPortfolioPage({ params }) {
  const { slug } = await params;
  const data = await getCachedPortfolio(slug);

  if (!data?.resume) {
    return (
      <main className="landing-theme flex min-h-screen flex-col bg-[#FFFEF9] text-[#171714]">
        {/* Header */}
        <header className="border-b border-[#DCD9D0]">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="NextCV home">
              <Image
                src="/logos/nextcvlogolight.png"
                alt="NextCV"
                width={26}
                height={26}
                className="object-contain"
              />
              <span className="text-sm font-semibold tracking-tight">NextCV</span>
            </Link>

            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#77766E]">
              Professional portfolios
            </span>
          </div>
        </header>

        {/* Unavailable state */}
        <section className="flex flex-1 items-center px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#99968D]" />
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                  Portfolio unavailable
                </p>
              </div>

              <h1 className="mt-7 font-display text-4xl leading-[1.08] tracking-[-0.04em] text-[#171714] sm:text-5xl lg:text-6xl">
                This portfolio
                <span className="block text-[#77766E]">isn&apos;t available.</span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-[#66655E] sm:text-lg sm:leading-8">
                This link may be incorrect, the portfolio may have been removed, or its owner may
                have made it private.
              </p>

              {/* Actions */}
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/resume-to-portfolio"
                  className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#171714] px-5 py-3 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171714] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFEF9]"
                >
                  Create your portfolio
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/"
                  className="inline-flex min-h-12 items-center justify-center gap-2 px-2 text-sm font-medium text-[#171714] transition-colors hover:text-[#66655E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171714] focus-visible:ring-offset-2"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to NextCV
                </Link>
              </div>
            </div>

            {/* Bottom note */}
            <div className="mt-20 border-t border-[#DCD9D0] pt-5 sm:mt-28">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-[#77766E]">
                  Build a professional presence with NextCV.
                </p>

                <Link
                  href="/resume-to-portfolio"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171714] underline decoration-[#B8B5AC] underline-offset-4 transition-colors hover:decoration-[#171714]"
                >
                  Explore the portfolio builder
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#DCD9D0]">
          <div className="mx-auto flex min-h-14 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
            <span className="text-xs font-semibold text-[#171714]">NextCV</span>
            <span className="text-right text-xs text-[#99968D]">
              Resume, writing and portfolio tools
            </span>
          </div>
        </footer>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFEF9] text-[#171714]">
      <PublicPortfolioViewer resume={data.resume} slug={slug} />
    </main>
  );
}
