"use client";

import FeedbackModal from "@/modules/feedback/components/FeedbackModal";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { useResumeGen } from "@/modules/resume/hooks/useResumeGen";
import PDFPreview from "./pdfPreview";
import { Check, Download, FileText, LayoutDashboard, Share2, ArrowLeft } from "lucide-react";
import ShareResumeModal from "@/modules/shared-resume/components/ShareResumeModal";
import dynamic from "next/dynamic";
import { getTemplateByName } from "@/modules/resume/services/templateMap";

const SharePortfolioModal = dynamic(
  () => import("@/modules/portfolio/components/SharePortfolioModal")
);

export default function DownloadPageContent({ resumeId, coverLetterId }) {
  const docType = resumeId ? "resume" : "coverLetter";
  const docId = resumeId || coverLetterId;

  const [docData, setDocData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);

  useEffect(() => {
    const fetchDocData = async () => {
      setLoading(true);

      try {
        const endpoint =
          docType === "resume"
            ? `/api/resume/getResumeById/${docId}`
            : `/api/cover-letter/getCoverLetterById/${docId}`;

        const res = await axios.get(endpoint);

        if (res?.data?.success) {
          setDocData(res.data.data);
        } else {
          toast.error(res?.data?.message || "Something went wrong");
        }
      } catch (err) {
        toast.error(err?.response?.data?.message || err?.message || "Something went wrong");
      }

      setLoading(false);
    };

    fetchDocData();
  }, [docId, docType]);

  const pdfDataReady = docType === "resume" ? docData && docData.ResumeType : Boolean(docData);

  const { pdfUrl } = useResumeGen(
    pdfDataReady
      ? {
          formData: docData,
          selectedTemplate: docData?.ResumeType || "classic",
          type: docType === "resume" ? "resume" : "cover-letter",
        }
      : {}
  );

  const handleDownload = () => {
    if (!pdfUrl) return;

    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = docType === "resume" ? "resume.pdf" : "cover-letter.pdf";

    link.click();
  };

  const label = docType === "resume" ? "RESUME" : "COVER LETTER";
  const fileName = docType === "resume" ? "resume.pdf" : "cover-letter.pdf";

  const ticketId = docId ? docId.slice(-8).toUpperCase() : "--------";
  const status = pdfUrl ? "READY" : loading ? "PROCESSING" : "NO FILE";

  const templateTier = docData?.ResumeType
    ? getTemplateByName(docData.ResumeType)?.tier?.toLowerCase()
    : null;

  const isPremiumOrElite = templateTier === "premium" || templateTier === "elite";

  const isElite = templateTier === "elite";

  return (
    <main className="min-h-screen bg-[#FFFEF9] px-4 py-8 text-[#24231F] sm:px-6 sm:py-12 lg:px-10">
      <div className="mx-auto w-full max-w-360">
        {/* Header */}
        <header className="mb-8 border-b border-[#DCD9D0] pb-7 sm:mb-10 sm:pb-9">
          <div className="mb-8 flex items-center justify-between">
            <a
              href="/dashboard"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#777970] transition-colors hover:text-[#24231F]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Dashboard
            </a>

            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A09E95]">
              NEXTCV / DOCUMENT
            </span>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#777970]">
                  {label} · EXPORT
                </span>
                <span className="h-px w-8 bg-[#C9C6BC]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A09E95]">
                  FILE 0{docType === "resume" ? "1" : "2"}
                </span>
              </div>

              <h1 className="font-serif text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                Your document,
                <br className="hidden sm:block" /> ready to go.
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-6 text-[#777970]">
                Review your finished document, then download or share it wherever your next
                opportunity takes you.
              </p>
            </div>

            <div className="flex items-center gap-4 sm:pb-1">
              <div className="text-right">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#A09E95]">
                  Document ID
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-[#777970]">
                  {ticketId}
                </p>
              </div>
              <StatusBadge status={status} />
            </div>
          </div>
        </header>

        {/* Main workspace */}
        <section className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          {/* Preview column */}
          <div className="min-w-0">
            <div className="mb-4 flex items-end justify-between border-b border-[#DCD9D0] pb-3">
              <div>
                <p className="font-serif text-xl tracking-[-0.02em]">Document preview</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[#A09E95]">
                  {fileName}
                </p>
              </div>

              <span className="font-mono text-[10px] uppercase tracking-widest text-[#777970]">
                {status}
              </span>
            </div>

            <div className="border border-[#DCD9D0] bg-[#F5F3EC] p-3 sm:p-6 lg:p-8">
              {loading ? (
                <PreviewLoading />
              ) : pdfUrl ? (
                <div className="flex min-h-140 items-start justify-center overflow-hidden">
                  <PDFPreview pdfUrl={pdfUrl} paid={true} variant="cover-letter" />
                </div>
              ) : (
                <PreviewEmpty />
              )}
            </div>

            <div className="mt-4 flex items-start justify-between gap-4">
              <p className="max-w-md text-[11px] leading-5 text-[#A09E95]">
                Preview may appear slightly different from the downloaded PDF depending on your
                device and viewer.
              </p>
              <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-[#A09E95]">
                PDF / A4
              </span>
            </div>
          </div>

          {/* Actions column */}
          <aside className="min-w-0">
            <div className="border-b border-[#DCD9D0] pb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A09E95]">
                Export desk
              </p>
              <h2 className="mt-2 font-serif text-2xl tracking-[-0.03em]">Take it with you.</h2>
            </div>

            {/* File details */}
            <div className="border-b border-[#DCD9D0] py-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#DCD9D0] bg-[#F5F3EC]">
                  <FileText className="h-4 w-4 text-[#777970]" strokeWidth={1.5} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{fileName}</p>
                  <p className="mt-1 text-xs text-[#777970]">
                    {docType === "resume" ? "Professional resume" : "Cover letter"}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <DetailRow label="File format" value="PDF document" />
                <DetailRow label="Current status" value={status} />

                {docType === "resume" && templateTier && (
                  <DetailRow label="Template" value={docData?.ResumeType || "Standard"} />
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 border-b border-[#DCD9D0] py-5">
              <button
                onClick={handleDownload}
                disabled={!pdfUrl}
                className="flex min-h-12 w-full items-center justify-between bg-[#24231F] px-4 py-3 text-sm text-[#FFFEF9] transition-colors hover:bg-[#45443E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777970] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <span className="flex items-center gap-3">
                  <Download className="h-4 w-4" strokeWidth={1.7} />
                  Download PDF
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#D1CEC4]">
                  ↓
                </span>
              </button>

              {docType === "resume" && isPremiumOrElite && (
                <button
                  onClick={() => setIsShareOpen(true)}
                  disabled={!docData}
                  className="flex min-h-11 w-full items-center justify-between border border-[#DCD9D0] px-4 py-3 text-sm transition-colors hover:border-[#A09E95] hover:bg-[#F5F3EC] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="flex items-center gap-3">
                    <Share2 className="h-4 w-4 text-[#777970]" />
                    Share resume
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#A09E95]">
                    LINK
                  </span>
                </button>
              )}

              {docType === "resume" && isElite && (
                <button
                  onClick={() => setIsPortfolioOpen(true)}
                  disabled={!docData}
                  className="flex min-h-11 w-full items-center justify-between border border-[#DCD9D0] px-4 py-3 text-sm transition-colors hover:border-[#A09E95] hover:bg-[#F5F3EC] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="flex items-center gap-3">
                    <LayoutDashboard className="h-4 w-4 text-[#777970]" />
                    Share portfolio
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#A09E95]">
                    WEB
                  </span>
                </button>
              )}
            </div>

            {/* Note */}
            <div className="py-5">
              <div className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#777970]" strokeWidth={1.7} />
                <div>
                  <p className="text-xs font-medium">Keep a copy close.</p>
                  <p className="mt-1.5 text-[11px] leading-5 text-[#777970]">
                    Save your PDF locally so it is ready whenever you need to send an application.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-2 border-t border-[#DCD9D0] pt-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#A09E95]">
                Prepared with NextCV
              </p>
              <p className="mt-2 text-[11px] leading-5 text-[#777970]">
                A clear document is one small step toward your next chapter.
              </p>
            </div>
          </aside>
        </section>

        {/* Feedback */}
        <footer className="mt-12 border-t border-[#DCD9D0] pt-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#A09E95]">
              NEXTCV · YOUR CAREER, IN PROGRESS
            </p>

            <button
              type="button"
              onClick={() => setIsFeedbackOpen(true)}
              className="w-fit text-xs text-[#777970] underline underline-offset-4 transition-colors hover:text-[#24231F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777970]"
            >
              Have feedback about this document?
            </button>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        resumeId={docId}
      />

      <ShareResumeModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        resume={docData}
      />

      <SharePortfolioModal
        isOpen={isPortfolioOpen}
        onClose={() => setIsPortfolioOpen(false)}
        resume={docData}
      />
    </main>
  );
}

function StatusBadge({ status }) {
  const isReady = status === "READY";

  return (
    <span
      className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
        isReady
          ? "border-[#C7C4B9] bg-[#F5F3EC] text-[#45443E]"
          : "border-[#DCD9D0] bg-[#FFFEF9] text-[#777970]"
      }`}
    >
      <span className={`h-1.5 w-1.5 ${isReady ? "bg-[#777970]" : "bg-[#A09E95]"}`} />
      {status}
    </span>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-xs text-[#777970]">{label}</span>
      <span className="max-w-42.5 truncate text-right font-mono text-[10px] uppercase tracking-[0.04em] text-[#45443E]">
        {value}
      </span>
    </div>
  );
}

function PreviewLoading() {
  return (
    <div className="flex min-h-140 items-center justify-center" role="status" aria-live="polite">
      <div className="text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center border border-[#DCD9D0] bg-[#FFFEF9]">
          <span className="h-5 w-5 animate-spin border-2 border-[#DCD9D0] border-t-[#777970] rounded-full" />
        </div>

        <p className="mt-5 font-serif text-xl">Preparing your document</p>
        <p className="mt-2 text-xs text-[#777970]">This may take a moment.</p>
      </div>
    </div>
  );
}

function PreviewEmpty() {
  return (
    <div className="flex min-h-140 items-center justify-center">
      <div className="text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center border border-[#DCD9D0] bg-[#FFFEF9]">
          <FileText className="h-5 w-5 text-[#A09E95]" strokeWidth={1.5} />
        </div>

        <p className="mt-5 font-serif text-xl">No preview available</p>
        <p className="mt-2 text-xs text-[#777970]">Your document could not be previewed.</p>
      </div>
    </div>
  );
}
