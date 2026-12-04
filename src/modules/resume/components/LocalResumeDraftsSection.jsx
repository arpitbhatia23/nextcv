"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Clock,
  Edit3,
  FileText,
  Pencil,
  Plus,
  Trash2,
  X,
  CheckCircle2,
} from "lucide-react";

import useResumeStore from "@/store/useResumeStore";
import { getRouteForStep } from "@/modules/resume/hooks/useResumeAutoSave";

const INK = "#24231F";
const MUTED = "#777970";
const FAINT = "#A09E95";
const BORDER = "#DCD9D0";
const PAPER = "#FFFEF9";
const SOFT_PAPER = "#F5F3EC";

export function calculateResumeCompletion(formData = {}) {
  let score = 0;

  if (formData.name?.trim()) score += 15;
  if (formData.email?.trim() || formData.phone_no?.trim()) score += 15;
  if (formData.jobRole?.trim()) score += 10;

  if (Array.isArray(formData.education) && formData.education.length > 0) {
    score += 15;
  }

  if (Array.isArray(formData.skills) && formData.skills.length > 0) {
    score += 15;
  }

  if (
    (Array.isArray(formData.experience) && formData.experience.length > 0) ||
    (Array.isArray(formData.projects) && formData.projects.length > 0)
  ) {
    score += 15;
  }

  if (formData.summary?.trim()) score += 15;

  return Math.min(100, score);
}

function formatLastEdited(isoString) {
  if (!isoString) return "Just now";

  const date = new Date(isoString);

  if (Number.isNaN(date.getTime())) return "Recently";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function LocalResumeDraftsSection({ showCompleted = true }) {
  const router = useRouter();

  const hasHydrated = useResumeStore(s => s._hasHydrated);
  const resumes = useResumeStore(s => s.resumes);
  const activeResumeId = useResumeStore(s => s.activeResumeId);

  const createResume = useResumeStore(s => s.createResume);
  const renameResume = useResumeStore(s => s.renameResume);
  const deleteResume = useResumeStore(s => s.deleteResume);

  const [editingId, setEditingId] = useState(null);
  const [titleInput, setTitleInput] = useState("");

  const { drafts, completed, lastSession } = useMemo(() => {
    const sorted = [...(resumes || [])].sort(
      (a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime()
    );

    const draftList = sorted.filter(resume => resume.status !== "completed");

    const completedList = sorted.filter(resume => resume.status === "completed");

    const active = draftList.find(resume => resume.id === activeResumeId) || draftList[0] || null;

    return {
      drafts: draftList,
      completed: completedList,
      lastSession: active,
    };
  }, [resumes, activeResumeId]);

  const handleCreateNew = () => {
    router.push("/dashboard/builder");
  };

  const handleContinueEditing = id => {
    router.push(`/resume-builder/${id}`);
  };

  const startRename = resume => {
    setEditingId(resume.id);
    setTitleInput(resume.title || "Untitled Resume");
  };

  const saveRename = id => {
    renameResume(id, titleInput.trim() || "Untitled Resume");
    setEditingId(null);
  };

  if (!hasHydrated) return null;

  const visibleResumes = showCompleted ? [...drafts, ...completed] : drafts;

  return (
    <section className="min-w-0 space-y-8">
      {/* Continue editing feature */}
      {lastSession && (
        <div className="relative overflow-hidden border border-[#DCD9D0] bg-[#F5F3EC]">
          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="min-w-0">
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#777970]">
                  PICK UP WHERE YOU LEFT OFF
                </span>
                <span className="h-px w-8 bg-[#DCD9D0]" />
                <span className="font-mono text-[10px] text-[#A09E95]">RECENT</span>
              </div>

              <h3 className="max-w-2xl truncate font-display text-2xl font-medium leading-tight tracking-[-0.03em] text-[#24231F] sm:text-3xl">
                {lastSession.title || "Untitled Resume"}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] tracking-wide text-[#777970]">
                <span>
                  TEMPLATE:{" "}
                  <span className="text-[#24231F]">
                    {lastSession.selectedTemplate || "InfographicLite"}
                  </span>
                </span>

                <span className="text-[#A09E95]">/</span>

                <span>{calculateResumeCompletion(lastSession.formData)}% COMPLETE</span>

                <span className="text-[#A09E95]">/</span>

                <span>EDITED {formatLastEdited(lastSession.updatedAt)}</span>
              </div>

              <div className="mt-5 h-px max-w-md bg-[#DCD9D0]">
                <div
                  className="h-px bg-[#24231F] transition-all duration-300"
                  style={{
                    width: `${calculateResumeCompletion(lastSession.formData)}%`,
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                router.push(
                  getRouteForStep(lastSession.currentStep)
                    ? `/resume-builder/${lastSession.id}`
                    : "/dashboard/builder"
                )
              }
              className="inline-flex h-11 shrink-0 items-center justify-center gap-3 bg-[#24231F] px-5 font-mono text-[10px] tracking-[0.12em] text-[#FFFEF9] transition-colors hover:bg-[#3B3933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24231F]"
            >
              CONTINUE EDITING
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="absolute right-0 top-0 hidden h-full w-1 bg-[#DCD9D0] sm:block" />
        </div>
      )}

      {/* Section heading */}
      <div className="flex flex-wrap items-end justify-between gap-5 border-b border-[#DCD9D0] pb-5">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#777970]">
              YOUR WORKSPACE
            </span>
            <span className="h-px w-8 bg-[#DCD9D0]" />
          </div>

          <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-[#24231F] sm:text-3xl">
            Your resumes
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#777970]">
            Pick up a draft or revisit a finished document.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreateNew}
          className="inline-flex h-10 items-center gap-2 border border-[#24231F] bg-[#24231F] px-4 font-mono text-[10px] tracking-widest text-[#FFFEF9] transition-colors hover:bg-[#3B3933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24231F]"
        >
          <Plus className="h-4 w-4" />
          NEW RESUME
        </button>
      </div>

      {/* Resume counts */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#24231F]">
          DRAFTS <span className="ml-1 text-[#777970]">{drafts.length}</span>
        </span>

        {showCompleted && (
          <>
            <span className="h-3 w-px bg-[#DCD9D0]" />

            <span className="font-mono text-[10px] tracking-[0.12em] text-[#777970]">
              COMPLETED <span className="ml-1 text-[#24231F]">{completed.length}</span>
            </span>
          </>
        )}
      </div>

      {/* Empty state */}
      {visibleResumes.length === 0 ? (
        <div className="border border-dashed border-[#DCD9D0] bg-[#FFFEF9] px-6 py-16 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center border border-[#DCD9D0] text-[#777970]">
            <FileText className="h-5 w-5 stroke-[1.3]" />
          </div>

          <p className="font-display text-xl font-medium text-[#24231F]">
            A blank page, full of possibility.
          </p>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#777970]">
            Your saved resume drafts will appear here. Start a new document to begin building your
            next application.
          </p>

          <button
            type="button"
            onClick={handleCreateNew}
            className="mt-6 inline-flex h-10 items-center gap-2 border border-[#DCD9D0] px-4 font-mono text-[10px] tracking-widest text-[#24231F] transition-colors hover:bg-[#F5F3EC]"
          >
            <Plus className="h-3.5 w-3.5" />
            CREATE YOUR FIRST RESUME
          </button>
        </div>
      ) : (
        <div className="grid min-w-0 grid-cols-1 gap-x-6 gap-y-0 md:grid-cols-2">
          {visibleResumes.map((resume, index) => {
            const completion = calculateResumeCompletion(resume.formData);

            const isCompleted = resume.status === "completed";
            const isRenaming = editingId === resume.id;

            return (
              <article
                key={resume.id}
                className="group flex min-w-0 flex-col justify-between border-b border-[#DCD9D0] py-6 first:pt-0 md:nth-[2n]:pl-4 md:nth-[2n+1]:pr-4 md:nth-[2n]:border-l md:nth-[2n]:border-[#DCD9D0]"
              >
                <div className="min-w-0">
                  {/* Card top metadata */}
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.12em] text-[#A09E95]">
                      RESUME {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`inline-flex items-center gap-2 font-mono text-[9px] tracking-widest ${
                        isCompleted ? "text-[#24231F]" : "text-[#777970]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 ${isCompleted ? "bg-[#24231F]" : "bg-[#A09E95]"}`}
                      />
                      {isCompleted ? "COMPLETED" : "DRAFT"}
                    </span>
                  </div>

                  {/* Title / rename */}
                  {isRenaming ? (
                    <div className="flex min-w-0 items-center gap-2">
                      <input
                        type="text"
                        value={titleInput}
                        onChange={event => setTitleInput(event.target.value)}
                        onKeyDown={event => {
                          if (event.key === "Enter") {
                            saveRename(resume.id);
                          }

                          if (event.key === "Escape") {
                            setEditingId(null);
                          }
                        }}
                        className="h-10 min-w-0 flex-1 border-b border-[#24231F] bg-transparent px-1 font-display text-lg text-[#24231F] outline-none"
                        autoFocus
                      />

                      <button
                        type="button"
                        onClick={() => saveRename(resume.id)}
                        aria-label="Save title"
                        className="flex h-8 w-8 shrink-0 items-center justify-center text-[#24231F] hover:bg-[#F5F3EC]"
                      >
                        <Check className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        aria-label="Cancel rename"
                        className="flex h-8 w-8 shrink-0 items-center justify-center text-[#777970] hover:bg-[#F5F3EC]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex min-w-0 items-start gap-2">
                      <h4 className="min-w-0 flex-1 truncate font-display text-xl font-medium leading-tight tracking-[-0.02em] text-[#24231F]">
                        {resume.title || "Untitled Resume"}
                      </h4>

                      <button
                        type="button"
                        onClick={() => startRename(resume)}
                        aria-label="Rename resume"
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center text-[#A09E95] transition-colors hover:text-[#24231F]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Resume details */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] tracking-wide text-[#777970]">
                    <span className="truncate">{resume.selectedTemplate || "InfographicLite"}</span>

                    <span className="text-[#DCD9D0]">/</span>

                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      {formatLastEdited(resume.updatedAt)}
                    </span>
                  </div>

                  {/* Completion */}
                  <div className="mt-6">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[9px] tracking-[0.14em] text-[#777970]">
                        COMPLETION
                      </span>

                      <span className="font-mono text-[10px] tabular-nums text-[#24231F]">
                        {completion}%
                      </span>
                    </div>

                    <div className="h-0.75 w-full bg-[#EAE8E0]">
                      <div
                        className="h-full bg-[#24231F] transition-all duration-300"
                        style={{ width: `${completion}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card actions */}
                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleContinueEditing(resume.id)}
                    className="inline-flex h-10 items-center gap-2 bg-[#24231F] px-4 font-mono text-[10px] tracking-widest text-[#FFFEF9] transition-colors hover:bg-[#3B3933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24231F]"
                  >
                    {isCompleted ? "EDIT RESUME" : "CONTINUE"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteResume(resume.id)}
                    aria-label={`Delete ${resume.title || "resume"}`}
                    className="inline-flex h-10 items-center gap-2 px-2 font-mono text-[9px] tracking-widest text-[#A09E95] transition-colors hover:text-[#24231F]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    DELETE
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Closing note */}
      {visibleResumes.length > 0 && (
        <div className="flex items-center gap-3 border-t border-[#DCD9D0] pt-5">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#777970]" />

          <p className="font-mono text-[9px] leading-5 tracking-wider text-[#A09E95]">
            YOUR PROGRESS IS SAVED LOCALLY AS YOU WORK
          </p>
        </div>
      )}
    </section>
  );
}
