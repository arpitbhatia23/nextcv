"use client";

import React, { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import {
  UploadCloud,
  FileText,
  X,
  Loader2,
  AlertCircle,
  Search,
  Sparkles,
  BriefcaseBusiness,
  Shield,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";
import ScoreDisplay from "./ScoreDisplay";
import { motion, AnimatePresence } from "framer-motion";
import safePostHog from "@/shared/utils/posthog";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_JD_LENGTH = 20000;

const buttonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68769D] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

export default function ATSChecker() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);

  const loadingMessages = [
    "Reading machine-extractable text from document...",
    "Scanning section structure, headings, and bullet points...",
    "Detecting contact information and profile handles...",
    "Evaluating action verbs and quantifiable achievements...",
    jobDescription.trim()
      ? "Matching technical keywords against job requirements..."
      : "Assessing ATS readability and content completeness...",
  ];

  useEffect(() => {
    let interval;

    if (analyzing) {
      interval = setInterval(() => {
        setLoadingMessageIndex(prev => (prev + 1) % loadingMessages.length);
      }, 2000);
    } else {
      setLoadingMessageIndex(0);
    }

    return () => clearInterval(interval);
  }, [analyzing, loadingMessages.length]);

  const analyzeFile = async uploadedFile => {
    if (!uploadedFile || analyzing) return;

    setAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      safePostHog?.capture?.("ats_analysis_started", {
        hasJD: Boolean(jobDescription.trim()),
        fileType: uploadedFile.type || (uploadedFile.name.endsWith(".pdf") ? "pdf" : "docx"),
        fileSizeKb: Math.round(uploadedFile.size / 1024),
      });
    } catch {
      // Safe fallback
    }

    try {
      const formData = new FormData();
      formData.append("file", uploadedFile);

      if (jobDescription.trim()) {
        formData.append("jobDescription", jobDescription.trim());
      }

      const res = await fetch("/api/ats-checker/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Failed to analyze resume. Please try again.");
      }

      setResult(data);

      try {
        safePostHog?.capture?.("ats_analysis_completed", {
          score: data.score,
          readabilityScore: data.dimensions?.readability?.score,
          hasJD: Boolean(jobDescription.trim()),
          jdMatchScore: data.dimensions?.jdMatch?.score || null,
        });
      } catch {
        // Safe fallback
      }
    } catch (err) {
      setError(
        err?.message ||
          "Network or server interruption occurred while scanning your resume. Please check your connection and try again."
      );

      try {
        safePostHog?.capture?.("ats_analysis_failed", {
          hasJD: Boolean(jobDescription.trim()),
        });
      } catch {
        // Safe fallback
      }
    } finally {
      setAnalyzing(false);
    }
  };

  const onDrop = useCallback(acceptedFiles => {
    const uploadedFile = acceptedFiles[0];
    if (!uploadedFile) return;

    if (uploadedFile.size > MAX_FILE_SIZE) {
      setError("File size exceeds 5MB limit. Please upload a smaller PDF or DOCX document.");
      return;
    }

    setFile(uploadedFile);
    setError(null);
    setResult(null);

    try {
      safePostHog?.capture?.("ats_file_selected", {
        fileType: uploadedFile.type || (uploadedFile.name.endsWith(".pdf") ? "pdf" : "docx"),
        fileSizeKb: Math.round(uploadedFile.size / 1024),
      });
    } catch {
      // Safe fallback
    }
  }, []);

  const onDropRejected = useCallback(fileRejections => {
    if (fileRejections && fileRejections.length > 0) {
      const rejection = fileRejections[0];
      const errors = rejection.errors || [];

      if (errors.some(e => e.code === "file-too-large")) {
        setError("File size exceeds 5MB limit. Please upload a smaller document.");
      } else {
        setError("Unsupported file format. Please upload a PDF (.pdf) or Word document (.docx).");
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    onDropRejected,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "application/msword": [".doc"],
    },
    maxSize: MAX_FILE_SIZE,
    multiple: false,
    disabled: analyzing,
  });

  const removeFile = e => {
    e?.stopPropagation?.();
    if (analyzing) return;

    setFile(null);
    setResult(null);
    setError(null);
  };

  const handleReset = () => {
    setFile(null);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = () => {
    if (!file) {
      setError("Please upload your resume file first.");
      return;
    }

    if (jobDescription.length > MAX_JD_LENGTH) {
      setError(
        `Job description is too long (maximum ${MAX_JD_LENGTH.toLocaleString()} characters).`
      );
      return;
    }

    analyzeFile(file);
  };

  const formatFileSize = bytes => {
    if (!bytes) return "0 KB";

    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    return `${Math.round(bytes / 1024)} KB`;
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="border border-[#EAE8E0] bg-[#FFFEF9] p-4 sm:p-6 md:p-8">
        {/* Upload Dropzone */}
        {!file ? (
          <div
            {...getRootProps()}
            className={`relative flex h-72 w-full cursor-pointer flex-col items-center justify-center border border-dashed transition-colors duration-200 ${
              isDragActive
                ? "border-[#68769D] bg-[#F0F1F6]"
                : "border-[#D8D8CF] bg-[#FFFEF9] hover:border-[#68769D] hover:bg-[#F5F3EC]"
            }`}
          >
            <input
              id="resume-file-input"
              aria-label="Upload resume file in PDF or DOCX format"
              {...getInputProps()}
            />

            <div className="flex flex-col items-center space-y-4 px-4 text-center">
              <div className="flex h-14 w-14 items-center justify-center border border-[#EAE8E0] bg-[#F5F3EC] text-[#68769D]">
                <UploadCloud className="h-7 w-7" aria-hidden="true" />
              </div>

              <div>
                <p className="text-base font-semibold text-[#24231F] sm:text-lg">
                  {isDragActive
                    ? "Drop your resume file here"
                    : "Drag & drop your resume here, or click to upload"}
                </p>

                <p className="mt-2 max-w-xl text-xs leading-6 text-[#777970] sm:text-sm">
                  Supports PDF & DOCX (Max 5MB) · In-memory analysis · Your file is never saved or
                  shared
                </p>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <span className="border border-[#EAE8E0] bg-[#F5F3EC] px-3 py-1.5 font-mono text-[11px] font-medium text-[#62645D]">
                  PDF
                </span>

                <span className="border border-[#EAE8E0] bg-[#F5F3EC] px-3 py-1.5 font-mono text-[11px] font-medium text-[#62645D]">
                  DOCX
                </span>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Uploaded File */}
            <div className="mb-6 flex items-center justify-between gap-4 border border-[#EAE8E0] bg-[#F5F3EC] p-4">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#EAE8E0] bg-[#FFFEF9] text-[#68769D]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <p className="max-w-50 truncate text-sm font-semibold text-[#24231F] sm:max-w-xs sm:text-base">
                    {file.name}
                  </p>

                  <p className="mt-1 text-xs font-medium text-[#68769D]">
                    {formatFileSize(file.size)}
                  </p>
                </div>
              </div>

              {!analyzing && (
                <button
                  type="button"
                  onClick={removeFile}
                  aria-label="Remove uploaded resume"
                  className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1 px-2 text-xs font-semibold text-[#62645D] transition-colors hover:bg-[#EAE8E0] hover:text-[#24231F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68769D]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Remove</span>
                </button>
              )}
            </div>

            {/* Job Description */}
            {!analyzing && !result && (
              <div className="mb-6 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="job-description"
                    className="flex items-center gap-2 text-sm font-semibold text-[#24231F]"
                  >
                    <BriefcaseBusiness className="h-4 w-4 text-[#68769D]" aria-hidden="true" />
                    Target Job Description
                  </label>

                  <span className="text-xs text-[#777970]">Optional</span>
                </div>

                <textarea
                  id="job-description"
                  value={jobDescription}
                  onChange={e => setJobDescription(e.target.value)}
                  placeholder="Paste the job description or role requirements here to check specific keyword matches, partial matches, and requirement coverage..."
                  rows={7}
                  disabled={analyzing}
                  className="w-full resize-y border border-[#EAE8E0] bg-white px-4 py-3.5 text-sm leading-7 text-[#24231F] placeholder:text-[#999A92] outline-none transition-colors focus:border-[#68769D] focus:ring-2 focus:ring-[#68769D]/10 disabled:opacity-60"
                />

                <div className="flex flex-col justify-between gap-2 text-xs text-[#777970] sm:flex-row sm:items-start">
                  <span className="max-w-xl leading-5">
                    Add a job post to see how your technical skills and responsibilities align with
                    the role.
                  </span>

                  <span
                    className={
                      jobDescription.length > MAX_JD_LENGTH
                        ? "shrink-0 font-semibold text-red-700"
                        : "shrink-0"
                    }
                  >
                    {jobDescription.length.toLocaleString()} / {MAX_JD_LENGTH.toLocaleString()}{" "}
                    chars
                  </span>
                </div>
              </div>
            )}

            {/* Analyze Button */}
            {!analyzing && !result && (
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={analyzing}
                className={`${buttonClass} w-full bg-black text-white hover:bg-[#24231F]`}
              >
                <Search className="h-5 w-5" aria-hidden="true" />
                {jobDescription.trim() ? "Analyze Resume & Job Match" : "Analyze ATS Compatibility"}
                <ArrowRightIcon />
              </button>
            )}
          </>
        )}

        {/* Error Alert */}
        {error && (
          <div className="mt-4 flex flex-col justify-between gap-3 border border-red-200 bg-red-50 p-4 text-xs text-red-800 sm:flex-row sm:items-center sm:text-sm">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
              <p className="font-medium leading-relaxed">{error}</p>
            </div>

            {file && !analyzing && (
              <button
                type="button"
                onClick={handleAnalyze}
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 sm:self-auto"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry Scan
              </button>
            )}
          </div>
        )}

        {/* Loading State */}
        {analyzing && (
          <div className="mx-auto flex max-w-md flex-col items-center justify-center space-y-6 py-12 text-center">
            <div className="relative flex h-16 w-16 items-center justify-center">
              <Loader2 className="absolute inset-0 h-16 w-16 animate-spin text-[#68769D] opacity-30" />
              <div className="flex h-10 w-10 items-center justify-center bg-[#68769D] text-white">
                <Sparkles className="h-5 w-5 animate-pulse" aria-hidden="true" />
              </div>
            </div>

            <div className="w-full space-y-3">
              <p className="text-base font-semibold tracking-tight text-[#24231F] sm:text-lg">
                Analyzing Your Resume
              </p>

              <div className="relative h-1.5 w-full overflow-hidden bg-[#EAE8E0]">
                <motion.div
                  className="absolute h-full bg-[#68769D]"
                  initial={{ left: "-40%", width: "40%" }}
                  animate={{ left: "100%" }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "easeInOut",
                  }}
                />
              </div>

              <div className="flex min-h-10 items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={loadingMessageIndex}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.25 }}
                    className="text-xs font-medium text-[#777970]"
                  >
                    {loadingMessages[loadingMessageIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="text-[11px] text-[#777970]">
                In-memory scan · Text is processed securely and not stored
              </p>
            </div>
          </div>
        )}

        {/* Results */}
        <AnimatePresence>
          {result && !analyzing && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <ScoreDisplay
                score={result.score}
                grade={result.grade}
                summary={result.summary}
                dimensions={result.dimensions}
                recommendations={result.recommendations}
                checks={result.checks}
                keywordGap={result.dimensions?.jdMatch || result.keywordGap}
                onReset={handleReset}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Trust & Privacy Notice */}
      <div className="mt-4 flex flex-col gap-2 px-2 text-xs leading-5 text-[#777970] sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-start gap-1.5">
          <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#68769D]" />
          Zero-retention scan: Your uploaded file is processed in memory and discarded.
        </span>

        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#68769D]" />
          Text-based PDF and DOCX
        </span>
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return (
    <span aria-hidden="true" className="ml-auto">
      →
    </span>
  );
}
