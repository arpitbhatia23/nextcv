"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Edit2, Trash2, ArrowRight, ArrowLeft, Award, ExternalLink } from "lucide-react";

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

import { Tips } from "../Tips";
import useResumeStore from "@/store/useResumeStore";
import { useRouter } from "next/navigation";
import posthog from "@/shared/utils/posthog";
import { FontImports } from "../fontImport";

const EMPTY_FORM = {
  title: "",
  organization: "",
  year: "",
  credentialUrl: "",
};

const inputClass =
  "h-11 rounded-none border-0 border-b border-[#DCD9D0] bg-transparent px-0 text-sm text-[#24231F] shadow-none placeholder:text-[#A09E95] focus-visible:border-[#24231F] focus-visible:ring-0";

const labelClass = "font-mono text-[10px] uppercase tracking-[0.14em] text-[#777970]";

const schema = z.object({
  title: z.string().min(2, {
    message: "Certificate name is required",
  }),
  organization: z.string().min(2, {
    message: "Issuing organization is required",
  }),
  year: z.string().optional(),
  credentialUrl: z.string().url().optional().or(z.literal("")),
});

const CertificateStep = () => {
  const formData = useResumeStore(state => state.formData);
  const updateForm = useResumeStore(state => state.updateForm);

  const router = useRouter();

  const [certList, setCertList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: EMPTY_FORM,
  });

  useEffect(() => {
    setCertList(
      (formData?.certificates || []).map((certificate, index) => ({
        ...certificate,
        id: certificate.id ?? Date.now() + index,
      }))
    );
  }, [formData?.certificates]);

  useEffect(() => {
    posthog.capture("builder_step_viewed", {
      step: "certifications",
      step_number: 7,
    });

    router.prefetch("/dashboard/builder/summary");
  }, [router]);

  const saveCertificates = nextCertificates => {
    setCertList(nextCertificates);

    updateForm({
      certificates: nextCertificates,
    });
  };

  const resetForm = () => {
    form.reset(EMPTY_FORM);
  };

  const onSubmit = values => {
    let nextCertificates;

    if (isEditing && editingId) {
      nextCertificates = certList.map(certificate =>
        certificate.id === editingId
          ? {
              ...certificate,
              ...values,
              id: editingId,
            }
          : certificate
      );
    } else {
      nextCertificates = [
        ...certList,
        {
          ...values,
          id: Date.now(),
        },
      ];
    }

    saveCertificates(nextCertificates);

    setIsEditing(false);
    setEditingId(null);
    resetForm();
  };

  const handleEdit = certificate => {
    form.reset({
      title: certificate?.title || "",
      organization: certificate?.organization || "",
      year: certificate?.year || "",
      credentialUrl: certificate?.credentialUrl || "",
    });

    setEditingId(certificate?.id);
    setIsEditing(true);

    setTimeout(() => {
      document.getElementById("tour-certificates-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  const handleDelete = id => {
    if (!id) return;

    const nextCertificates = certList.filter(certificate => certificate.id !== id);

    saveCertificates(nextCertificates);

    if (editingId === id) {
      setIsEditing(false);
      setEditingId(null);
      resetForm();
    }
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditingId(null);
    resetForm();
  };

  return (
    <div className="bg-[#FFFEF9] py-6 text-[#24231F] md:py-10 px-10">
      <FontImports />

      {/* Header */}
      <header className="mb-8 border-b border-[#DCD9D0] pb-6 md:mb-10">
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#777970]">07</span>
          <span className="h-px w-8 bg-[#DCD9D0]" />
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#777970]">
            CERTIFICATIONS
          </span>
          <span className="font-mono text-[10px] text-[#A09E95]">/ OPTIONAL</span>
        </div>

        <h2 className="font-display text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl">
          Recognize your
          <br className="hidden sm:block" /> achievements.
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-6 text-[#777970]">
          Add professional credentials, specialized training, and awards that strengthen your
          application.
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Certificate Form */}
        <section id="tour-certificates-form" className="scroll-mt-8">
          <div className="mb-6 flex items-center justify-between border-b border-[#DCD9D0] pb-3">
            <h3 className="font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              {isEditing ? "EDIT CREDENTIAL" : "ADD A CREDENTIAL"}
            </h3>

            {isEditing && (
              <button
                type="button"
                onClick={cancelEdit}
                className="font-mono text-[10px] tracking-wider text-[#777970] underline underline-offset-4 hover:text-[#24231F]"
              >
                CANCEL
              </button>
            )}
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className={labelClass}>Certificate name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. AWS Certified Developer"
                        {...field}
                        className={inputClass}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-[#9A4B3E]" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="organization"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className={labelClass}>Issuing organization</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Amazon Web Services"
                        {...field}
                        className={inputClass}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-[#9A4B3E]" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="year"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={labelClass}>
                        Year <span className="normal-case tracking-normal">(optional)</span>
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="2024" {...field} className={inputClass} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="credentialUrl"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={labelClass}>
                        Credential link{" "}
                        <span className="normal-case tracking-normal">(optional)</span>
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="https://..." {...field} className={inputClass} />
                      </FormControl>
                      <FormMessage className="text-xs text-[#9A4B3E]" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex flex-col gap-3 border-t border-[#DCD9D0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-xs leading-5 text-[#777970]">
                  Only include credentials relevant to the role you are applying for.
                </p>

                <Button
                  type="submit"
                  className="h-11 rounded-none bg-[#24231F] px-6 text-xs font-medium tracking-wide text-[#FFFEF9] shadow-none hover:bg-[#3B3933]"
                >
                  {isEditing ? "Update credential" : "Save credential"}
                  <ArrowRight className="ml-3 h-4 w-4" />
                </Button>
              </div>
            </form>
          </Form>
        </section>

        {/* Credentials List */}
        <section id="tour-certificates-list" className="scroll-mt-8">
          <div className="mb-6 flex items-center justify-between border-b border-[#DCD9D0] pb-3">
            <h3 className="font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              YOUR CREDENTIALS
            </h3>
            <span className="font-mono text-[10px] tabular-nums text-[#A09E95]">
              {String(certList.length).padStart(2, "0")}
            </span>
          </div>

          {certList.length === 0 ? (
            <div className="py-10">
              <Award className="mb-5 h-7 w-7 stroke-[1.2] text-[#A09E95]" />

              <h4 className="font-display text-xl font-medium">Nothing added yet.</h4>

              <p className="mt-2 max-w-sm text-sm leading-6 text-[#777970]">
                Your certifications will appear here. This section is optional and can be left
                empty.
              </p>

              <div className="mt-8 border-t border-[#DCD9D0]" />
            </div>
          ) : (
            <div className="divide-y divide-[#DCD9D0]">
              {certList.map((certificate, index) => (
                <article key={certificate?.id} className="group py-5 first:pt-1">
                  <div className="flex items-start gap-4">
                    <span className="pt-1 font-mono text-[10px] text-[#A09E95]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h4 className="wrap-break-words font-display text-lg font-medium leading-snug">
                        {certificate?.title}
                      </h4>

                      <p className="mt-1 text-sm text-[#777970]">
                        {certificate?.organization}
                        {certificate?.year && (
                          <span className="ml-2 font-mono text-xs text-[#A09E95]">
                            / {certificate.year}
                          </span>
                        )}
                      </p>

                      {certificate?.credentialUrl && (
                        <a
                          href={certificate.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-wider text-[#777970] underline underline-offset-4 transition-colors hover:text-[#24231F]"
                        >
                          VIEW CREDENTIAL
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-1 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 rounded-none text-[#777970] hover:bg-[#F5F3EC] hover:text-[#24231F]"
                        onClick={() => handleEdit(certificate)}
                        aria-label={`Edit ${certificate.title}`}
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </Button>

                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 rounded-none text-[#777970] hover:bg-[#F5F3EC] hover:text-[#9A4B3E]"
                        onClick={() => handleDelete(certificate.id)}
                        aria-label={`Delete ${certificate.title}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-8">
            <Tips section="certificate" />
          </div>

          {/* Step Navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-[#DCD9D0] pt-5">
            <Button
              type="button"
              variant="ghost"
              onClick={() => router.push("/dashboard/builder/projects")}
              className="h-10 rounded-none px-0 text-xs font-medium text-[#777970] hover:bg-transparent hover:text-[#24231F]"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>

            <Button
              type="button"
              id="tour-next-button"
              onClick={() => {
                posthog.capture("builder_step_complete", {
                  step: "certifications",
                  step_number: 7,
                });

                router.push("/dashboard/builder/summary");
              }}
              className="h-11 rounded-none bg-[#24231F] px-5 text-xs font-medium text-[#FFFEF9] shadow-none hover:bg-[#3B3933]"
            >
              Summary
              <ArrowRight className="ml-3 h-4 w-4" />
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default React.memo(CertificateStep);
