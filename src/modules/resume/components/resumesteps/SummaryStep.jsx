"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { BrainCircuit, Sparkles, ArrowRight, ArrowLeft, AlignLeft } from "lucide-react";

import { Form, FormField, FormItem, FormControl, FormMessage } from "@/shared/components/ui/form";

import { Textarea } from "@/shared/components/ui/textarea";
import { Button } from "@/shared/components/ui/button";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAiGeneration } from "../../hooks/useAiGeneation";
import { useRouter } from "next/navigation";
import useResumeStore from "@/store/useResumeStore";
import posthog from "@/shared/utils/posthog";
import { FontImports } from "../fontImport";

const schema = z.object({
  summary: z.string().min(20, {
    message: "Summary should be at least 20 characters",
  }),
});

const SummaryStep = () => {
  const formData = useResumeStore(s => s.formData);
  const updateForm = useResumeStore(s => s.updateForm);
  const hasHydrated = useResumeStore(s => s._hasHydrated);
  const activeResumeId = useResumeStore(s => s.activeResumeId);

  const router = useRouter();

  useEffect(() => {
    posthog.capture("builder_step_viewed", {
      step: "summary",
      step_number: 8,
    });

    router.prefetch("/dashboard/builder/review");
  }, [router]);

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      summary: "",
    },
  });

  const watchedSummary = form.watch("summary");

  // Zustand -> React Hook Form after hydration or resume switch
  useEffect(() => {
    if (!hasHydrated) return;

    form.reset({
      summary: formData.summary || "",
    });
  }, [hasHydrated, activeResumeId]);

  // React Hook Form -> Zustand
  useEffect(() => {
    if (!hasHydrated) return;
    if (watchedSummary === undefined) return;

    if (watchedSummary === (useResumeStore.getState().formData?.summary || "")) {
      return;
    }

    updateForm({
      summary: watchedSummary,
    });
  }, [hasHydrated, watchedSummary, updateForm]);

  const { handleAiGeneration, isGenerating } = useAiGeneration({
    type: "summary",
    jobDescription: formData.jobDescription,

    getPayload: () => ({
      jobRole: formData.jobRole,
      skills: formData.skills || [],
      education: formData.education || [],
      experience: formData.experience || [],
      projects: formData.projects || [],
      certificates: formData.certificates || [],
      currentSummary: watchedSummary || "",
      atsKeywords: formData.atsKeywords || "",
    }),

    onSuccess: result => {
      form.setValue("summary", result, {
        shouldDirty: true,
        shouldValidate: true,
      });

      updateForm({
        summary: result,
      });
    },
  });

  if (!hasHydrated) return null;

  const onSubmit = values => {
    updateForm({
      summary: values.summary,
    });

    posthog.capture("builder_step_complete", {
      step: "summary",
      step_number: 8,
    });

    router.push("/dashboard/builder/review");
  };

  return (
    <div className="bg-[#FFFEF9] py-6 text-[#24231F] md:py-10 px-10">
      <FontImports />

      {/* Header */}
      <header className="mb-8 border-b border-[#DCD9D0] pb-6 md:mb-10">
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#777970]">08</span>
          <span className="h-px w-8 bg-[#DCD9D0]" />
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#777970]">
            PROFESSIONAL SUMMARY
          </span>
        </div>

        <h2 className="font-display text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl">
          Tell your professional
          <br className="hidden sm:block" /> story.
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-6 text-[#777970]">
          Write a concise introduction to your experience, strengths, and professional direction.
          You can draft it yourself or use AI as a starting point.
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Summary Editor */}
        <section>
          <div className="mb-6 flex items-center justify-between border-b border-[#DCD9D0] pb-3">
            <h3 className="font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              WRITE YOUR SUMMARY
            </h3>

            <span className="font-mono text-[10px] text-[#A09E95]">
              {watchedSummary?.length || 0} CHARACTERS
            </span>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="summary"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormControl>
                      <div className="relative">
                        <Textarea
                          rows={11}
                          {...field}
                          disabled={isGenerating}
                          className={`min-h-70 resize-y rounded-none border-0 border-b border-[#DCD9D0] bg-transparent px-0 py-4 text-sm leading-7 text-[#24231F] shadow-none placeholder:text-[#A09E95] focus-visible:border-[#24231F] focus-visible:ring-0 md:min-h-80 ${
                            isGenerating ? "opacity-50" : ""
                          }`}
                          placeholder="Describe your professional background, strongest skills, and the value you bring to your next role..."
                        />

                        {isGenerating && (
                          <div className="absolute inset-0 flex items-center justify-center bg-[#FFFEF9]/75 backdrop-blur-[1px]">
                            <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[#777970]">
                              <Sparkles className="h-4 w-4 animate-pulse" />
                              GENERATING SUMMARY
                            </div>
                          </div>
                        )}
                      </div>
                    </FormControl>

                    <FormMessage className="text-xs text-[#9A4B3E]" />
                  </FormItem>
                )}
              />

              <div className="flex flex-col gap-4 border-t border-[#DCD9D0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-xs leading-5 text-[#777970]">
                  Aim for 2–3 concise sentences. Focus on your skills, experience, and relevance to
                  the role.
                </p>

                <Button
                  type="button"
                  disabled={isGenerating}
                  onClick={handleAiGeneration}
                  className="h-11 shrink-0 rounded-none bg-[#24231F] px-5 text-xs font-medium text-[#FFFEF9] shadow-none hover:bg-[#3B3933]"
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  {isGenerating
                    ? "Writing..."
                    : watchedSummary?.trim()
                      ? "Refine with AI"
                      : "Generate with AI"}
                </Button>
              </div>
            </form>
          </Form>

          {/* Writing guidance */}
          <div className="mt-10">
            <div className="mb-4 flex items-center gap-3">
              <AlignLeft className="h-4 w-4 stroke-[1.5] text-[#777970]" />
              <h3 className="font-mono text-[10px] tracking-[0.14em] text-[#777970]">
                A GOOD SUMMARY INCLUDES
              </h3>
            </div>

            <div className="divide-y divide-[#DCD9D0] border-y border-[#DCD9D0]">
              <div className="grid grid-cols-[32px_1fr] gap-4 py-4">
                <span className="font-mono text-[10px] text-[#A09E95]">01</span>
                <p className="text-sm leading-6 text-[#777970]">
                  Your professional identity and the role you are targeting.
                </p>
              </div>

              <div className="grid grid-cols-[32px_1fr] gap-4 py-4">
                <span className="font-mono text-[10px] text-[#A09E95]">02</span>
                <p className="text-sm leading-6 text-[#777970]">
                  Relevant technical skills, experience, or qualifications.
                </p>
              </div>

              <div className="grid grid-cols-[32px_1fr] gap-4 py-4">
                <span className="font-mono text-[10px] text-[#A09E95]">03</span>
                <p className="text-sm leading-6 text-[#777970]">
                  A clear indication of the value you can bring to an employer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Live Preview */}
        <aside className="lg:sticky lg:top-8">
          <div className="mb-6 flex items-center justify-between border-b border-[#DCD9D0] pb-3">
            <h3 className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              <BrainCircuit className="h-4 w-4 stroke-[1.5]" />
              LIVE PREVIEW
            </h3>

            <span className="font-mono text-[10px] text-[#A09E95]">RESUME</span>
          </div>

          <div className="min-h-75 border-y border-[#DCD9D0] py-8 md:min-h-75 md:py-10">
            {watchedSummary?.trim() ? (
              <div>
                <p className="mb-6 font-mono text-[9px] tracking-[0.16em] text-[#A09E95]">
                  PROFESSIONAL PROFILE
                </p>

                <p className="font-display text-lg font-medium leading-8 tracking-[-0.01em] text-[#24231F] md:text-xl md:leading-9">
                  {watchedSummary}
                </p>
              </div>
            ) : (
              <div className="flex min-h-55 flex-col justify-center">
                <AlignLeft className="mb-5 h-7 w-7 stroke-[1.2] text-[#A09E95]" />

                <h4 className="font-display text-xl font-medium">Your introduction starts here.</h4>

                <p className="mt-3 max-w-sm text-sm leading-6 text-[#777970]">
                  As you write, your summary will appear here in a simple resume preview.
                </p>
              </div>
            )}
          </div>

          <div className="mt-5 flex items-start gap-3">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A09E95]" />
            <p className="text-xs leading-5 text-[#777970]">
              Keep the language specific and natural. Avoid generic claims such as “hardworking”
              unless you support them with evidence.
            </p>
          </div>
        </aside>
      </div>

      {/* Step Navigation */}
      <div className="mt-10 flex items-center justify-between border-t border-[#DCD9D0] pt-5 md:mt-14">
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.push("/dashboard/builder/certificate")}
          className="h-10 rounded-none px-0 text-xs font-medium text-[#777970] hover:bg-transparent hover:text-[#24231F]"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>

        <Button
          type="button"
          disabled={isGenerating}
          onClick={form.handleSubmit(onSubmit)}
          className="h-11 rounded-none bg-[#24231F] px-5 text-xs font-medium text-[#FFFEF9] shadow-none hover:bg-[#3B3933]"
        >
          Final review
          <ArrowRight className="ml-3 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default React.memo(SummaryStep);
