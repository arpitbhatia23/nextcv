"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Edit2, Trash2, Sparkles, ArrowRight, ArrowLeft, Wrench, Plus } from "lucide-react";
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
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Tips } from "../Tips";
import { useAiGeneration } from "../../hooks/useAiGeneation";
import { useRouter } from "next/navigation";
import useResumeStore from "@/store/useResumeStore";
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
  name: z.string().min(2, { message: "Skill name is required" }),
  level: z.string().optional(),
});

const EMPTY_FORM = {
  name: "",
  level: "",
};

const SkillStep = () => {
  const formData = useResumeStore(s => s.formData);
  const updateForm = useResumeStore(s => s.updateForm);

  const [skillList, setSkillList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const router = useRouter();

  useEffect(() => {
    posthog.capture("builder_step_viewed", {
      step: "skill",
      step_number: 4,
    });

    router.prefetch("/dashboard/builder/experience");
  }, [router]);

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: EMPTY_FORM,
  });

  useEffect(() => {
    setSkillList(
      (formData?.skills || []).map((skill, index) => ({
        ...skill,
        id: skill.id ?? Date.now() + index,
      }))
    );
  }, [formData?.skills]);

  const onSubmit = values => {
    const names = values.name
      .split(",")
      .map(name => name.trim())
      .filter(Boolean);

    if (isEditing) {
      const updatedSkill = {
        id: editingId,
        name: names[0],
        level: values.level || "Intermediate",
      };

      const updatedSkills = skillList.map(skill => (skill.id === editingId ? updatedSkill : skill));

      setSkillList(updatedSkills);
      updateForm({ skills: updatedSkills });

      setIsEditing(false);
      setEditingId(null);
    } else {
      const existingNames = new Set(skillList.map(skill => skill.name.toLowerCase()));

      const newSkills = names
        .filter(name => !existingNames.has(name.toLowerCase()))
        .map(name => ({
          id: Date.now() + Math.random(),
          name,
          level: values.level || "Intermediate",
        }));

      const updatedSkills = [...skillList, ...newSkills];

      setSkillList(updatedSkills);
      updateForm({ skills: updatedSkills });

      if (newSkills.length === 0) {
        toast("These skills are already in your list.");
      }
    }

    form.reset(EMPTY_FORM);
  };

  const handleEdit = skill => {
    form.reset({
      name: skill.name ?? "",
      level: skill.level ?? "",
    });

    setIsEditing(true);
    setEditingId(skill.id);
  };

  const handleDelete = id => {
    const updatedSkills = skillList.filter(skill => skill.id !== id);

    setSkillList(updatedSkills);
    updateForm({ skills: updatedSkills });

    if (editingId === id) {
      cancelEdit();
    }
  };

  const cancelEdit = () => {
    form.reset(EMPTY_FORM);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleClearAll = () => {
    if (skillList.length === 0) {
      toast("No skills to clear");
      return;
    }

    toast("Remove all skills?", {
      description: "This action cannot be undone.",
      action: {
        label: "Clear all",
        onClick: () => {
          setSkillList([]);
          updateForm({ skills: [] });
          cancelEdit();
          toast("All skills cleared.");
        },
      },
    });
  };

  const { handleAiGeneration, isGenerating } = useAiGeneration({
    type: "skills",
    jobDescription: formData.jobDescription,
    getPayload: () => ({
      role: formData.jobRole,
    }),
    onSuccess: result => {
      const suggestedSkills = result
        .split("\n")
        .map(skill => skill.trim().replace(/^[-•*]\s*/, ""))
        .filter(Boolean);

      const existingNames = new Set(skillList.map(skill => skill.name.toLowerCase()));

      const newSkills = suggestedSkills
        .filter(skill => !existingNames.has(skill.toLowerCase()))
        .map(name => ({
          id: Date.now() + Math.random(),
          name,
          level: "Intermediate",
        }));

      const updatedSkills = [...skillList, ...newSkills];

      setSkillList(updatedSkills);
      updateForm({ skills: updatedSkills });

      if (newSkills.length === 0) {
        toast("Suggested skills are already in your list.");
      }
    },
  });

  const handleNext = () => {
    if (skillList.length < 4) {
      toast("Please add at least 4 skills to continue.");
      return;
    }

    posthog.capture("builder_step_complete", {
      step: "skill",
      step_number: 4,
    });

    router.push("/dashboard/builder/experience");
  };

  return (
    <div className="bg-[#FFFEF9] py-6 md:py-12">
      <FontImports />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial heading */}
        <div className="mb-8 border-b border-[#EAE8E0] pb-6 md:mb-10 md:pb-8">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#777970]">04</span>
            <span className="h-px w-8 bg-[#DCD9D0]" />
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              YOUR EXPERTISE
            </span>
          </div>

          <h2 className="font-display text-3xl font-medium tracking-tight text-[#24231F] md:text-4xl">
            Skills
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#777970] md:text-base">
            Highlight the tools, technologies, and strengths you bring to the role.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Add skills */}
          <section>
            <div className="mb-6 flex items-baseline justify-between border-b border-[#EAE8E0] pb-3">
              <h3 className="font-display text-lg text-[#24231F]">
                {isEditing ? "Edit skill" : "Add a skill"}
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

            <div className="mb-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs leading-5 text-[#777970]">Need a starting point?</p>

                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleAiGeneration}
                  disabled={isGenerating || skillList.length > 0}
                  className="h-auto rounded-none px-0 py-1 font-mono text-[10px] tracking-widest text-[#777970] hover:bg-transparent hover:text-[#24231F] disabled:opacity-40"
                >
                  <Sparkles className="mr-2 h-3.5 w-3.5" />
                  {isGenerating ? "SUGGESTING..." : "SUGGEST WITH AI"}
                </Button>
              </div>

              {skillList.length > 0 && (
                <p className="mt-1 text-[11px] leading-5 text-[#AAA79E]">
                  AI suggestions are available when your skills list is empty.
                </p>
              )}
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={labelClass}>SKILL NAME</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="React, Node.js, SQL..."
                          {...field}
                          className={inputClass}
                          style={inputStyle}
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-[#B3382C]" />
                      <p className="text-xs leading-5 text-[#AAA79E]">
                        Separate multiple skills with commas.
                      </p>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="level"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={labelClass}>
                        PROFICIENCY
                        <span className="ml-2 font-sans tracking-normal text-[#AAA79E]">
                          optional
                        </span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. Intermediate"
                          {...field}
                          className={inputClass}
                          style={inputStyle}
                        />
                      </FormControl>
                      <p className="text-xs leading-5 text-[#AAA79E]">
                        Use a level you can confidently demonstrate in an interview.
                      </p>
                    </FormItem>
                  )}
                />

                <div className="border-t border-[#EAE8E0] pt-5">
                  <Button
                    type="submit"
                    className="h-12 w-full rounded-none bg-[#24231F] text-sm font-medium tracking-wide text-[#FFFEF9] shadow-none transition-colors hover:bg-[#3A3933]"
                  >
                    {isEditing ? "Update skill" : "Add skill"}
                    <Plus className="ml-3 h-4 w-4" />
                  </Button>
                </div>
              </form>
            </Form>
          </section>

          {/* Skills collection */}
          <section>
            <div className="mb-6 flex items-baseline justify-between border-b border-[#EAE8E0] pb-3">
              <div className="flex items-center gap-3">
                <Wrench className="h-4 w-4 text-[#777970]" />
                <h3 className="font-display text-lg text-[#24231F]">Your skill set</h3>
              </div>

              <span className="font-mono text-[10px] tracking-widest text-[#AAA79E]">
                {String(skillList.length).padStart(2, "0")}
              </span>
            </div>

            {skillList.length === 0 ? (
              <div className="py-12">
                <div className="mb-5 flex h-10 w-10 items-center justify-center border border-dashed border-[#DCD9D0]">
                  <Plus className="h-4 w-4 text-[#AAA79E]" />
                </div>

                <p className="font-display text-xl text-[#24231F]">Your skills will appear here.</p>

                <p className="mt-2 max-w-sm text-sm leading-6 text-[#777970]">
                  Add at least four skills that match the work you want to do. Keep your list
                  relevant and honest.
                </p>
              </div>
            ) : (
              <div className="flex flex-wrap gap-x-7 gap-y-5">
                {skillList.map((skill, index) => (
                  <article
                    key={skill.id}
                    className="group flex min-w-30 max-w-full items-start gap-3 border-b border-[#EAE8E0] pb-3"
                  >
                    <span className="mt-1 font-mono text-[9px] text-[#AAA79E]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h4 className="font-display text-base font-medium text-[#24231F]">
                        {skill.name}
                      </h4>

                      {skill.level && (
                        <p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-[#AAA79E]">
                          {skill.level}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-1 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Edit ${skill.name}`}
                        onClick={() => handleEdit(skill)}
                        className="h-7 w-7 rounded-none text-[#AAA79E] hover:bg-transparent hover:text-[#24231F]"
                      >
                        <Edit2 className="h-3 w-3" />
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${skill.name}`}
                        onClick={() => handleDelete(skill.id)}
                        className="h-7 w-7 rounded-none text-[#AAA79E] hover:bg-transparent hover:text-[#B3382C]"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {skillList.length > 0 && (
              <div className="mt-8 flex items-center justify-between border-t border-[#EAE8E0] pt-4">
                <p className="text-xs leading-5 text-[#777970]">
                  {skillList.length < 4
                    ? `Add ${4 - skillList.length} more to continue.`
                    : "Your skills are ready for your resume."}
                </p>

                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleClearAll}
                  className="h-auto rounded-none px-0 py-1 font-mono text-[10px] tracking-widest text-[#AAA79E] hover:bg-transparent hover:text-[#B3382C]"
                >
                  CLEAR ALL
                </Button>
              </div>
            )}

            <div className="mt-10 border-t border-[#EAE8E0] pt-6">
              <Tips section="skills" />
            </div>

            {/* Step navigation */}
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#EAE8E0] pt-6">
              <Button
                type="button"
                variant="ghost"
                onClick={() => router.push("/dashboard/builder/education")}
                className="h-11 rounded-none px-0 text-sm text-[#777970] hover:bg-transparent hover:text-[#24231F]"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>

              <Button
                type="button"
                onClick={handleNext}
                className="h-11 rounded-none bg-[#24231F] px-6 text-sm font-medium text-[#FFFEF9] shadow-none transition-colors hover:bg-[#3A3933]"
              >
                Continue to experience
                <ArrowRight className="ml-3 h-4 w-4" />
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default React.memo(SkillStep);
