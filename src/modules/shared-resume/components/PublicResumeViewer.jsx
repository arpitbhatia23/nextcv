"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Document, Page, pdfjs } from "react-pdf";
import {
  Download,
  Share2,
  Check,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Briefcase,
  FileCheck,
  ArrowRight,
  Printer,
} from "lucide-react";
import { toast } from "sonner";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

export default function PublicResumeViewer({ resume }) {
  const [pdfUrl, setPdfUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [numPages, setNumPages] = useState(null);
  const [scale, setScale] = useState(1);
  const [copied, setCopied] = useState(false);
  const [containerWidth, setContainerWidth] = useState(800);

  const pdfGenRef = useRef(null);
  const viewerContainerRef = useRef(null);

  useEffect(() => {
    const updateWidth = () => {
      if (!viewerContainerRef.current) return;

      const available = viewerContainerRef.current.clientWidth - 48;
      const optimal = Math.min(Math.max(available, 280), 820);

      setContainerWidth(optimal);
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);

    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    const generate = async () => {
      try {
        setLoading(true);
        setPdfUrl("");
        setNumPages(null);

        const { pdfGenerator } = await import("@/shared/lib/pdfGenerator");

        const pdfGen = new pdfGenerator(resume, resume?.ResumeType, {
          type: "resume",
        });

        pdfGenRef.current = pdfGen;

        const url = await pdfGen.createPdf();

        if (isMounted) {
          setPdfUrl(url);
          setLoading(false);
        }
      } catch (err) {
        console.error("Error generating resume PDF:", err);

        if (isMounted) {
          setLoading(false);
          toast.error("Failed to render resume preview");
        }
      }
    };

    if (resume) {
      generate();
    } else {
      setLoading(false);
    }

    return () => {
      isMounted = false;
      pdfGenRef.current?.cleanUp?.();
    };
  }, [resume]);

  const handleCopyLink = async () => {
    try {
      const url = typeof window !== "undefined" ? window.location.href : "";

      if (!url) return;

      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
      }

      setCopied(true);
      toast.success("Resume link copied to clipboard");

      setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      toast.error("Failed to copy link");
    }
  };

  const handleDownload = async () => {
    if (!pdfGenRef.current || downloading) return;

    try {
      setDownloading(true);
      toast.info("Preparing PDF download...");

      await pdfGenRef.current.downloadPdf();

      toast.success("Download started");
    } catch (err) {
      console.error(err);
      toast.error("Failed to download PDF");
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    if (!pdfUrl) return;

    const printWindow = window.open(pdfUrl, "_blank");

    if (printWindow) {
      printWindow.focus();
      printWindow.print();
    }
  };

  const zoomIn = () => {
    setScale(s => Math.min(Number((s + 0.15).toFixed(2)), 1.6));
  };

  const zoomOut = () => {
    setScale(s => Math.max(Number((s - 0.15).toFixed(2)), 0.65));
  };

  const resetZoom = () => {
    setScale(1);
  };

  const pageWidth = Math.round(containerWidth * scale);

  const buttonBase =
    "inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B806B]/40 disabled:pointer-events-none disabled:opacity-35";

  const iconButton = `${buttonBase} h-9 w-9 border border-[#DEDAD0] bg-[#FFFEF9] text-[#6E695F] hover:bg-[#F5F3EC] hover:text-[#24231F]`;

  return (
    <div className="landing-theme flex min-h-screen flex-col bg-[#FFFEF9] font-sans text-[#24231F] selection:bg-[#DCD5C8] selection:text-[#24231F]">
      {/* Header */}

      <header className="sticky top-0 z-50 border-b border-[#E5E1D8] bg-[#FFFEF9]/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-17 w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Resume identity */}

          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#DCD5C8] bg-[#F5F3EC] font-serif text-base text-[#6E6250]">
              {resume?.name ? resume.name.charAt(0).toUpperCase() : "R"}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-sm font-medium tracking-tight text-[#24231F] sm:text-base">
                  {resume?.name || "Professional"}
                </h1>

                {numPages && (
                  <span className="hidden shrink-0 border border-[#E5E1D8] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#827B70] sm:inline-flex">
                    {numPages} {numPages === 1 ? "page" : "pages"}
                  </span>
                )}
              </div>

              <p className="flex min-w-0 items-center gap-1.5 truncate text-xs text-[#827B70]">
                {resume?.jobRole ? (
                  <>
                    <Briefcase className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{resume.jobRole}</span>
                  </>
                ) : (
                  <span>Professional Resume</span>
                )}
              </p>
            </div>
          </div>

          {/* Toolbar */}

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Zoom controls */}

            <div className="flex items-center border border-[#DEDAD0] bg-[#FFFEF9]">
              <button
                type="button"
                onClick={zoomOut}
                disabled={scale <= 0.65}
                title="Zoom out"
                aria-label="Zoom out"
                className={`${buttonBase} h-8 w-8 text-[#827B70] hover:bg-[#F5F3EC] hover:text-[#24231F]`}
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={resetZoom}
                title="Reset zoom"
                aria-label="Reset zoom"
                className="min-w-12 px-1.5 font-mono text-[10px] tabular-nums text-[#6E695F] hover:text-[#24231F]"
              >
                {Math.round(scale * 100)}%
              </button>

              <button
                type="button"
                onClick={zoomIn}
                disabled={scale >= 1.6}
                title="Zoom in"
                aria-label="Zoom in"
                className={`${buttonBase} h-8 w-8 text-[#827B70] hover:bg-[#F5F3EC] hover:text-[#24231F]`}
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Print */}

            <button
              type="button"
              onClick={handlePrint}
              disabled={!pdfUrl}
              title="Print resume"
              aria-label="Print resume"
              className={`${iconButton} hidden sm:inline-flex`}
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Share */}

            <button
              type="button"
              onClick={handleCopyLink}
              aria-label={copied ? "Resume link copied" : "Share resume"}
              aria-pressed={copied}
              className={`${buttonBase} h-9 gap-1.5 border border-[#DEDAD0] bg-[#FFFEF9] px-3 text-xs font-medium text-[#4D4941] hover:bg-[#F5F3EC]`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#6E6250]" aria-hidden="true" />
                  <span className="hidden sm:inline">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>

            {/* Download */}

            <button
              type="button"
              onClick={handleDownload}
              disabled={!pdfUrl || downloading}
              aria-busy={downloading}
              className={`${buttonBase} h-9 gap-1.5 bg-[#24231F] px-3.5 text-xs font-medium text-[#FFFEF9] hover:bg-[#3A3832] sm:px-4`}
            >
              <Download
                className={`h-3.5 w-3.5 ${downloading ? "animate-bounce" : ""}`}
                aria-hidden="true"
              />

              <span className="hidden sm:inline">
                {downloading ? "Downloading..." : "Download"}
              </span>

              <span className="sm:hidden">{downloading ? "..." : "PDF"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* PDF viewer */}

      <main
        ref={viewerContainerRef}
        className="relative flex flex-1 flex-col items-center overflow-x-auto bg-[#F5F3EC] px-3 py-8 sm:px-6 sm:py-12"
      >
        {/* Editorial viewer label */}

        <div className="relative z-10 mb-6 flex w-full max-w-205 items-center justify-between gap-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8A8377]">
            Resume preview
          </span>

          <span className="font-mono text-[9px] tabular-nums text-[#8A8377]">
            {Math.round(scale * 100)}% zoom
          </span>
        </div>

        {loading ? (
          /* Loading state */

          <div className="relative my-auto flex flex-col items-center gap-5 py-24 text-center">
            <div className="flex h-12  w-12 items-center justify-center border border-[#DEDAD0] bg-[#FFFEF9]">
              <div className="h-6 w-6  rounded-full animate-spin border-2 border-[#8B806B] border-t-transparent" />
            </div>

            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-normal text-[#24231F]">
                Preparing your resume
              </h2>

              <p className="font-mono text-[10px] uppercase tracking-wider text-[#8A8377]">
                Generating preview
              </p>
            </div>
          </div>
        ) : pdfUrl ? (
          /* PDF pages */

          <div className="relative z-10 flex flex-col items-center">
            <Document
              file={pdfUrl}
              onLoadSuccess={({ numPages }) => setNumPages(numPages)}
              loading={
                <div
                  className="flex items-center justify-center border border-[#E5E1D8] bg-white"
                  style={{
                    width: pageWidth,
                    minHeight: Math.round(pageWidth * 1.414),
                  }}
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="h-7 w-7 animate-spin border-2 border-[#8B806B] border-t-transparent" />

                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#8A8377]">
                      Loading document
                    </p>
                  </div>
                </div>
              }
              error={
                <div className="max-w-md border border-[#E5E1D8] bg-[#FFFEF9] p-8 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center border border-[#E5E1D8] bg-[#F5F3EC] text-[#6E6250]">
                    <FileCheck className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h2 className="mt-4 font-serif text-2xl font-normal text-[#24231F]">
                    Preview unavailable
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#827B70]">
                    We couldn&apos;t render this resume preview. Please refresh the page and try
                    again.
                  </p>
                </div>
              }
            >
              {Array.from({
                length: numPages || 1,
              }).map((_, idx) => (
                <div key={idx} className="relative mb-8 last:mb-0 sm:mb-10">
                  {/* Paper */}

                  <div
                    className="relative overflow-hidden border border-[#E5E1D8] bg-white"
                    style={{
                      width: pageWidth,
                    }}
                  >
                    <Page
                      pageNumber={idx + 1}
                      width={pageWidth}
                      className="bg-white"
                      renderAnnotationLayer={false}
                      renderTextLayer={false}
                    />
                  </div>

                  {/* Page number */}

                  {numPages && numPages > 1 && (
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap border border-[#DEDAD0] bg-[#FFFEF9] px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-[#827B70]">
                      Page {idx + 1} / {numPages}
                    </div>
                  )}
                </div>
              ))}
            </Document>
          </div>
        ) : (
          /* Empty state */

          <div className="relative my-auto py-24 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#E5E1D8] bg-[#FFFEF9] text-[#6E6250]">
              <FileCheck className="h-5 w-5" aria-hidden="true" />
            </div>

            <h2 className="mt-5 font-serif text-2xl font-normal text-[#24231F]">
              Resume preview unavailable
            </h2>

            <p className="mt-2 text-sm text-[#827B70]">Please refresh the page and try again.</p>
          </div>
        )}
      </main>

      {/* NextCV footer */}

      <footer className="mt-auto border-t border-[#E5E1D8] bg-[#FFFEF9] px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          {/* Brand */}

          <Link
            href="/ai-resume-builder"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-w-0 items-center gap-3"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#E5E1D8] bg-[#F5F3EC] p-1.5">
              <Image
                src="/logos/nextcvlogo.png"
                alt="NextCV"
                width={22}
                height={22}
                className="object-contain opacity-75"
              />
            </div>

            <div className="hidden min-w-0 sm:block">
              <span className="block text-sm font-medium tracking-tight text-[#24231F] group-hover:text-[#6E6250]">
                NextCV
              </span>

              <span className="block truncate font-mono text-[9px] uppercase tracking-wider text-[#8A8377]">
                Build and refine your resume
              </span>
            </div>
          </Link>

          {/* CTA */}

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden text-xs text-[#827B70] lg:inline">
              Create your own professional resume
            </span>

            <Link
              href="/ai-resume-builder"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 bg-[#24231F] px-3.5 text-xs font-medium text-[#FFFEF9] transition-colors hover:bg-[#3A3832] sm:px-4 sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#DCD5C8]" aria-hidden="true" />

              <span className="hidden xs:inline">Build Your Resume</span>

              <span className="xs:hidden">Build Resume</span>

              <ArrowRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
