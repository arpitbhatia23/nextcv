"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Clock3,
  FileText,
  FileUp,
  UploadCloud,
  X,
  Loader2,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import axios from "axios";
import Link from "next/link";
import { toast } from "sonner";
import PDFPreview from "@/modules/resume/components/pdfPreview";
import { formatDate } from "@/shared/utils/datefromater";
import { Button } from "@/shared/components/ui/button";
import { useCoupon } from "@/modules/payment/hooks/useCoupon";
import { useDraft } from "@/modules/cover-letter/Hook/useDraft";
import { usePayment } from "@/modules/cover-letter/Hook/usePayment";
import RedirectToPayment from "@/modules/payment/components/redirectToPayment";

const ORIGINAL_AMOUNT = 79;

const FontImports = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap');
    .nextcv-serif { font-family: 'Source Serif 4', Georgia, serif; }
    .nextcv-sans { font-family: 'Inter', system-ui, sans-serif; }
  `}</style>
);

const SectionLabel = ({ children }) => (
  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8A877D]">{children}</p>
);

const FieldLabel = ({ children, aside }) => (
  <div className="mb-2 flex items-center justify-between gap-3">
    <span className="text-xs font-medium text-[#3B3A34]">{children}</span>
    {aside && <span className="text-[10px] text-[#969389]">{aside}</span>}
  </div>
);

const EditorialButton = ({ active, children, ...props }) => (
  <button
    type="button"
    {...props}
    className={`border px-3 py-2 text-xs transition-colors ${
      active
        ? "border-[#24231F] bg-[#24231F] text-[#FFFEF9]"
        : "border-[#E3E0D8] bg-transparent text-[#62645D] hover:border-[#BEBBB1] hover:text-[#24231F]"
    } ${props.className || ""}`}
  >
    {children}
  </button>
);

export default function CoverLetterBuilderPage() {
  const [selectedResume, setSelectedResume] = useState(null);
  const [resumeSource, setResumeSource] = useState("saved");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadedResume, setUploadedResume] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Medium");
  const [company, setCompany] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resumes, setResumes] = useState([]);
  const [resumesLoading, setResumesLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [coverLetter, setCoverLetter] = useState(null);
  const [pdfurl, setPdfurl] = useState();
  const [amount, setAmount] = useState(ORIGINAL_AMOUNT);
  const [couponCode, setCouponCode] = useState("");
  const [applied, setApplied] = useState(false);
  const [discount, setDiscount] = useState(null);
  const [isSubmit, setIsSubmit] = useState(false);
  const [draftId, setDraftId] = useState(null);

  const resume = useMemo(
    () => resumes.find(item => item?.resumedata?._id === selectedResume),
    [resumes, selectedResume]
  );

  const activeResume = resumeSource === "saved" ? resume?.resumedata : uploadedResume;

  const isCompanyMissing = !company.trim();
  const isResumeMissing = !activeResume;
  const canGenerate = !isResumeMissing && !isCompanyMissing && !isGenerating;

  const { handleCoupon, removeCoupon } = useCoupon({
    setIsSubmit,
    originalAmount: ORIGINAL_AMOUNT,
    setAmount,
    setCouponCode,
    setApplied,
    setDiscount,
  });

  useEffect(() => {
    let cancelled = false;

    const fetchResumes = async () => {
      setResumesLoading(true);

      try {
        const response = await axios.get("/api/resume/getAllResume");
        const paidResumes = response?.data?.data?.paid;

        if (!cancelled) {
          const list = Array.isArray(paidResumes) ? paidResumes : [];

          setResumes(list);
          setSelectedResume(
            current => current || list.find(item => item?.resumedata?._id)?.resumedata?._id || null
          );
          setResumeSource("saved");
        }
      } catch (error) {
        console.error("Failed to load resumes:", error);

        if (!cancelled) {
          setResumes([]);
          toast.error("Unable to load your resumes. Please try again.");
        }
      } finally {
        if (!cancelled) setResumesLoading(false);
      }
    };

    void fetchResumes();

    return () => {
      cancelled = true;
    };
  }, []);

  const coverletterData = useMemo(
    () => ({
      jobRole: activeResume?.jobRole,
      skills: activeResume?.skills,
      experience: activeResume?.experience,
      jobDescription: jobDescription.trim(),
      tone,
      length,
      company: company.trim(),
      name: activeResume?.name,
      experince: activeResume?.experience,
    }),
    [activeResume, company, jobDescription, length, tone]
  );

  const Generate_coverLetter = async () => {
    if (isGenerating) return;

    if (isResumeMissing) {
      toast.error("Select a resume before generating your cover letter.");
      return;
    }

    if (isCompanyMissing) {
      toast.error("Company name is required.");
      return;
    }

    setIsGenerating(true);

    try {
      const response = await axios.post("/api/cover-letter/gen", {
        data: coverletterData,
      });

      const responseData = response?.data?.data;

      if (!responseData) {
        throw new Error("The API returned no cover-letter data.");
      }

      const generatedData =
        typeof responseData === "string" ? JSON.parse(responseData) : responseData;

      const letterData = {
        ...generatedData,
        productType: "cover-letter",
      };

      setCoverLetter(letterData);

      const { pdfGenerator } = await import("@/shared/lib/pdfGenerator");

      const generator = new pdfGenerator(generatedData, "classic", {
        type: "cover-letter",
      });

      const generatedPdfUrl = await generator.createPdf();
      setPdfurl(generatedPdfUrl);
    } catch (error) {
      console.error("Failed to generate cover letter:", error);
      toast.error("Could not generate the cover letter. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const { handelPayment, isPaymentSubmit, isRedirecting } = usePayment({
    couponCode,
    coverLetter,
    draftId,
  });

  const { handleSaveDraft, isdraftSubmit } = useDraft({
    data: coverLetter,
    setDraftId,
  });

  const uploadResume = async () => {
    if (!uploadedFile) return;

    if (uploadedFile.size > 5 * 1024 * 1024) {
      toast.error("File size exceeds the 5 MB limit.");
      setUploadedFile(null);
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", uploadedFile);

      const response = await axios.post("/api/resume/import", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const parsedResume = response?.data?.resume?.data ?? response?.data?.resume.data;

      if (!parsedResume) {
        throw new Error("The import API did not return a parsed resume.");
      }

      setUploadedResume(parsedResume);
      setResumeSource("uploaded");
      setSelectedResume(null);

      toast.success("Resume uploaded and parsed.");
    } catch (error) {
      console.error("Failed to upload resume:", error);
      toast.error("Failed to upload or parse the resume. Please try again.");
    } finally {
      setUploading(false);
      setUploadedFile(null);
    }
  };

  const toneOptions = ["Professional", "Confident", "Friendly"];
  const lengthOptions = ["Short", "Medium", "Detailed"];

  return (
    <>
      <div className="nextcv-sans min-h-screen bg-[#FFFEF9] text-[#24231F]">
        <FontImports />

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
          {/* Page heading */}
          <header className="mb-8">
            <div className="flex flex-col gap-5 border-b border-[#EAE8E0] pb-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionLabel>NextCV / Career tools</SectionLabel>

                <h1 className="nextcv-serif mt-3 text-4xl font-medium tracking-[-0.035em] sm:text-5xl">
                  Write a cover letter
                  <span className="text-[#A5A196]">.</span>
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#777970] sm:text-[15px]">
                  Create a thoughtful, tailored letter using your resume and the role you are
                  applying for.
                </p>
              </div>

              <Link
                href="my-cover-letter"
                className="inline-flex h-10 items-center gap-2 border-b border-[#C9C6BC] text-sm text-[#62645D] transition hover:border-[#24231F] hover:text-[#24231F]"
              >
                My letters <ArrowRight size={14} />
              </Link>
            </div>
          </header>

          {/* Three-column editorial workflow */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-7">
            {/* Step 01: Resume */}
            <section className="lg:col-span-3">
              <div className="mb-4 border-b border-[#EAE8E0] pb-3">
                <SectionLabel>01 / Your background</SectionLabel>
                <h2 className="nextcv-serif mt-2 text-2xl font-medium tracking-tight">
                  Choose a resume
                </h2>
                <p className="mt-2 text-xs leading-5 text-[#777970]">
                  Start with the experience you want to highlight.
                </p>
              </div>

              <div className="mb-4 flex border-b border-[#EAE8E0]">
                <button
                  type="button"
                  onClick={() => setResumeSource("saved")}
                  className={`flex-1 border-b-2 py-3 text-xs transition ${
                    resumeSource === "saved"
                      ? "border-[#24231F] font-medium text-[#24231F]"
                      : "border-transparent text-[#8A877D] hover:text-[#24231F]"
                  }`}
                >
                  My resumes
                </button>

                <button
                  type="button"
                  onClick={() => setResumeSource("uploaded")}
                  className={`flex-1 border-b-2 py-3 text-xs transition ${
                    resumeSource === "uploaded"
                      ? "border-[#24231F] font-medium text-[#24231F]"
                      : "border-transparent text-[#8A877D] hover:text-[#24231F]"
                  }`}
                >
                  Upload resume
                </button>
              </div>

              {isResumeMissing && !resumesLoading && (
                <p className="mb-3 text-[10px] uppercase tracking-wider text-[#9B625A]">
                  Resume required
                </p>
              )}

              {resumeSource === "saved" ? (
                <div className="max-h-128 overflow-auto">
                  {resumesLoading ? (
                    <div className="divide-y divide-[#EAE8E0]">
                      {Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="animate-pulse py-5">
                          <div className="h-3 w-2/3 bg-[#EAE8E0]" />
                          <div className="mt-3 h-2 w-1/2 bg-[#F1F0EB]" />
                        </div>
                      ))}
                    </div>
                  ) : resumes.length ? (
                    <div className="divide-y divide-[#EAE8E0]">
                      {resumes.map(item => {
                        const id = item?.resumedata?._id;
                        const active = Boolean(id && id === selectedResume);

                        return (
                          <button
                            key={id ?? item?.resumedata?.name}
                            type="button"
                            onClick={() => id && setSelectedResume(id)}
                            className={`group w-full py-4 text-left transition ${
                              active ? "text-[#24231F]" : "text-[#62645D] hover:text-[#24231F]"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <FileText
                                size={17}
                                strokeWidth={1.5}
                                className={`mt-0.5 shrink-0 ${
                                  active ? "text-[#24231F]" : "text-[#A5A196]"
                                }`}
                              />

                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <h3 className="truncate text-sm font-medium">
                                    {item?.resumedata?.name || "Untitled resume"}
                                  </h3>

                                  {active ? (
                                    <Check size={14} className="shrink-0 text-[#62645D]" />
                                  ) : (
                                    <ChevronRight
                                      size={14}
                                      className="shrink-0 text-[#B8B4AA] opacity-0 transition group-hover:opacity-100"
                                    />
                                  )}
                                </div>

                                <p className="mt-1 truncate text-xs text-[#777970]">
                                  {item?.resumedata?.jobRole || "Professional resume"}
                                </p>

                                <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[#969389]">
                                  <Clock3 size={11} />
                                  {item?.resumedata?.updatedAt
                                    ? formatDate(item.resumedata.updatedAt)
                                    : "Saved resume"}
                                </div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="py-8">
                      <FileText size={22} strokeWidth={1.4} className="mb-4 text-[#A5A196]" />

                      <h3 className="nextcv-serif text-xl font-medium">No paid resumes yet</h3>

                      <p className="mt-2 text-xs leading-5 text-[#777970]">
                        Create and unlock a resume first to use it here.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <input
                    id="cover-letter-resume-upload"
                    type="file"
                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    disabled={uploading}
                    onChange={event => setUploadedFile(event.target.files?.[0] ?? null)}
                    className="sr-only"
                  />

                  <label
                    htmlFor="cover-letter-resume-upload"
                    className={`flex cursor-pointer flex-col items-start border border-dashed px-4 py-6 text-left transition ${
                      uploading
                        ? "cursor-not-allowed border-[#EAE8E0] opacity-60"
                        : "border-[#D1CEC4] hover:border-[#8F8B80] hover:bg-[#F5F3EC]/50"
                    }`}
                  >
                    <UploadCloud size={21} strokeWidth={1.5} className="mb-4 text-[#777970]" />

                    <span className="text-sm font-medium">
                      {uploadedFile ? "Choose another file" : "Select a resume file"}
                    </span>

                    <span className="mt-2 text-xs leading-5 text-[#777970]">
                      Click to browse your device
                    </span>

                    <span className="mt-4 border border-[#EAE8E0] px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#777970]">
                      PDF or DOCX · Up to 5 MB
                    </span>
                  </label>

                  {uploadedFile && (
                    <div className="flex items-center gap-3 border-b border-[#EAE8E0] py-3">
                      <FileUp size={17} className="shrink-0 text-[#777970]" />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium">{uploadedFile.name}</p>
                        <p className="mt-1 text-[10px] text-[#969389]">
                          {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB · Ready to import
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-label="Remove selected file"
                        disabled={uploading}
                        onClick={() => setUploadedFile(null)}
                        className="p-1 text-[#8A877D] transition hover:text-[#24231F]"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  )}

                  {uploadedFile && (
                    <Button
                      disabled={uploading}
                      onClick={uploadResume}
                      className="h-10 w-full rounded-none bg-[#24231F] text-xs font-medium text-[#FFFEF9] hover:bg-[#3A3933]"
                    >
                      {uploading ? (
                        <>
                          <Loader2 size={14} className="mr-2 animate-spin" />
                          Importing resume…
                        </>
                      ) : (
                        <>
                          <FileUp size={14} className="mr-2" />
                          Upload and use resume
                        </>
                      )}
                    </Button>
                  )}

                  {uploadedResume && (
                    <div className="border-t border-[#EAE8E0] py-4">
                      <div className="flex items-start gap-3">
                        <Check size={16} className="mt-0.5 shrink-0 text-[#62645D]" />

                        <div className="min-w-0">
                          <p className="text-xs font-medium">Imported resume ready</p>

                          <p className="mt-1 truncate text-xs text-[#777970]">
                            {uploadedResume?.name || "Unnamed resume"}
                          </p>

                          <p className="mt-1 text-xs leading-5 text-[#777970]">
                            {uploadedResume?.jobRole ||
                              "Review the extracted details before generating."}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <p className="text-xs leading-5 text-[#777970]">
                    Your file is parsed to extract resume details. Verify the imported information
                    before creating your letter.
                  </p>

                  <button
                    type="button"
                    onClick={() => setResumeSource("saved")}
                    className="border-b border-[#D1CEC4] pb-1 text-xs text-[#62645D] transition hover:border-[#24231F] hover:text-[#24231F]"
                  >
                    ← Use a saved NextCV resume
                  </button>
                </div>
              )}
            </section>

            {/* Step 02: Job details */}
            <section className="lg:col-span-4">
              <div className="mb-4 border-b border-[#EAE8E0] pb-3">
                <SectionLabel>02 / The opportunity</SectionLabel>

                <h2 className="nextcv-serif mt-2 text-2xl font-medium tracking-tight">
                  Add job details
                </h2>

                <p className="mt-2 text-xs leading-5 text-[#777970]">
                  Give the letter a clear destination and purpose.
                </p>
              </div>

              <div className="space-y-5">
                <label className="block">
                  <FieldLabel>Company name</FieldLabel>

                  <input
                    value={company}
                    onChange={event => setCompany(event.target.value)}
                    placeholder="e.g. Google, TCS, Deloitte"
                    disabled={isGenerating}
                    className={`h-11 w-full border-b bg-transparent px-0 text-sm outline-none transition placeholder:text-[#B0ADA3] focus:border-[#24231F] ${
                      isCompanyMissing ? "border-[#D8C5C2]" : "border-[#DCD9D0]"
                    }`}
                  />
                </label>

                <label className="block">
                  <FieldLabel aside="Recommended">Job description</FieldLabel>

                  <textarea
                    value={jobDescription}
                    onChange={event => setJobDescription(event.target.value)}
                    rows={7}
                    placeholder="Paste the job description here. NextCV will tailor your letter around the role…"
                    disabled={isGenerating}
                    className="w-full resize-y border border-[#EAE8E0] bg-transparent px-3 py-3 text-sm leading-6 outline-none transition placeholder:text-[#B0ADA3] focus:border-[#B8B4AA]"
                  />
                </label>
              </div>

              <div className="mt-6 space-y-5 border-t border-[#EAE8E0] pt-5">
                <div>
                  <FieldLabel>Tone</FieldLabel>

                  <div className="flex flex-wrap gap-2">
                    {toneOptions.map(item => (
                      <EditorialButton
                        key={item}
                        active={tone === item}
                        onClick={() => setTone(item)}
                        disabled={isGenerating}
                      >
                        {item}
                      </EditorialButton>
                    ))}
                  </div>
                </div>

                <div>
                  <FieldLabel>Length</FieldLabel>

                  <div className="flex flex-wrap gap-2">
                    {lengthOptions.map(item => (
                      <EditorialButton
                        key={item}
                        active={length === item}
                        onClick={() => setLength(item)}
                        disabled={isGenerating}
                      >
                        {item}
                      </EditorialButton>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#EAE8E0] pt-4">
                <div className="flex items-start gap-3">
                  <WandSparkles
                    size={16}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-[#777970]"
                  />

                  <div>
                    <p className="text-xs font-medium">AI tailoring</p>

                    <p className="mt-1 text-xs leading-5 text-[#777970]">
                      Your resume, company, tone, length and job description help shape a more
                      relevant application letter.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                onClick={Generate_coverLetter}
                disabled={!canGenerate}
                title={
                  isResumeMissing
                    ? "Select a resume first"
                    : isCompanyMissing
                      ? "Enter a company name first"
                      : undefined
                }
                className="mt-6 h-11 w-full rounded-none bg-[#24231F] text-sm font-medium text-[#FFFEF9] hover:bg-[#3A3933] disabled:bg-[#D9D6CD]"
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={15} className="mr-2 animate-spin" />
                    Generating…
                  </>
                ) : (
                  <>
                    <Sparkles size={15} className="mr-2" />
                    Generate cover letter
                  </>
                )}
              </Button>

              {(isResumeMissing || isCompanyMissing) && (
                <p className="mt-3 text-center text-[10px] uppercase tracking-wider text-[#9B625A]">
                  {isResumeMissing && isCompanyMissing
                    ? "Select a resume and enter a company"
                    : isResumeMissing
                      ? "Select a resume to continue"
                      : "Enter a company to continue"}
                </p>
              )}
            </section>

            {/* Step 03: Preview and payment */}
            <section className="lg:col-span-5">
              <div className="mb-4 border-b border-[#EAE8E0] pb-3">
                <SectionLabel>03 / The finished letter</SectionLabel>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <h2 className="nextcv-serif text-2xl font-medium tracking-tight">
                    Preview & finish
                  </h2>

                  {pdfurl && (
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#62645D]">
                      <Check size={12} />
                      Ready
                    </span>
                  )}
                </div>
              </div>

              {isGenerating ? (
                <div className="flex min-h-152 flex-col items-center justify-center border border-[#EAE8E0] bg-[#F5F3EC] px-8 py-12 text-center">
                  <Loader2
                    size={22}
                    strokeWidth={1.4}
                    className="mb-5 animate-spin text-[#777970]"
                  />

                  <h3 className="nextcv-serif text-2xl font-medium">Crafting your letter</h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-[#777970]">
                    NextCV is tailoring your application to the role. This usually takes a few
                    seconds.
                  </p>

                  <div className="mt-6 h-px w-36 overflow-hidden bg-[#DCD9D0]">
                    <div className="h-full w-1/2 animate-pulse bg-[#777970]" />
                  </div>
                </div>
              ) : pdfurl ? (
                <div className="border border-[#EAE8E0] bg-[#F5F3EC] p-2 sm:p-3">
                  <PDFPreview variant="cover-letter" pdfUrl={pdfurl} />

                  <div className="mt-4 space-y-3 bg-[#FFFEF9] p-3 sm:p-4">
                    {!applied ? (
                      <div className="flex gap-2">
                        <input
                          value={couponCode}
                          onChange={event => setCouponCode(event.target.value.toUpperCase())}
                          placeholder="Coupon code"
                          className="h-10 min-w-0 flex-1 border-b border-[#DCD9D0] bg-transparent px-2 text-sm uppercase outline-none transition placeholder:text-[#B0ADA3] focus:border-[#24231F]"
                        />

                        <Button
                          disabled={!couponCode.trim() || isSubmit}
                          onClick={() => handleCoupon(couponCode)}
                          className="h-10 rounded-none bg-[#24231F] px-4 text-xs font-medium text-[#FFFEF9] hover:bg-[#3A3933]"
                        >
                          {isSubmit ? "Applying…" : "Apply"}
                        </Button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between border-b border-[#EAE8E0] py-3 text-xs">
                        <span className="flex items-center gap-2 text-[#62645D]">
                          <Check size={14} />
                          Coupon applied
                          {discount != null ? ` · ${discount}% off` : ""}
                        </span>

                        <button
                          type="button"
                          className="text-[#777970] underline underline-offset-4 transition hover:text-[#24231F]"
                          onClick={removeCoupon}
                        >
                          Remove
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant="outline"
                        onClick={handleSaveDraft}
                        disabled={isdraftSubmit}
                        className="h-10 rounded-none border-[#D1CEC4] bg-transparent text-xs font-medium text-[#24231F] hover:bg-[#F5F3EC]"
                      >
                        {isdraftSubmit ? "Saving…" : "Save draft"}
                      </Button>

                      <Button
                        onClick={handelPayment}
                        disabled={isPaymentSubmit || isRedirecting}
                        className="h-10 rounded-none bg-[#24231F] text-xs font-medium text-[#FFFEF9] hover:bg-[#3A3933]"
                      >
                        {isPaymentSubmit ? "Processing…" : `Pay ₹${amount}`}
                      </Button>
                    </div>

                    <p className="text-center text-[10px] text-[#969389]">
                      One-time payment · No subscription
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex min-h-152 items-center justify-center border border-dashed border-[#DCD9D0] bg-[#F5F3EC] px-8 text-center">
                  <div className="max-w-sm">
                    <FileText size={26} strokeWidth={1.3} className="mx-auto mb-5 text-[#A5A196]" />

                    <h3 className="nextcv-serif text-2xl font-medium">Your preview starts here</h3>

                    <p className="mt-3 text-sm leading-6 text-[#777970]">
                      Choose a resume, add the company and generate your cover letter to see the
                      finished document here.
                    </p>
                  </div>
                </div>
              )}
            </section>
          </div>

          <footer className="mt-8 flex flex-col gap-2 border-t border-[#EAE8E0] pt-5 text-[10px] text-[#969389] sm:flex-row sm:items-center sm:justify-between">
            <p>NextCV · AI-powered career tools for job seekers.</p>
            <p>Build once. Apply with confidence.</p>
          </footer>
        </main>
      </div>

      {isRedirecting && <RedirectToPayment />}
    </>
  );
}
