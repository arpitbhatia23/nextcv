"use client";

import { WatermarkLayer } from "@/modules/payment/components/WatermarkLayer";
import React, { useEffect, useRef, useState } from "react";
import { Document, Page } from "react-pdf";

const PDFPreview = ({ pdfUrl, variant = "desktop", paid = false }) => {
  const [numPages, setNumPages] = useState(null);
  const [modalPageWidth, setModalPageWidth] = useState(360);
  const previewContainerRef = useRef(null);

  const isMobile = variant === "mobile";
  const isCoverLetter = variant === "cover-letter";
  const isModal = variant === "modal";

  useEffect(() => {
    if (!isModal || !previewContainerRef.current || typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      const availableWidth = Math.floor(entry.contentRect.width - 44);
      setModalPageWidth(Math.max(180, Math.min(794, availableWidth)));
    });

    observer.observe(previewContainerRef.current);

    return () => observer.disconnect();
  }, [isModal]);

  const pageWidth = isModal ? modalPageWidth : isMobile ? 280 : isCoverLetter ? 420 : 400;

  const containerPadding = isModal
    ? "h-full min-h-0 p-2 sm:p-4"
    : isMobile
      ? "p-4"
      : isCoverLetter
        ? "p-3 sm:p-4"
        : "p-5 sm:p-6 md:p-8";

  return (
    <div
      ref={previewContainerRef}
      className={`
        relative
        flex
        w-full
        justify-center
        overflow-auto
        bg-[#F5F3EC]
        ${containerPadding}
      `}
      onContextMenu={e => e.preventDefault()}
      aria-label={isCoverLetter ? "Cover letter preview" : "Resume preview"}
    >
      {pdfUrl ? (
        <Document
          file={pdfUrl}
          onLoadSuccess={({ numPages }) => setNumPages(numPages)}
          loading={<PDFLoadingState isMobile={isMobile} isCoverLetter={isCoverLetter} />}
          error={<PDFErrorState isMobile={isMobile} isCoverLetter={isCoverLetter} />}
        >
          {/* Pages scroll vertically within a fixed preview viewport. */}
          <div
            className={`
              w-full
              overflow-y-auto
              overflow-x-hidden
              border
              border-[#DCD9D0]
              bg-[#EAE8E0]
              ${
                isModal
                  ? "h-full max-h-full"
                  : isMobile
                    ? "max-h-[65vh]"
                    : isCoverLetter
                      ? "max-h-[72vh]"
                      : "max-h-[75vh]"
              }
            `}
          >
            <div
              className={`
                flex
                w-full
                flex-col
                items-center
                ${isMobile || isCoverLetter ? "gap-3 p-3" : "gap-5 p-4 sm:p-5"}
              `}
            >
              {Array.from({ length: numPages || 0 }).map((_, idx) => (
                <div key={idx} className="relative shrink-0">
                  <div className="overflow-hidden border border-[#E3E0D8] bg-white">
                    <Page
                      pageNumber={idx + 1}
                      width={pageWidth}
                      className="block max-w-full bg-white"
                      renderAnnotationLayer={false}
                      renderTextLayer={false}
                    />
                  </div>

                  {!paid && <WatermarkLayer />}
                </div>
              ))}
            </div>
          </div>
        </Document>
      ) : (
        <PDFEmptyState isMobile={isMobile || isModal} isCoverLetter={isCoverLetter} />
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Loading State                                                              */
/* -------------------------------------------------------------------------- */

const PDFLoadingState = ({ isMobile, isCoverLetter }) => {
  return (
    <div
      className="
        flex
        w-full
        items-center
        justify-center
        bg-[#F5F3EC]
        px-6
        py-12
        sm:px-10
        sm:py-16
      "
      role="status"
      aria-live="polite"
    >
      {isMobile ? (
        <div className="flex items-center gap-3 text-sm text-[#777970]">
          <span
            className="
              h-4
              w-4
              animate-spin
              rounded-full
              border-2
              border-[#DCD9D0]
              border-t-[#24231F]
            "
          />
          <span>Loading preview...</span>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-5 py-4 text-center">
          <span
            className="
              h-6
              w-6
              animate-spin
              rounded-full
              border-2
              border-[#DCD9D0]
              border-t-[#24231F]
            "
          />

          <div>
            <p className="font-display text-xl font-medium tracking-tight text-[#24231F]">
              Rendering preview
            </p>

            <p className="mt-2 text-sm leading-relaxed text-[#777970]">
              {isCoverLetter ? "Preparing your cover letter..." : "Preparing your resume..."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Empty State                                                                */
/* -------------------------------------------------------------------------- */

const PDFEmptyState = ({ isMobile, isCoverLetter }) => {
  return (
    <div
      className={`
        flex
        items-center
        justify-center
        border
        border-[#DCD9D0]
        bg-[#FFFEF9]
        text-center
        ${
          isMobile
            ? "min-h-60 w-full"
            : isCoverLetter
              ? "min-h-145 w-105 max-w-full"
              : "min-h-175 w-100 max-w-full"
        }
      `}
      role="status"
      aria-live="polite"
    >
      <div className="px-6 py-10">
        <div className="mx-auto mb-5 h-px w-10 bg-[#B9B5AA]" />

        <p className="font-display text-xl font-medium tracking-tight text-[#24231F]">
          {isCoverLetter ? "Loading cover letter preview" : "Loading resume preview"}
        </p>

        <p className="mt-2 text-sm leading-relaxed text-[#777970]">Please wait a moment...</p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Error State                                                                */
/* -------------------------------------------------------------------------- */

const PDFErrorState = ({ isMobile, isCoverLetter }) => {
  return (
    <div
      className="
        flex
        min-h-60
        w-full
        items-center
        justify-center
        border
        border-[#DCD9D0]
        bg-[#FFFEF9]
        p-6
        text-center
      "
      role="alert"
    >
      <div className="max-w-sm">
        <p className="mb-4 font-display text-xl font-medium tracking-tight text-[#24231F]">
          Unable to load preview
        </p>

        <div className="mx-auto mb-4 h-px w-10 bg-[#B9B5AA]" />

        <p className="text-sm leading-relaxed text-[#777970]">
          {isCoverLetter
            ? "The cover letter preview could not be rendered."
            : "The resume preview could not be rendered."}
        </p>
      </div>
    </div>
  );
};

export default PDFPreview;
