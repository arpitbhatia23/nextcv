"use client";

import { useEffect } from "react";
import Link from "next/link";
import safePostHog from "@/shared/utils/posthog";

export default function Error({ error, reset }) {
  useEffect(() => {
    safePostHog.captureException(error);
  }, [error]);

  return (
    <main className="min-h-[70vh] bg-[#FFFEF9] px-5 py-12 text-[#24231F] sm:px-8">
      <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col justify-center">
        {/* Editorial page heading */}
        <header className="mb-8 flex items-center justify-between border-b border-[#DCD9D0] pb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#777970]">
            NextCV / System notice
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A09E95]">
            Error 500
          </span>
        </header>

        {/* Error content */}
        <section className="grid gap-10 border-b border-[#DCD9D0] pb-10 md:grid-cols-[1fr_0.7fr] md:items-center lg:gap-20">
          <div className="max-w-2xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-[#A09E95]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#777970]">
                Page interrupted
              </span>
            </div>

            <h1 className="font-serif text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              We couldn’t load
              <br />
              <span className="text-[#A09E95]">this page.</span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-[#777970] sm:text-base sm:leading-8">
              Something unexpected interrupted this page. Your resume data hasn’t been intentionally
              changed by this error. Try loading the page again.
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
                Reload this page
              </button>

              <Link
                href="/"
                className="inline-flex min-h-12 items-center justify-center border border-[#DCD9D0] px-6 py-3 text-sm text-[#45443E] transition-colors hover:border-[#A09E95] hover:bg-[#F5F3EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777970]"
              >
                Return to homepage
              </Link>
            </div>
          </div>

          {/* Editorial status illustration */}
          <div className="hidden md:block">
            <div className="border-y border-[#DCD9D0] py-8">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#A09E95]">
                  Status report
                </span>
                <span className="font-mono text-[9px] text-[#A09E95]">500 / ERROR</span>
              </div>

              <div className="flex min-h-55 items-center justify-center border border-[#DCD9D0] bg-[#F5F3EC]">
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-20 w-20 items-center justify-center border border-[#DCD9D0] bg-[#FFFEF9]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-10 w-10 text-[#777970]"
                      aria-hidden="true"
                    >
                      <rect
                        x="3"
                        y="4"
                        width="18"
                        height="16"
                        rx="1"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path d="M3 9h18M8 4v5" stroke="currentColor" strokeWidth="1.5" />
                      <path
                        d="M12 13v3m0 1.5v.01"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <p className="mt-5 font-serif text-xl tracking-[-0.02em]">A temporary setback.</p>
                  <p className="mt-2 text-xs text-[#777970]">Your next step is still ahead.</p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-[#777970]">
                If this keeps happening, try returning to the homepage and opening the page again.
              </p>
            </div>
          </div>
        </section>

        {/* Error reference */}
        <div className="flex flex-col gap-2 border-b border-[#DCD9D0] py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#A09E95]">
            {error?.digest ? "Error reference" : "Report status"}
          </p>

          <p className="break-all font-mono text-[10px] text-[#777970]">
            {error?.digest || "The error has been reported to NextCV."}
          </p>
        </div>

        {/* Footer */}
        <footer className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#A09E95]">
            © {new Date().getFullYear()} NextCV
          </p>
          <p className="text-xs text-[#A09E95]">Built for your next career move.</p>
        </footer>
      </div>
    </main>
  );
}
