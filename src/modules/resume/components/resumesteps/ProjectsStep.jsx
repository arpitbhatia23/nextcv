"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Edit2, Trash2, FolderKanban, Sparkles, ArrowRight, ArrowLeft } from "lucide-react";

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

import { Tips } from "../Tips";
import { useAiGeneration } from "../../hooks/useAiGeneation";
import useResumeStore from "@/store/useResumeStore";
import { useRouter } from "next/navigation";
import posthog from "@/shared/utils/posthog";
import { FontImports } from "../fontImport";

const EMPTY_FORM = {
  title: "",
  roleOrType: "",
  organization: "",
  date: "",
  technologiesOrTopics: "",
  link: "",
  description: "",
  features: "",
};

const inputClass =
  "h-11 rounded-none! border-0 border-b border-[#DCD9D0] bg-transparent! px-0 text-sm shadow-none transition-colors placeholder:text-[#B0ADA4] focus-visible:border-[#24231F] focus-visible:ring-0";

const labelClass = "font-mono text-[10px] tracking-[0.12em] text-[#777970]";

const ProjectsStep = () => {
  const formData = useResumeStore(s => s.formData);
  const updateForm = useResumeStore(s => s.updateForm);
  const router = useRouter();

  const [projectList, setProjectList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    posthog.capture("builder_step_viewed", {
      step: "project",
      step_number: 6,
    });

    router.prefetch("/dashboard/builder/certificate");
  }, [router]);

  const form = useForm({
    defaultValues: EMPTY_FORM,
  });

  useEffect(() => {
    setProjectList(
      (formData?.projects || []).map((project, index) => ({
        ...project,
        id: project.id ?? Date.now() + index,
      }))
    );
  }, [formData?.projects]);

  const onSubmit = values => {
    const currentProjects = formData?.projects || [];

    if (isEditing) {
      const updatedProject = {
        ...values,
        id: editingId,
      };

      const updatedList = currentProjects.map(project =>
        project.id === editingId ? updatedProject : project
      );

      setProjectList(updatedList);
      updateForm({ projects: updatedList });

      setIsEditing(false);
      setEditingId(null);
    } else {
      const newProject = {
        ...values,
        id: Date.now(),
      };

      const updatedList = [...currentProjects, newProject];

      setProjectList(updatedList);
      updateForm({ projects: updatedList });
    }

    form.reset(EMPTY_FORM);
  };

  const handleEdit = project => {
    const description = Array.isArray(project.description)
      ? project.description.join("\n")
      : String(project.description ?? "");

    form.reset({
      ...EMPTY_FORM,
      ...project,
      description,
    });

    setIsEditing(true);
    setEditingId(project.id);
  };

  const handleDelete = id => {
    const updatedList = projectList.filter(project => project.id !== id);

    setProjectList(updatedList);
    updateForm({ projects: updatedList });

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
    type: "project",
    form,
    jobDescription: formData.jobDescription,
  });

  return (
    <div className="bg-[#FFFEF9] py-6 text-[#24231F] md:py-10 px-10">
      <FontImports />

      {/* Section heading */}
      <header className="mb-8 border-b border-[#DCD9D0] pb-6">
        <p className="mb-3 font-mono text-[10px] tracking-[0.16em] text-[#777970]">
          06 / SELECTED WORK
        </p>

        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">Projects</h2>

          <span className="font-mono text-[10px] tracking-widest text-[#96948B]">OPTIONAL</span>
        </div>

        <p className="mt-3 max-w-xl text-sm leading-6 text-[#777970]">
          Show the work that demonstrates your abilities. Personal projects, portfolio pieces,
          research, and technical initiatives all belong here.
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Project form */}
        <section id="tour-projects-form">
          <div className="mb-6 flex items-center justify-between border-b border-[#DCD9D0] pb-3">
            <h3 className="font-mono text-[10px] tracking-[0.12em] text-[#777970]">
              {isEditing ? "EDIT PROJECT" : "ADD A PROJECT"}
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
                name="title"
                rules={{ required: "Project title is required" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>PROJECT TITLE</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Personal Portfolio Website"
                        {...field}
                        className={inputClass}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-[#9A5547]" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="roleOrType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>YOUR ROLE</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. Full Stack Developer"
                          {...field}
                          className={inputClass}
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-[#9A5547]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>DATE</FormLabel>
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
                name="technologiesOrTopics"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>TECHNOLOGIES / TOPICS</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="React, Next.js, Node.js"
                        {...field}
                        className={inputClass}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-[#9A5547]" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="link"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>
                      PROJECT LINK
                      <span className="ml-2 normal-case tracking-normal text-[#A19E95]">
                        / optional
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://github.com/..."
                        {...field}
                        className={inputClass}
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
                      <FormLabel className={labelClass}>PROJECT DESCRIPTION</FormLabel>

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
                          placeholder="What did you build? What problem did it solve? What was your contribution?"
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
                      Mention the problem, your approach, key features, and results where possible.
                    </p>

                    <FormMessage className="text-xs text-[#9A5547]" />
                  </FormItem>
                )}
              />

              <div className="flex items-center justify-between gap-4 border-t border-[#EAE8E0] pt-5">
                <p className="text-xs text-[#96948B]">Add your strongest work first.</p>

                <Button
                  type="submit"
                  className="h-11 rounded-none bg-[#24231F] px-5 text-xs font-medium text-[#FFFEF9] shadow-none transition-colors hover:bg-[#3D3B35]"
                >
                  {isEditing ? "Update project" : "Save project"}
                </Button>
              </div>
            </form>
          </Form>
        </section>

        {/* Portfolio list */}
        <section className="lg:pt-1">
          <div id="tour-projects-list" className="mb-8">
            <div className="mb-5 flex items-center justify-between border-b border-[#DCD9D0] pb-3">
              <h3 className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#777970]">
                <FolderKanban className="h-3.5 w-3.5" />
                PORTFOLIO
              </h3>

              <span className="font-mono text-[10px] text-[#96948B]">
                {String(projectList.length).padStart(2, "0")} PROJECTS
              </span>
            </div>

            {projectList.length === 0 ? (
              <div className="py-8">
                <p className="font-display text-2xl text-[#B0ADA4]">Work worth sharing.</p>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#96948B]">
                  Add a project that shows your skills in practice. It can be something you built
                  independently or as part of a team.
                </p>
              </div>
            ) : (
              <div>
                {projectList.map((project, index) => (
                  <article
                    key={project.id ?? index}
                    className="group border-b border-[#EAE8E0] py-5 first:pt-0"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="mb-2 font-mono text-[10px] tracking-widest text-[#96948B]">
                          {String(index + 1).padStart(2, "0")}
                        </p>

                        <h4 className="font-display text-xl leading-snug text-[#24231F]">
                          {project.title || "Untitled project"}
                        </h4>

                        {project.roleOrType && (
                          <p className="mt-1 text-sm text-[#777970]">{project.roleOrType}</p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          aria-label="Edit project"
                          onClick={() => handleEdit(project)}
                          className="p-2 text-[#96948B] transition-colors hover:text-[#24231F]"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          aria-label="Delete project"
                          onClick={() => handleDelete(project.id)}
                          className="p-2 text-[#96948B] transition-colors hover:text-[#9A5547]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-[#96948B]">
                      {project.date && <span>{project.date}</span>}
                      {project.technologiesOrTopics && (
                        <>
                          {project.date && <span aria-hidden="true">/</span>}
                          <span>{project.technologiesOrTopics}</span>
                        </>
                      )}
                    </div>

                    {project.description && (
                      <p className="mt-3 line-clamp-3 max-w-xl text-xs leading-6 text-[#777970]">
                        {Array.isArray(project.description)
                          ? project.description.join(" ")
                          : project.description}
                      </p>
                    )}

                    {project.link && (
                      <p className="mt-3 break-all text-[11px] text-[#777970]">{project.link}</p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>

          <Tips section="projects" />

          {/* Step navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-[#DCD9D0] pt-5">
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard/builder/experience")}
              className="h-10 rounded-none border-[#DCD9D0] bg-transparent px-3 text-xs text-[#5F6059] shadow-none hover:bg-[#F5F3EC] hover:text-[#24231F] md:px-4"
            >
              <ArrowLeft className="mr-2 h-3.5 w-3.5" />
              Previous
            </Button>

            <Button
              onClick={() => {
                posthog.capture("builder_step_complete", {
                  step: "project",
                  step_number: 6,
                });

                router.push("/dashboard/builder/certificate");
              }}
              id="tour-next-button"
              className="h-10 rounded-none bg-[#24231F] px-4 text-xs font-medium text-[#FFFEF9] shadow-none hover:bg-[#3D3B35] md:px-5"
            >
              Certificates
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default React.memo(ProjectsStep);
