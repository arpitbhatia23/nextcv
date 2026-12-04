"use client";

import React from "react";
import Link from "next/link";
import { Home, ArrowLeft, Search, FileText } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FFFEF9] px-6 py-16 text-[#24231F]">
      {/* Editorial background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-px w-[min(90%,1200px)] -translate-x-1/2 bg-[#DCD9D0]" />
        <div className="absolute left-1/2 top-[18%] h-px w-[min(90%,1200px)] -translate-x-1/2 bg-[#EAE7DE]" />
        <div className="absolute bottom-[18%] left-1/2 h-px w-[min(90%,1200px)] -translate-x-1/2 bg-[#EAE7DE]" />
      </div>

      <div className="relative z-10 w-full max-w-5xl">
        {/* Top label */}
        <header className="mb-16 flex items-center justify-between border-b border-[#DCD9D0] pb-4">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#777970] transition-colors hover:text-[#24231F]"
          >
            <FileText className="h-4 w-4" strokeWidth={1.5} />
            NextCV
          </Link>

          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A09E95]">
            Error / 404
          </span>
        </header>

        {/* Main message */}
        <section className="grid items-center gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
          {/* Number */}
          <div className="relative">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A09E95]">
              Page not found
            </p>

            <h1 className="font-serif text-[clamp(120px,22vw,260px)] leading-[0.75] tracking-[-0.09em] text-[#E5E2D9]">
              404
            </h1>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A09E95]" />
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#A09E95]">
                Lost in the pages
              </span>
            </div>
          </div>

          {/* Copy */}
          <div className="md:pb-4">
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#777970]">
              The page you requested
            </p>

            <h2 className="font-serif text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl">
              This page has
              <br />
              left the story.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#777970]">
              The link may be outdated, the page may have moved, or the address may have been
              entered incorrectly. Let’s help you find your way back.
            </p>

            {/* Actions */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#24231F] px-6 py-3 text-sm text-[#FFFEF9] transition-colors hover:bg-[#45443E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777970]"
              >
                <Home className="h-4 w-4" strokeWidth={1.6} />
                Back to homepage
              </Link>

              <button
                type="button"
                onClick={() => window.history.back()}
                className="inline-flex min-h-12 items-center justify-center gap-3 border border-[#DCD9D0] px-6 py-3 text-sm text-[#45443E] transition-colors hover:border-[#A09E95] hover:bg-[#F5F3EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777970]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
                Go back
              </button>
            </div>
          </div>
        </section>

        {/* Helpful links */}
        <section className="mt-20 border-t border-[#DCD9D0] pt-6">
          <div className="mb-5 flex items-center gap-3">
            <Search className="h-4 w-4 text-[#777970]" strokeWidth={1.5} />
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#777970]">
              Perhaps you were looking for
            </p>
          </div>

          <div className="grid gap-0 sm:grid-cols-2">
            <Link
              href="/ats-resume-checker"
              className="group flex items-center justify-between border-b border-[#DCD9D0] py-4 pr-4 transition-colors hover:bg-[#F5F3EC] sm:border-r sm:border-t"
            >
              <div>
                <p className="font-serif text-lg tracking-[-0.02em]">ATS Resume Checker</p>
                <p className="mt-1 text-xs text-[#777970]">Check your resume for ATS readiness</p>
              </div>
              <span className="font-mono text-xs text-[#A09E95] transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="/templates"
              className="group flex items-center justify-between border-b border-[#DCD9D0] py-4 pr-4 transition-colors hover:bg-[#F5F3EC] sm:border-t sm:pl-6"
            >
              <div>
                <p className="font-serif text-lg tracking-[-0.02em]">Resume Templates</p>
                <p className="mt-1 text-xs text-[#777970]">
                  Find a format for your next application
                </p>
              </div>
              <span className="font-mono text-xs text-[#A09E95] transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 flex flex-col gap-3 border-t border-[#DCD9D0] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#A09E95]">
            NextCV · Your career, in progress
          </p>

          <p className="text-xs text-[#A09E95]">Every next step starts somewhere.</p>
        </footer>
      </div>
    </main>
  );
}
