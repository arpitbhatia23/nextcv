"use client";

import { usePathname, useRouter } from "next/navigation";
import { useMemo } from "react";
import {
  FileText,
  User,
  GraduationCap,
  Settings,
  Briefcase,
  Code,
  Award,
  CheckCircle,
  Play,
  Leaf,
} from "lucide-react";
import useResumeStore from "@/store/useResumeStore";
import { useResumeAutoSave } from "@/modules/resume/hooks/useResumeAutoSave";

const stepsConfig = [
  { key: "start", label: "Start", icon: Play },
  { key: "template", label: "Template", icon: FileText },
  { key: "basicInfo", label: "Basic Info", icon: User },
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "skills", label: "Skills", icon: Settings },
  { key: "experience", label: "Experience", icon: Briefcase },
  { key: "projects", label: "Projects", icon: Code },
  { key: "certificate", label: "Certificates", icon: Award },
  { key: "summary", label: "Summary", icon: FileText },
  { key: "review", label: "Review", icon: CheckCircle },
];

const stepEncouragement = {
  start: {
    title: "Your next opportunity starts here.",
    description: "Build a clear, professional resume one step at a time. You’ve got this.",
  },
  template: {
    title: "Choose a design that feels like you.",
    description:
      "Pick a template that presents your strengths clearly. You can focus on your details next.",
  },
  basicInfo: {
    title: "Let recruiters know who you are.",
    description:
      "Add accurate contact details so employers can reach you about the right opportunity.",
  },
  education: {
    title: "Give your learning the spotlight.",
    description:
      "Add your education and qualifications—even projects and coursework can help show your potential.",
  },
  skills: {
    title: "Show the skills you bring to the role.",
    description: "Add relevant technical and professional skills that match the jobs you want.",
  },
  experience: {
    title: "Turn your experience into impact.",
    description: "Focus on what you did, the tools you used, and the results you helped achieve.",
  },
  projects: {
    title: "Let your work speak for you.",
    description:
      "Projects are a great way to demonstrate practical skills, especially early in your career.",
  },
  certificate: {
    title: "Add proof of what you’ve learned.",
    description: "Include relevant certifications and courses that strengthen your application.",
  },
  summary: {
    title: "Bring your professional story together.",
    description:
      "Write a focused summary that connects your strengths with the opportunities you’re targeting.",
  },
  review: {
    title: "You’re close—let’s make it application-ready.",
    description:
      "Review every section, check your details, and make sure your resume reflects your best work.",
  },
};

const FontImports = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&display=swap');

    .font-display {
      font-family: 'Fraunces', serif;
    }

    .font-mono {
      font-family: 'IBM Plex Mono', monospace;
    }
  `}</style>
);

export default function StepNav() {
  const pathname = usePathname();
  const router = useRouter();

  const saveStatus = useResumeStore(state => state.saveStatus);
  const { activeResume } = useResumeAutoSave();

  const currentStep = useMemo(() => {
    if (pathname === "/dashboard/builder" || pathname === "/dashboard/builder/") {
      return 0;
    }

    const builderPath = pathname.replace("/dashboard/builder/", "");

    if (builderPath === "template-selection") return 1;

    const index = stepsConfig.findIndex(step => step.key === builderPath);

    return index >= 0 ? index : 1;
  }, [pathname]);

  const progress = useMemo(() => ((currentStep + 1) / stepsConfig.length) * 100, [currentStep]);

  const currentStepInfo =
    stepEncouragement[stepsConfig[currentStep]?.key] ?? stepEncouragement.start;

  const handleNavigation = index => {
    const step = stepsConfig[index];

    if (!step) return;

    if (step.key === "start") {
      router.push("/dashboard/builder");
      return;
    }

    if (step.key === "template") {
      router.push("/dashboard/builder/template-selection");
      return;
    }

    if (index <= currentStep) {
      router.push(`/dashboard/builder/${step.key}`);
    }
  };

  const saveStatusText =
    saveStatus === "error"
      ? "AUTO-SAVE FAILED"
      : saveStatus === "saving"
        ? "SAVING..."
        : "AUTO-SAVE: SAVED";

  const saveStatusMobile =
    saveStatus === "error" ? "FAILED" : saveStatus === "saving" ? "SAVING" : "SAVED";

  return (
    <div className="sticky top-0 z-40 border-b border-[#EAE8E0] bg-[#FFFEF9]/95 backdrop-blur-sm">
      <FontImports />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex h-14 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <h2 className="font-display whitespace-nowrap text-base font-medium text-[#24231F]">
              Resume Studio
            </h2>

            {activeResume?.title && (
              <>
                <span className="hidden h-px w-5 bg-[#DCD9D0] sm:inline-block" />
                <span className="hidden max-w-45 truncate text-xs text-[#62645D] sm:inline-block">
                  {activeResume.title}
                </span>
              </>
            )}

            <span className="hidden h-px w-5 bg-[#DCD9D0] sm:inline-block" />

            <span className="hidden font-mono text-[10px] tracking-wider text-[#777970] sm:inline-block">
              ATS-OPTIMIZED
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <div
              aria-live="polite"
              className={`flex items-center gap-1.5 font-mono text-[10px] tracking-wider ${
                saveStatus === "error"
                  ? "text-red-700"
                  : saveStatus === "saving"
                    ? "text-[#777970]"
                    : "text-[#62645D]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 ${
                  saveStatus === "error"
                    ? "bg-red-700"
                    : saveStatus === "saving"
                      ? "animate-pulse bg-[#A18A61]"
                      : "bg-[#777970]"
                }`}
              />

              <span className="hidden sm:inline">{saveStatusText}</span>
              <span className="sm:hidden">{saveStatusMobile}</span>
            </div>

            <div className="font-mono text-[10px] tracking-widest text-[#777970]">
              {currentStep + 1}/{stepsConfig.length}
            </div>
          </div>
        </div>

        {/* Progress */}
        <div
          className="h-px overflow-hidden bg-[#EAE8E0]"
          role="progressbar"
          aria-label="Resume completion progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div
            className="h-full origin-left bg-[#24231F] transition-transform duration-300"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        {/* Step navigation */}
        <nav
          aria-label="Resume builder steps"
          className="scrollbar-hide flex items-center gap-1 overflow-x-auto py-3 sm:gap-2"
        >
          {stepsConfig.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            const isAccessible = index <= currentStep;

            return (
              <button
                key={step.key}
                type="button"
                onClick={() => handleNavigation(index)}
                disabled={!isAccessible}
                aria-current={isActive ? "step" : undefined}
                className={`group flex shrink-0 select-none items-center gap-2 border-b px-2.5 py-2 transition-colors duration-200 ${
                  isActive
                    ? "border-[#24231F] text-[#24231F]"
                    : isCompleted
                      ? "border-transparent text-[#62645D] hover:text-[#24231F]"
                      : "cursor-not-allowed border-transparent text-[#B0ADA4]"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center ${
                    isActive ? "text-[#24231F]" : isCompleted ? "text-[#777970]" : "text-[#B0ADA4]"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="h-3.5 w-3.5" />
                  ) : (
                    <Icon className="h-3.5 w-3.5" />
                  )}
                </span>

                <span className="font-sans text-xs tracking-wide">{step.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Editorial encouragement */}
        <div className="flex items-start gap-3 border-t border-[#EAE8E0] py-4 sm:items-center">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-[#EAE8E0] text-[#777970] sm:mt-0">
            <Leaf className="h-4 w-4" />
          </span>

          <div className="min-w-0">
            <p className="font-display text-base font-medium leading-5 text-[#24231F]">
              {currentStepInfo.title}
            </p>

            <p className="mt-1 text-xs leading-5 text-[#62645D] sm:text-[13px]">
              {currentStepInfo.description}
            </p>
          </div>

          <span className="ml-auto hidden shrink-0 font-mono text-[10px] tracking-wider text-[#777970] md:block">
            {Math.round(progress)}% COMPLETE
          </span>
        </div>
      </div>
    </div>
  );
}
