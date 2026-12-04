"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, FileText, Upload } from "lucide-react";
import { useState } from "react";
import useResumeStore from "@/store/useResumeStore";
import dynamic from "next/dynamic";

const ImportResume = dynamic(() => import("./ImportResume"));

export default function ResumeStartPage() {
  const router = useRouter();
  const [showImport, setShowImport] = useState(false);

  const createResume = useResumeStore(state => state.createResume);

  const handleCreate = () => {
    createResume("Untitled Resume", {
      currentStep: "template-selection",
    });

    router.push("/dashboard/builder/template-selection");
  };

  if (showImport) {
    return (
      <main className="min-h-screen" style={{ backgroundColor: "#FFFEF9" }}>
        <ImportResume
          onBack={() => setShowImport(false)}
          onImportComplete={resume => {
            if (resume?.data) {
              const title = resume.data?.name ? `${resume.data.name}'s Resume` : "Imported Resume";

              const store = useResumeStore.getState();

              if (typeof store.createResume === "function") {
                store.createResume(title, {
                  formData: resume.data,
                  currentStep: "review",
                });
              } else {
                store.updateForm(resume.data);
              }
            }

            router.push("/dashboard/builder/review");
          }}
        />
      </main>
    );
  }

  return (
    <main
      className="nextcv-sans min-h-screen"
      style={{
        backgroundColor: "#FFFEF9",
        color: "#24231F",
      }}
    >
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-8 sm:px-8 sm:py-12">
        {/* Editorial header */}
        <header
          className="mx-auto w-full max-w-2xl border-b pb-8 text-center"
          style={{ borderColor: "#DCD9D0" }}
        >
          <p
            className="mb-4 text-[10px] font-medium uppercase tracking-[0.18em]"
            style={{ color: "#777970" }}
          >
            Resume builder / Getting started
          </p>

          <h1
            className="font-serif text-4xl font-normal tracking-[-0.035em] sm:text-5xl"
            style={{ color: "#24231F" }}
          >
            How would you like
            <br className="hidden sm:block" /> to begin?
          </h1>

          <p
            className="mx-auto mt-5 max-w-lg text-sm leading-7 sm:text-[15px]"
            style={{ color: "#62645D" }}
          >
            Start with a blank page or bring your existing resume. Either way, you can review and
            refine every detail.
          </p>
        </header>

        {/* Start options */}
        <section className="mx-auto mt-10 grid w-full max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
          {/* Create from scratch */}
          <button
            type="button"
            onClick={handleCreate}
            className="group flex flex-col border-t pt-6 text-left transition-colors duration-200 hover:border-[#24231F]"
            style={{ borderColor: "#DCD9D0" }}
          >
            <div className="flex items-start justify-between">
              <div
                className="flex h-11 w-11 items-center justify-center"
                style={{
                  backgroundColor: "#F5F3EC",
                  color: "#24231F",
                }}
              >
                <FileText size={20} strokeWidth={1.4} />
              </div>

              <span
                className="text-[10px] uppercase tracking-[0.14em]"
                style={{ color: "#777970" }}
              >
                Option 01
              </span>
            </div>

            <div className="mt-7">
              <h2
                className="font-serif text-2xl font-normal tracking-[-0.02em] sm:text-3xl"
                style={{ color: "#24231F" }}
              >
                Start fresh
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-7" style={{ color: "#62645D" }}>
                Build your resume from the beginning. Add your experience, education, skills, and
                projects one section at a time.
              </p>
            </div>

            <div
              className="mt-8 flex items-center gap-2 border-t pt-4 text-sm font-medium"
              style={{
                borderColor: "#EAE8E0",
                color: "#24231F",
              }}
            >
              Create a new resume
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </div>
          </button>

          {/* Import existing resume */}
          <button
            type="button"
            onClick={() => setShowImport(true)}
            className="group flex flex-col border-t pt-6 text-left transition-colors duration-200 hover:border-[#24231F]"
            style={{ borderColor: "#DCD9D0" }}
          >
            <div className="flex items-start justify-between">
              <div
                className="flex h-11 w-11 items-center justify-center"
                style={{
                  backgroundColor: "#F5F3EC",
                  color: "#24231F",
                }}
              >
                <Upload size={20} strokeWidth={1.4} />
              </div>

              <span
                className="text-[10px] uppercase tracking-[0.14em]"
                style={{ color: "#777970" }}
              >
                Option 02
              </span>
            </div>

            <div className="mt-7">
              <h2
                className="font-serif text-2xl font-normal tracking-[-0.02em] sm:text-3xl"
                style={{ color: "#24231F" }}
              >
                Bring your resume
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-7" style={{ color: "#62645D" }}>
                Upload your existing resume and let NextCV transfer your information into the
                builder for you to review and edit.
              </p>
            </div>

            <div
              className="mt-8 flex items-center gap-2 border-t pt-4 text-sm font-medium"
              style={{
                borderColor: "#EAE8E0",
                color: "#24231F",
              }}
            >
              Import an existing resume
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </div>
          </button>
        </section>

        {/* Footer note */}
        <footer className="mx-auto mt-auto w-full max-w-2xl pt-12">
          <div className="border-t pt-5 text-center" style={{ borderColor: "#EAE8E0" }}>
            <p className="text-xs leading-6" style={{ color: "#777970" }}>
              Already have a resume? Import it to save time. You can review and edit every section
              before completing your document.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
