"use client";

import { useEffect } from "react";
import Link from "next/link";
import safePostHog from "@/shared/utils/posthog";
import Logo2 from "@/shared/components/Logo2";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    safePostHog.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="antialiased">
        <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#FFFEF9] text-[#24231F]">
          {/* Header */}
          <header className="flex h-20 items-center justify-between border-b border-[#DCD9D0] px-6 sm:px-10 lg:px-16">
            <Link href="/" className="flex items-center gap-3">
              <Logo2 />
            </Link>

            <Link
              href="/"
              className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#777970] transition-colors hover:text-[#24231F]"
            >
              Back to homepage
            </Link>
          </header>

          {/* Main content */}
          <section className="relative flex flex-1 items-center px-6 py-16 sm:px-10 lg:px-16">
            <div className="mx-auto grid w-full max-w-360 grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
              {/* Error copy */}
              <div className="max-w-2xl">
                <div className="mb-8 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#A09E95]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#777970]">
                    System notice / 500
                  </span>
                </div>

                <h1 className="font-serif text-5xl leading-[1.02] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                  Something went
                  <br />
                  <span className="text-[#A09E95]">off script.</span>
                </h1>

                <p className="mt-7 max-w-lg text-sm leading-7 text-[#777970] sm:text-base sm:leading-8">
                  An unexpected error interrupted this page. Your work is important, and this may
                  only be temporary. Try loading the page again or return to the homepage.
                </p>

                {/* Actions */}
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#24231F] px-6 py-3 text-sm text-[#FFFEF9] transition-colors hover:bg-[#45443E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777970]"
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                      <path
                        d="M20 7v5h-5M4.5 16a8 8 0 0 0 13.7 2.3L20 16M4 12a8 8 0 0 1 13.7-6.3L20 8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Try again
                  </button>

                  <Link
                    href="/"
                    className="inline-flex min-h-12 items-center justify-center border border-[#DCD9D0] px-6 py-3 text-sm text-[#45443E] transition-colors hover:border-[#A09E95] hover:bg-[#F5F3EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777970]"
                  >
                    Go to homepage
                  </Link>
                </div>

                {error?.digest && (
                  <div className="mt-8 border-t border-[#DCD9D0] pt-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#A09E95]">
                      Error reference
                    </p>
                    <p className="mt-1 break-all font-mono text-[11px] text-[#777970]">
                      {error.digest}
                    </p>
                  </div>
                )}
              </div>

              {/* Editorial error illustration */}
              <div className="hidden lg:block">
                <div className="relative border-y border-[#DCD9D0] py-10">
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A09E95]">
                      Unexpected interruption
                    </span>
                    <span className="font-mono text-[10px] text-[#A09E95]">NC / 05</span>
                  </div>

                  <div className="relative flex min-h-80 items-center justify-center border border-[#DCD9D0] bg-[#F5F3EC]">
                    <div className="absolute left-8 top-8 font-mono text-[9px] uppercase tracking-[0.12em] text-[#A09E95]">
                      Connection
                      <br />
                      interrupted
                    </div>

                    <div className="absolute bottom-8 right-8 font-mono text-[9px] uppercase tracking-[0.12em] text-[#A09E95]">
                      Status / 500
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="flex h-28 w-28 items-center justify-center border border-[#DCD9D0] bg-[#FFFEF9]">
                        <svg
                          viewBox="0 0 100 100"
                          fill="none"
                          className="h-16 w-16"
                          aria-hidden="true"
                        >
                          <path
                            d="M50 12 88 80H12L50 12Z"
                            stroke="#777970"
                            strokeWidth="2.5"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M50 36V55"
                            stroke="#777970"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                          <circle cx="50" cy="68" r="2.5" fill="#777970" />
                        </svg>
                      </div>

                      <p className="mt-7 font-serif text-2xl tracking-[-0.03em]">A brief pause.</p>
                      <p className="mt-2 text-xs text-[#777970]">Your next step is still ahead.</p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[#A09E95]" />
                    <p className="max-w-sm text-xs leading-5 text-[#777970]">
                      Refresh the page to attempt recovery. If the problem continues, return later
                      or navigate to another section.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="flex flex-col gap-3 border-t border-[#DCD9D0] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#A09E95]">
              © {new Date().getFullYear()} NextCV · Your career, in progress
            </p>
            <p className="text-xs text-[#A09E95]">Thank you for your patience.</p>
          </footer>
        </main>
      </body>
    </html>
  );
}
