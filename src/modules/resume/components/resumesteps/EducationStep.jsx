"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Edit2, Trash2, GraduationCap, Sparkles, ArrowRight, ArrowLeft, Plus } from "lucide-react";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { Button } from "@/shared/components/ui/button";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Tips } from "../Tips";
import { useAiGeneration } from "../../hooks/useAiGeneation";
import useResumeStore from "@/store/useResumeStore";
import { useRouter } from "next/navigation";
import posthog from "@/shared/utils/posthog";
import { FontImports } from "../fontImport";

const inputClass =
  "h-11 rounded-none border-0 border-b transition-colors text-sm placeholder:text-sm placeholder:text-[#AAA79E] focus-visible:ring-0 focus-visible:border-[#24231F]";

const inputStyle = {
  backgroundColor: "transparent",
  borderColor: "#DCD9D0",
  color: "#24231F",
};

const labelClass = "font-mono text-[10px] tracking-[0.14em] text-[#777970]";

const schema = z.object({
  degree: z.string().min(2, { message: "Degree is required" }),
  institution: z.string().min(2, { message: "Institution is required" }),
  startYear: z.string().min(1, { message: "Start date is required" }),
  endYear: z.string().min(1, { message: "End date is required" }),
  grade: z.string().min(1, { message: "Grade is required" }),
  description: z.string().nonempty("Please click 'Generate with AI' to create a description"),
});

const EducationStep = () => {
  const formData = useResumeStore(s => s.formData);
  const updateForm = useResumeStore(s => s.updateForm);

  const [educationList, setEducationList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const router = useRouter();

  useEffect(() => {
    posthog.capture("builder_step_viewed", {
      step: "education",
      step_number: 3,
    });

    router.prefetch("/dashboard/builder/skills");
  }, [router]);

  const EmptyForm = {
    degree: "",
    institution: "",
    startYear: "",
    endYear: "",
    grade: "",
    description: "",
  };

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      ...EmptyForm,
      jobDescription: formData?.jobDescription ?? "",
    },
  });

  useEffect(() => {
    setEducationList(
      (formData?.education || []).map((education, index) => ({
        ...education,
        id: education.id ?? Date.now() + index,
      }))
    );
  }, [formData?.education]);

  const onSubmit = values => {
    if (isEditing) {
      const updatedEducation = {
        ...values,
        id: editingId,
      };

      const updatedList = educationList.map(education =>
        education.id === editingId ? updatedEducation : education
      );

      setEducationList(updatedList);
      updateForm({ education: updatedList });

      setIsEditing(false);
      setEditingId(null);
    } else {
      const newEducation = {
        ...values,
        id: Date.now(),
      };

      const updatedList = [...educationList, newEducation];

      setEducationList(updatedList);
      updateForm({ education: updatedList });
    }

    form.reset(EmptyForm);
  };

  const handleEdit = education => {
    const descriptionValue = Array.isArray(education.description)
      ? education.description.join("\n")
      : String(education.description ?? "");

    form.reset({
      ...EmptyForm,
      ...education,
      description: descriptionValue,
    });

    setIsEditing(true);
    setEditingId(education.id);
  };

  const handleDelete = id => {
    const updatedList = educationList.filter(education => education.id !== id);

    setEducationList(updatedList);
    updateForm({ education: updatedList });

    if (editingId === id) {
      cancelEdit();
    }
  };

  const cancelEdit = () => {
    form.reset(EmptyForm);
    setIsEditing(false);
    setEditingId(null);
  };

  const { handleAiGeneration, isGenerating } = useAiGeneration({
    form,
    type: "education",
  });

  return (
    <div className="bg-[#FFFEF9] py-6 md:py-12">
      <FontImports />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial page heading */}
        <div className="mb-8 border-b border-[#EAE8E0] pb-6 md:mb-10 md:pb-8">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#777970]">03</span>
            <span className="h-px w-8 bg-[#DCD9D0]" />
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              YOUR BACKGROUND
            </span>
          </div>

          <h2 className="font-display text-3xl font-medium tracking-tight text-[#24231F] md:text-4xl">
            Education
            <span className="ml-3 font-display text-xl font-normal italic text-[#AAA79E] md:text-2xl">
              optional
            </span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#777970] md:text-base">
            Add your academic background, qualifications, and achievements.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Education form */}
          <section id="tour-education-form">
            <div className="mb-6 flex items-baseline justify-between border-b border-[#EAE8E0] pb-3">
              <h3 className="font-display text-lg text-[#24231F]">
                {isEditing ? "Edit qualification" : "Add qualification"}
              </h3>

              {isEditing && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="font-mono text-[10px] tracking-widest text-[#777970] transition-colors hover:text-[#24231F]"
                >
                  CANCEL
                </button>
              )}
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7 md:space-y-8">
                <FormField
                  control={form.control}
                  name="degree"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={labelClass}>DEGREE / QUALIFICATION</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. B.Tech Computer Science"
                          {...field}
                          className={inputClass}
                          style={inputStyle}
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-[#B3382C]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="institution"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={labelClass}>INSTITUTION / SCHOOL</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. NIT Delhi"
                          {...field}
                          className={inputClass}
                          style={inputStyle}
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-[#B3382C]" />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="startYear"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className={labelClass}>START DATE</FormLabel>
                        <FormControl>
                          <Input
                            type="month"
                            {...field}
                            className={inputClass}
                            style={inputStyle}
                          />
                        </FormControl>
                        <FormMessage className="text-xs text-[#B3382C]" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="endYear"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className={labelClass}>END DATE</FormLabel>
                        <FormControl>
                          <Input
                            type="month"
                            {...field}
                            className={inputClass}
                            style={inputStyle}
                          />
                        </FormControl>
                        <FormMessage className="text-xs text-[#B3382C]" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="grade"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={labelClass}>GRADE / GPA</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. 8.5 CGPA or 85%"
                          {...field}
                          className={inputClass}
                          style={inputStyle}
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-[#B3382C]" />
                    </FormItem>
                  )}
                />

                {/* AI description */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <FormLabel className={labelClass}>ACHIEVEMENTS & COURSEWORK</FormLabel>

                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-auto rounded-none px-0 py-1 font-mono text-[10px] tracking-widest text-[#777970] hover:bg-transparent hover:text-[#24231F]"
                          disabled={isGenerating}
                          onClick={handleAiGeneration}
                          id="tour-ai-button"
                        >
                          <Sparkles className="mr-2 h-3.5 w-3.5" />
                          {isGenerating
                            ? "WRITING..."
                            : field.value?.trim()
                              ? "REFINE WITH AI"
                              : "GENERATE WITH AI"}
                        </Button>
                      </div>

                      <div className="relative">
                        <FormControl>
                          <Textarea
                            placeholder="Add relevant coursework, academic projects, honors, or achievements..."
                            rows={5}
                            {...field}
                            className="resize-y rounded-none border-0 border-b text-sm leading-6 placeholder:text-sm placeholder:text-[#AAA79E] focus-visible:ring-0 focus-visible:border-[#24231F]"
                            style={inputStyle}
                            disabled={isGenerating}
                          />
                        </FormControl>

                        {isGenerating && (
                          <div className="absolute inset-0 flex items-center justify-center bg-[#FFFEF9]/70 backdrop-blur-[1px]">
                            <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#777970]">
                              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                              GENERATING TEXT
                            </div>
                          </div>
                        )}
                      </div>

                      <p className="text-xs leading-5 text-[#777970]">
                        Focus on relevant coursework, projects, awards, or academic accomplishments.
                        Keep it concise.
                      </p>

                      <FormMessage className="text-xs text-[#B3382C]" />
                    </FormItem>
                  )}
                />

                <div className="border-t border-[#EAE8E0] pt-5">
                  <Button
                    type="submit"
                    className="h-12 w-full rounded-none bg-[#24231F] text-sm font-medium tracking-wide text-[#FFFEF9] shadow-none transition-colors hover:bg-[#3A3933]"
                  >
                    {isEditing ? "Update qualification" : "Save qualification"}
                    <ArrowRight className="ml-3 h-4 w-4" />
                  </Button>
                </div>
              </form>
            </Form>
          </section>

          {/* Academic timeline */}
          <section id="tour-education-list">
            <div className="mb-6 flex items-baseline justify-between border-b border-[#EAE8E0] pb-3">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-4 w-4 text-[#777970]" />
                <h3 className="font-display text-lg text-[#24231F]">Academic timeline</h3>
              </div>

              <span className="font-mono text-[10px] tracking-widest text-[#AAA79E]">
                {String(educationList.length).padStart(2, "0")}
              </span>
            </div>

            {educationList.length === 0 ? (
              <div className="py-12">
                <div className="mb-5 flex h-10 w-10 items-center justify-center border border-dashed border-[#DCD9D0]">
                  <Plus className="h-4 w-4 text-[#AAA79E]" />
                </div>

                <p className="font-display text-xl text-[#24231F]">Your education starts here.</p>

                <p className="mt-2 max-w-sm text-sm leading-6 text-[#777970]">
                  Add a degree, diploma, or school qualification to build your academic timeline.
                </p>
              </div>
            ) : (
              <div className="relative">
                <div className="absolute bottom-3 left-1.24 top-3 w-px bg-[#EAE8E0]" />

                <div className="space-y-8">
                  {educationList.map((education, index) => (
                    <article key={education.id || index} className="group relative pl-7">
                      <span className="absolute left-0 top-1.5 h-2.75 w-2.75 rounded-full border border-[#BDB9AE] bg-[#FFFEF9]" />

                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-[10px] tracking-wider text-[#777970]">
                            {education.startYear || "START"} — {education.endYear || "PRESENT"}
                          </p>

                          <h4 className="mt-2 font-display text-lg font-medium leading-snug text-[#24231F]">
                            {education.degree}
                          </h4>

                          <p className="mt-1 text-sm leading-5 text-[#777970]">
                            {education.institution}
                          </p>

                          {education.grade && (
                            <p className="mt-2 font-mono text-[10px] tracking-wide text-[#AAA79E]">
                              {education.grade}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-1 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
                          <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            aria-label="Edit qualification"
                            className="h-8 w-8 rounded-none text-[#AAA79E] hover:bg-transparent hover:text-[#24231F]"
                            onClick={() => handleEdit(education)}
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>

                          <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            aria-label="Delete qualification"
                            className="h-8 w-8 rounded-none text-[#AAA79E] hover:bg-transparent hover:text-[#B3382C]"
                            onClick={() => handleDelete(education.id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-10 border-t border-[#EAE8E0] pt-6">
              <Tips section="education" />
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#EAE8E0] pt-6">
              <Button
                type="button"
                variant="ghost"
                onClick={() => router.push("/dashboard/builder/basicInfo")}
                className="h-11 rounded-none px-0 text-sm text-[#777970] hover:bg-transparent hover:text-[#24231F]"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>

              <Button
                type="button"
                onClick={() => {
                  posthog.capture("builder_step_complete", {
                    step: "education",
                    step_number: 3,
                  });

                  router.push("/dashboard/builder/skills");
                }}
                className="h-11 rounded-none bg-[#24231F] px-6 text-sm font-medium text-[#FFFEF9] shadow-none transition-colors hover:bg-[#3A3933]"
                id="tour-next-button"
              >
                Continue to skills
                <ArrowRight className="ml-3 h-4 w-4" />
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default React.memo(EducationStep);
