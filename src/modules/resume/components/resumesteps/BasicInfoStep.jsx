"use client";

import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { Linkedin, Github, Globe, ArrowRight, Plus } from "lucide-react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/ui/button";
import React, { useEffect, useState } from "react";
import useResumeStore from "@/store/useResumeStore";
import { useRouter } from "next/navigation";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/shared/components/ui/collapsible";
import posthog from "@/shared/utils/posthog";
import { FontImports } from "../fontImport";

const schema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  phone_no: z.string().min(1, { message: "Phone number is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  address: z.string().min(3, { message: "Address is required" }),
  jobRole: z.string().optional(),
  linkedin: z.string().optional(),
  github: z.string().optional(),
  portfolio: z.string().optional(),
  jobDescription: z.string().optional(),
});

const inputClass =
  "h-11 rounded-none border-0 border-b transition-colors text-sm placeholder:text-sm placeholder:text-[#AAA79E] focus-visible:ring-0 focus-visible:border-[#24231F]";

const inputStyle = {
  backgroundColor: "transparent",
  borderColor: "#DCD9D0",
  color: "#24231F",
};

const labelClass = "font-mono text-[10px] tracking-[0.14em] text-[#777970]";

const BasicInfoStep = () => {
  const formData = useResumeStore(s => s.formData);
  const updateForm = useResumeStore(s => s.updateForm);
  const hasHydrated = useResumeStore(s => s._hasHydrated);
  const activeResumeId = useResumeStore(s => s.activeResumeId);

  const [openJd, setOpenJd] = useState(false);
  const [openSocial, setOpenSocial] = useState(false);
  const [isloading, setIsLoading] = useState(false);

  const router = useRouter();

  useEffect(() => {
    posthog.capture("builder_step_viewed", {
      step: "basic_info",
      step_number: 2,
    });

    router.prefetch("/dashboard/builder/education");
  }, [router]);

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: formData?.name ?? "",
      phone_no: formData?.phone_no ?? "",
      email: formData?.email ?? "",
      linkedin: formData?.linkedin ?? "",
      github: formData?.github ?? "",
      portfolio: formData?.portfolio ?? "",
      address: formData?.address ?? "",
      jobRole: formData?.jobRole ?? "",
      jobDescription: formData?.jobDescription ?? "",
    },
  });

  useEffect(() => {
    if (!hasHydrated) return;

    const current = useResumeStore.getState().formData;

    form.reset({
      name: current?.name ?? "",
      phone_no: current?.phone_no ?? "",
      email: current?.email ?? "",
      linkedin: current?.linkedin ?? "",
      github: current?.github ?? "",
      portfolio: current?.portfolio ?? "",
      address: current?.address ?? "",
      jobRole: current?.jobRole ?? "",
      jobDescription: current?.jobDescription ?? "",
    });
  }, [hasHydrated, activeResumeId, form]);

  // Auto-save form changes to the local draft store.
  useEffect(() => {
    if (!hasHydrated) return;

    let timer;

    const subscription = form.watch(values => {
      clearTimeout(timer);

      timer = setTimeout(() => {
        updateForm(values);
      }, 300);
    });

    return () => {
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, [hasHydrated, form, updateForm]);

  const handleSave = values => {
    setIsLoading(true);

    updateForm(values);

    posthog.capture("builder_step_complete", {
      step: "basic_info",
      step_number: 2,
    });

    router.push("/dashboard/builder/education");
  };

  return (
    <div className="bg-[#FFFEF9] py-6 md:py-12">
      <FontImports />

      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:px-12" id="tour-resume-form">
        {/* Editorial heading */}
        <div className="mb-8 border-b border-[#EAE8E0] pb-6 md:mb-10 md:pb-8">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#777970]">02</span>
            <span className="h-px w-8 bg-[#DCD9D0]" />
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              YOUR PROFILE
            </span>
          </div>

          <h2 className="font-display text-3xl font-medium tracking-tight text-[#24231F] md:text-4xl">
            Basic details
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#777970] md:text-base">
            Introduce yourself clearly. These details help employers identify and contact you.
          </p>
        </div>

        <Form {...form}>
          <form className="space-y-9 md:space-y-12" onSubmit={form.handleSubmit(handleSave)}>
            {/* Personal information */}
            <section>
              <div className="mb-6 flex items-baseline justify-between border-b border-[#EAE8E0] pb-3">
                <h3 className="font-display text-lg text-[#24231F]">Personal information</h3>
                <span className="font-mono text-[9px] tracking-widest text-[#AAA79E]">
                  REQUIRED
                </span>
              </div>

              <div className="grid gap-x-12 gap-y-7 md:grid-cols-2 md:gap-y-9">
                <FormField
                  name="name"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={labelClass}>FULL NAME</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. John Doe"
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
                  name="jobRole"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={labelClass}>TARGET JOB TITLE</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. Frontend Developer"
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
                  name="email"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={labelClass}>EMAIL ADDRESS</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="john@example.com"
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
                  name="phone_no"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={labelClass}>PHONE NUMBER</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="+91 98765 43210"
                          {...field}
                          className={inputClass}
                          style={inputStyle}
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-[#B3382C]" />
                    </FormItem>
                  )}
                />

                <div className="md:col-span-2">
                  <FormField
                    name="address"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className={labelClass}>LOCATION</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="City, Country"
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
              </div>
            </section>

            {/* Optional job description */}
            <section className="border-y border-[#EAE8E0]">
              <Collapsible open={openJd} onOpenChange={setOpenJd}>
                <CollapsibleTrigger asChild>
                  <button
                    type="button"
                    className="group flex w-full items-center justify-between py-5 text-left"
                  >
                    <div>
                      <p className="font-display text-lg text-[#24231F]">
                        Tailor your resume to a job
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#777970]">
                        Add a job description for more relevant suggestions
                      </p>
                    </div>

                    <Plus
                      className={`h-5 w-5 shrink-0 text-[#777970] transition-transform ${
                        openJd ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <div className="pb-6">
                    <FormField
                      name="jobDescription"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormControl>
                            <Textarea
                              rows={6}
                              placeholder={`Paste the requirements and responsibilities from the job description.

For example:
• React.js, TypeScript, Redux
• Build responsive UI components
• Integrate REST APIs
• Collaborate with backend developers

Avoid company overview, perks, salary, and benefits.`}
                              {...field}
                              className="resize-y rounded-none border-0 border-b text-sm leading-6 placeholder:text-xs placeholder:text-[#AAA79E] focus-visible:ring-0 focus-visible:border-[#24231F]"
                              style={inputStyle}
                            />
                          </FormControl>

                          <p className="max-w-2xl text-xs leading-5 text-[#777970]">
                            The AI can use this to align your summary, skills, and resume bullets
                            with the role you are applying for.
                          </p>

                          <FormMessage className="text-xs text-[#B3382C]" />
                        </FormItem>
                      )}
                    />
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </section>

            {/* Optional social links */}
            <section className="border-b border-[#EAE8E0]">
              <Collapsible open={openSocial} onOpenChange={setOpenSocial}>
                <CollapsibleTrigger asChild>
                  <button
                    type="button"
                    className="group flex w-full items-center justify-between py-5 text-left"
                  >
                    <div>
                      <p className="font-display text-lg text-[#24231F]">Your work on the web</p>
                      <p className="mt-1 text-xs leading-5 text-[#777970]">
                        Add LinkedIn, GitHub, or a personal portfolio
                      </p>
                    </div>

                    <Plus
                      className={`h-5 w-5 shrink-0 text-[#777970] transition-transform ${
                        openSocial ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <div className="space-y-5 pb-7 pt-2" id="tour-social-links">
                    <FormField
                      name="linkedin"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="relative">
                              <Linkedin className="absolute left-0 top-3 h-4 w-4 text-[#AAA79E]" />
                              <Input
                                placeholder="LinkedIn profile URL"
                                {...field}
                                className={`${inputClass} pl-7`}
                                style={inputStyle}
                              />
                            </div>
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      name="github"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="relative">
                              <Github className="absolute left-0 top-3 h-4 w-4 text-[#AAA79E]" />
                              <Input
                                placeholder="GitHub profile URL"
                                {...field}
                                className={`${inputClass} pl-7`}
                                style={inputStyle}
                              />
                            </div>
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      name="portfolio"
                      control={form.control}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="relative">
                              <Globe className="absolute left-0 top-3 h-4 w-4 text-[#AAA79E]" />
                              <Input
                                placeholder="Portfolio website URL"
                                {...field}
                                className={`${inputClass} pl-7`}
                                style={inputStyle}
                              />
                            </div>
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </section>

            {/* Continue */}
            <div className="flex flex-col-reverse gap-4 border-t border-[#EAE8E0] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-[#777970]">
                Your information is saved as you type.
              </p>

              <Button
                type="submit"
                disabled={isloading}
                className="h-12 rounded-none bg-[#24231F] px-7 text-sm font-medium tracking-wide text-[#FFFEF9] shadow-none transition-colors hover:bg-[#3A3933]"
              >
                {isloading ? "Saving..." : "Continue to education"}
                <ArrowRight className="ml-3 h-4 w-4" />
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default React.memo(BasicInfoStep);
