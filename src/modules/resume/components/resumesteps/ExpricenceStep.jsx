"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Briefcase, Edit2, Trash2, Sparkles, ArrowRight, ArrowLeft } from "lucide-react";

import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";

import { Tips } from "../Tips";
import { useAiGeneration } from "../../hooks/useAiGeneation";
import useResumeStore from "@/store/useResumeStore";
import { useRouter } from "next/navigation";
import posthog from "@/shared/utils/posthog";
import { FontImports } from "../fontImport";

const EMPTY_FORM = {
  companyName: "",
  position: "",
  startDate: "",
  endDate: "",
  work: [],
  tools: [],
  description: "",
};

const inputClass =
  "h-11 rounded-none! border-0 border-b border-[#DCD9D0] bg-transparent! px-0 text-sm shadow-none transition-colors placeholder:text-[#B0ADA4] focus-visible:border-[#24231F] focus-visible:ring-0";

const labelClass = "font-mono text-[10px] tracking-[0.12em] text-[#777970]";

const ExperienceStep = () => {
  const formData = useResumeStore(s => s.formData);
  const updateForm = useResumeStore(s => s.updateForm);
  const router = useRouter();

  const [experienceList, setExperienceList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    posthog.capture("builder_step_viewed", {
      step: "experience",
      step_number: 5,
    });

    router.prefetch("/dashboard/builder/projects");
  }, [router]);

  const form = useForm({
    defaultValues: EMPTY_FORM,
  });

  useEffect(() => {
    setExperienceList(
      (formData?.experience || []).map((experience, index) => ({
        ...experience,
        id: experience.id ?? Date.now() + index,
      }))
    );
  }, [formData?.experience]);

  const onSubmit = values => {
    const currentExperience = formData?.experience || [];

    if (isEditing) {
      const updatedExperience = {
        ...values,
        id: editingId,
      };

      const updatedList = currentExperience.map(experience =>
        experience.id === editingId ? updatedExperience : experience
      );

      setExperienceList(updatedList);
      updateForm({ experience: updatedList });

      setIsEditing(false);
      setEditingId(null);
    } else {
      const newExperience = {
        ...values,
        id: Date.now(),
      };

      const updatedList = [...currentExperience, newExperience];

      setExperienceList(updatedList);
      updateForm({ experience: updatedList });
    }

    form.reset(EMPTY_FORM);
  };

  const handleEdit = experience => {
    const description = Array.isArray(experience.description)
      ? experience.description.join("\n")
      : String(experience.description ?? "");

    form.reset({
      ...EMPTY_FORM,
      ...experience,
      description,
    });

    setIsEditing(true);
    setEditingId(experience.id);
  };

  const handleDelete = id => {
    const updatedList = experienceList.filter(experience => experience.id !== id);

    setExperienceList(updatedList);
    updateForm({ experience: updatedList });

    if (editingId === id) {
      cancelEdit();
    }
  };

  const cancelEdit = () => {
    form.reset(EMPTY_FORM);
    setIsEditing(false);
    setEditingId(null);
  };

  const { handleAiGeneration, isGenerating } = useAiGeneration({
    form,
    type: "experience",
    jobDescription: formData.jobDescription,
  });

  return (
    <div className="bg-[#FFFEF9] py-6 text-[#24231F] md:py-10 px-10">
      <FontImports />

      {/* Section heading */}
      <header className="mb-8 border-b border-[#DCD9D0] pb-6">
        <p className="mb-3 font-mono text-[10px] tracking-[0.16em] text-[#777970]">
          05 / PROFESSIONAL HISTORY
        </p>

        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
            Work experience
          </h2>

          <span className="font-mono text-[10px] tracking-widest text-[#96948B]">OPTIONAL</span>
        </div>

        <p className="mt-3 max-w-xl text-sm leading-6 text-[#777970]">
          Describe where you have worked, what you contributed, and the impact you made. Internships
          and freelance work count, too.
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Experience form */}
        <section id="tour-experience-form">
          <div className="mb-6 flex items-center justify-between border-b border-[#DCD9D0] pb-3">
            <h3 className="font-mono text-[10px] tracking-[0.12em] text-[#777970]">
              {isEditing ? "EDIT ENTRY" : "ADD AN EXPERIENCE"}
            </h3>

            {isEditing && (
              <button
                type="button"
                onClick={cancelEdit}
                className="text-xs text-[#777970] underline underline-offset-4 hover:text-[#24231F]"
              >
                Cancel editing
              </button>
            )}
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="companyName"
                rules={{ required: "Company name is required" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>COMPANY / ORGANIZATION</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Google" {...field} className={inputClass} />
                    </FormControl>
                    <FormMessage className="text-xs text-[#9A5547]" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="position"
                rules={{ required: "Position is required" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>POSITION / ROLE</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Software Developer"
                        {...field}
                        className={inputClass}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-[#9A5547]" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-5">
                <FormField
                  control={form.control}
                  name="startDate"
                  rules={{ required: "Start date is required" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>START DATE</FormLabel>
                      <FormControl>
                        <Input type="month" {...field} className={inputClass} />
                      </FormControl>
                      <FormMessage className="text-xs text-[#9A5547]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="endDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>END DATE</FormLabel>
                      <FormControl>
                        <Input type="month" {...field} className={inputClass} />
                      </FormControl>
                      <FormMessage className="text-xs text-[#9A5547]" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="work"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>
                      RESPONSIBILITIES
                      <span className="ml-2 normal-case tracking-normal text-[#A19E95]">
                        / comma separated
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="UI development, API integration"
                        className={inputClass}
                        value={
                          Array.isArray(field.value) ? field.value.join(", ") : field.value || ""
                        }
                        onChange={event =>
                          field.onChange(
                            event.target.value
                              ? event.target.value.split(",").map(item => item.trim())
                              : []
                          )
                        }
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-[#9A5547]" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="tools"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>
                      TOOLS & TECHNOLOGIES
                      <span className="ml-2 normal-case tracking-normal text-[#A19E95]">
                        / comma separated
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="React, Node.js, Docker"
                        className={inputClass}
                        value={
                          Array.isArray(field.value) ? field.value.join(", ") : field.value || ""
                        }
                        onChange={event =>
                          field.onChange(
                            event.target.value
                              ? event.target.value.split(",").map(item => item.trim())
                              : []
                          )
                        }
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-[#9A5547]" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <FormLabel className={labelClass}>ACHIEVEMENTS & DESCRIPTION</FormLabel>

                      <button
                        type="button"
                        disabled={isGenerating}
                        onClick={handleAiGeneration}
                        id="tour-ai-button"
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.08em] text-[#777970] transition-colors hover:text-[#24231F] disabled:opacity-50"
                      >
                        <Sparkles className="h-3 w-3" />
                        {isGenerating
                          ? "WRITING..."
                          : String(form.watch("description") ?? "").trim()
                            ? "REFINE WITH AI"
                            : "WRITE WITH AI"}
                      </button>
                    </div>

                    <div className="relative">
                      <FormControl>
                        <Textarea
                          placeholder="Describe your contribution, achievements, and measurable results..."
                          rows={5}
                          {...field}
                          className={`min-h-35 resize-y rounded-none! border border-[#DCD9D0] bg-transparent! px-3 py-3 text-sm leading-6 shadow-none placeholder:text-[#B0ADA4] focus-visible:border-[#24231F] focus-visible:ring-0 ${
                            isGenerating ? "opacity-50" : ""
                          }`}
                          disabled={isGenerating}
                        />
                      </FormControl>

                      {isGenerating && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#FFFEF9]/70">
                          <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#777970]">
                            <Sparkles className="h-3 w-3 animate-pulse" />
                            GENERATING DESCRIPTION
                          </span>
                        </div>
                      )}
                    </div>

                    <p className="text-[11px] leading-5 text-[#96948B]">
                      Focus on what you did and why it mattered. Use specific outcomes where
                      possible.
                    </p>

                    <FormMessage className="text-xs text-[#9A5547]" />
                  </FormItem>
                )}
              />

              <div className="flex items-center justify-between gap-4 border-t border-[#EAE8E0] pt-5">
                <p className="text-xs text-[#96948B]">
                  {isEditing
                    ? "Changes will update this entry."
                    : "You can add more than one role."}
                </p>

                <Button
                  type="submit"
                  className="h-11 rounded-none bg-[#24231F] px-5 text-xs font-medium text-[#FFFEF9] shadow-none transition-colors hover:bg-[#3D3B35]"
                >
                  {isEditing ? "Update entry" : "Save entry"}
                </Button>
              </div>
            </form>
          </Form>
        </section>

        {/* Career journey */}
        <section className="lg:pt-1">
          <div id="tour-experience-list" className="mb-8">
            <div className="mb-5 flex items-center justify-between border-b border-[#DCD9D0] pb-3">
              <h3 className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#777970]">
                <Briefcase className="h-3.5 w-3.5" />
                CAREER JOURNEY
              </h3>

              <span className="font-mono text-[10px] text-[#96948B]">
                {String(experienceList.length).padStart(2, "0")} ENTRIES
              </span>
            </div>

            {experienceList.length === 0 ? (
              <div className="py-8">
                <p className="font-display text-2xl text-[#B0ADA4]">Your story starts here.</p>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#96948B]">
                  Add a role, internship, freelance project, or other experience that belongs on
                  your resume.
                </p>
              </div>
            ) : (
              <div>
                {experienceList.map((experience, index) => (
                  <article
                    key={experience.id ?? index}
                    className="group border-b border-[#EAE8E0] py-5 first:pt-0"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="mb-2 font-mono text-[10px] tracking-widest text-[#96948B]">
                          {String(index + 1).padStart(2, "0")}
                        </p>

                        <h4 className="font-display text-xl leading-snug text-[#24231F]">
                          {experience.position || "Untitled position"}
                        </h4>

                        <p className="mt-1 text-sm text-[#777970]">{experience.companyName}</p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          aria-label="Edit experience"
                          onClick={() => handleEdit(experience)}
                          className="p-2 text-[#96948B] transition-colors hover:text-[#24231F]"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          aria-label="Delete experience"
                          onClick={() => handleDelete(experience.id)}
                          className="p-2 text-[#96948B] transition-colors hover:text-[#9A5547]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-3 font-mono text-[10px] tracking-[0.04em] text-[#96948B]">
                      {experience.startDate || "Start date not set"}
                      {" — "}
                      {experience.endDate || "Present"}
                    </p>

                    {experience.description && (
                      <p className="mt-3 line-clamp-3 max-w-xl text-xs leading-6 text-[#777970]">
                        {Array.isArray(experience.description)
                          ? experience.description.join(" ")
                          : experience.description}
                      </p>
                    )}

                    {experience.tools?.length > 0 && (
                      <p className="mt-3 text-[11px] leading-5 text-[#96948B]">
                        {Array.isArray(experience.tools)
                          ? experience.tools.join(" · ")
                          : experience.tools}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>

          <Tips section="experience" />

          {/* Step navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-[#DCD9D0] pt-5">
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard/builder/skills")}
              className="h-10 rounded-none border-[#DCD9D0] bg-transparent px-3 text-xs text-[#5F6059] shadow-none hover:bg-[#F5F3EC] hover:text-[#24231F] md:px-4"
            >
              <ArrowLeft className="mr-2 h-3.5 w-3.5" />
              Previous
            </Button>

            <Button
              onClick={() => {
                posthog.capture("builder_step_complete", {
                  step: "experience",
                  step_number: 5,
                });

                router.push("/dashboard/builder/projects");
              }}
              id="tour-next-button"
              className="h-10 rounded-none bg-[#24231F] px-4 text-xs font-medium text-[#FFFEF9] shadow-none hover:bg-[#3D3B35] md:px-5"
            >
              Projects
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default React.memo(ExperienceStep);
