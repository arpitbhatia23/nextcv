"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Loader2, Upload, X } from "lucide-react";

export default function ResumeImport({ onBack, onImportComplete }) {
  const inputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [isParsing, setIsParsing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleFileChange = event => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    setError("");
    setSuccess(false);

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setFile(null);
      setError("Please choose a PDF or DOCX resume.");
      event.target.value = "";
      return;
    }

    const maxSize = 10 * 1024 * 1024;

    if (selectedFile.size > maxSize) {
      setFile(null);
      setError("Your resume must be smaller than 10 MB.");
      event.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const handleImport = async () => {
    if (!file) {
      setError("Please choose your resume first.");
      return;
    }

    setIsParsing(true);
    setError("");
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/resume/import", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "We couldn't read your resume. Please try again.");
      }

      setSuccess(true);
      onImportComplete(data.resume);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong while reading your resume."
      );
    } finally {
      setIsParsing(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setSuccess(false);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <main
      className="nextcv-sans min-h-screen"
      style={{
        backgroundColor: "#FFFEF9",
        color: "#24231F",
      }}
    >
      <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-12">
        {/* Back navigation */}
        <button
          type="button"
          onClick={onBack}
          className="group mb-10 inline-flex items-center gap-2 text-sm transition-colors hover:text-[#24231F]"
          style={{ color: "#777970" }}
        >
          <ArrowLeft
            size={15}
            strokeWidth={1.5}
            className="transition-transform group-hover:-translate-x-0.5"
          />
          Back to start
        </button>

        {/* Editorial heading */}
        <header className="mb-9 border-b pb-8" style={{ borderColor: "#DCD9D0" }}>
          <p
            className="mb-4 text-[10px] font-medium uppercase tracking-[0.18em]"
            style={{ color: "#777970" }}
          >
            Resume builder / Import
          </p>

          <h1
            className="max-w-2xl font-serif text-4xl font-normal tracking-[-0.035em] sm:text-5xl"
            style={{ color: "#24231F" }}
          >
            Bring your resume
            <br className="hidden sm:block" /> to NextCV.
          </h1>

          <p
            className="mt-5 max-w-xl text-sm leading-7 sm:text-[15px]"
            style={{ color: "#62645D" }}
          >
            Upload your existing resume. We&apos;ll organize your information into the builder so
            you can review, refine, and make it your own.
          </p>
        </header>

        {/* Upload section */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <p
              className="text-[10px] font-medium uppercase tracking-[0.15em]"
              style={{ color: "#777970" }}
            >
              Your document
            </p>

            <p className="text-xs" style={{ color: "#777970" }}>
              PDF or DOCX · Up to 10 MB
            </p>
          </div>

          <div
            className="border"
            style={{
              borderColor: "#DCD9D0",
              backgroundColor: "#FFFEF9",
            }}
          >
            {!file ? (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="group flex min-h-64 w-full flex-col items-center justify-center border border-dashed px-6 py-10 text-center transition-colors hover:bg-[#F5F3EC]"
                style={{ borderColor: "#DCD9D0" }}
              >
                <div
                  className="flex h-12 w-12 items-center justify-center"
                  style={{
                    backgroundColor: "#F5F3EC",
                    color: "#24231F",
                  }}
                >
                  <Upload size={21} strokeWidth={1.4} />
                </div>

                <h2 className="mt-6 font-serif text-2xl font-normal" style={{ color: "#24231F" }}>
                  Select your resume
                </h2>

                <p className="mt-2 text-sm leading-6" style={{ color: "#62645D" }}>
                  Choose a file from your computer to get started.
                </p>

                <span
                  className="mt-6 inline-flex items-center gap-2 border px-5 py-3 text-sm font-medium transition-colors group-hover:border-[#24231F]"
                  style={{
                    borderColor: "#DCD9D0",
                    color: "#24231F",
                    backgroundColor: "#FFFEF9",
                  }}
                >
                  Choose file
                  <ArrowRight size={15} strokeWidth={1.5} />
                </span>
              </button>
            ) : (
              <div className="p-5 sm:p-7">
                {/* Selected file */}
                <div
                  className="flex items-center justify-between gap-4 border-b pb-5"
                  style={{ borderColor: "#EAE8E0" }}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center"
                      style={{
                        backgroundColor: "#F5F3EC",
                        color: "#24231F",
                      }}
                    >
                      <FileText size={20} strokeWidth={1.4} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium" style={{ color: "#24231F" }}>
                        {file.name}
                      </p>

                      <p className="mt-1 text-xs" style={{ color: "#777970" }}>
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>

                  {!isParsing && (
                    <button
                      type="button"
                      onClick={removeFile}
                      className="shrink-0 p-2 transition-colors hover:text-[#24231F]"
                      style={{ color: "#777970" }}
                      aria-label="Remove resume"
                    >
                      <X size={17} strokeWidth={1.5} />
                    </button>
                  )}
                </div>

                {/* Ready state */}
                {!isParsing && !success && (
                  <div className="py-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        size={17}
                        strokeWidth={1.5}
                        className="mt-0.5 shrink-0"
                        style={{ color: "#62645D" }}
                      />

                      <div>
                        <p className="text-sm font-medium" style={{ color: "#24231F" }}>
                          Ready to import
                        </p>

                        <p className="mt-1 text-sm leading-6" style={{ color: "#62645D" }}>
                          NextCV will extract your resume details and place them into the relevant
                          sections. You can edit everything afterward.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Parsing state */}
                {isParsing && (
                  <div className="py-5">
                    <div className="flex items-start gap-3">
                      <Loader2
                        size={17}
                        strokeWidth={1.5}
                        className="mt-0.5 shrink-0 animate-spin"
                        style={{ color: "#62645D" }}
                      />

                      <div>
                        <p className="text-sm font-medium" style={{ color: "#24231F" }}>
                          Reading your resume
                        </p>

                        <p className="mt-1 text-sm leading-6" style={{ color: "#62645D" }}>
                          Organizing your information for the NextCV builder. This may take a
                          moment.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Success state */}
                {success && (
                  <div className="py-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        size={17}
                        strokeWidth={1.5}
                        className="mt-0.5 shrink-0"
                        style={{ color: "#24231F" }}
                      />

                      <div>
                        <p className="text-sm font-medium" style={{ color: "#24231F" }}>
                          Import complete
                        </p>

                        <p className="mt-1 text-sm leading-6" style={{ color: "#62645D" }}>
                          Your information has been added to the builder. You can review and edit it
                          before finishing your resume.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Continue action */}
                {!success && (
                  <button
                    type="button"
                    disabled={isParsing}
                    onClick={handleImport}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 px-6 text-sm font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
                    style={{
                      backgroundColor: "#24231F",
                      color: "#FFFEF9",
                    }}
                  >
                    {isParsing ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Reading resume...
                      </>
                    ) : (
                      <>
                        Continue with this resume
                        <ArrowRight size={16} strokeWidth={1.5} />
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* File input */}
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Error message */}
          {error && (
            <div
              role="alert"
              className="mt-4 border px-4 py-3 text-sm leading-6"
              style={{
                borderColor: "#D8BDB5",
                backgroundColor: "#FBF5F2",
                color: "#8B4538",
              }}
            >
              {error}
            </div>
          )}
        </section>

        {/* Footer note */}
        <footer className="mt-8 border-t pt-5" style={{ borderColor: "#EAE8E0" }}>
          <p
            className="mx-auto max-w-xl text-center text-xs leading-6"
            style={{ color: "#777970" }}
          >
            Your original file won&apos;t be changed. Imported information can be reviewed and
            edited before you download your finished resume.
          </p>
        </footer>
      </div>
    </main>
  );
}
