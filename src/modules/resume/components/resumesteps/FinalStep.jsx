"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";

import {
  IndianRupee,
  Save,
  Download,
  LayoutTemplate,
  CheckCircle2,
  FileText,
  Sparkles,
  Maximize2,
  X,
  ArrowRight,
} from "lucide-react";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useDebouncedCallback } from "use-debounce";

import useResumeStore from "@/store/useResumeStore";

import FeedbackModal from "@/modules/feedback/components/FeedbackModal";

import { usePayment } from "@/modules/payment/hooks/usePayment";
import { useCoupon } from "@/modules/payment/hooks/useCoupon";
import { useDraft } from "@/modules/resume/hooks/usedraft";
import { useResumeGen } from "@/modules/resume/hooks/useResumeGen";
import { usePricing } from "@/modules/payment/hooks/usePricing";

import { getTemplateByName } from "@/modules/resume/services/templateMap";
import RedirectToPayment from "@/modules/payment/components/redirectToPayment";
import { templatesMetadata } from "@/shared/utils/template-metadata";

import posthog from "@/shared/utils/posthog";
import dynamic from "next/dynamic";

import { FontImports } from "../fontImport";
import { Tips } from "../Tips";
import { useAuthGuard } from "@/modules/auth/hooks/useAuth";

const PDFPreview = dynamic(() => import("../pdfPreview"), {
  ssr: false,
  loading: () => (
    <div className="font-mono text-[10px] tracking-[0.14em] text-[#777970]">
      PREPARING DOCUMENT PREVIEW...
    </div>
  ),
});

const TIERS = ["Basic", "Standard", "Premium", "Elite"];

const INK = "#24231F";
const MUTED = "#777970";
const FAINT = "#A09E95";
const BORDER = "#DCD9D0";
const PAPER = "#FFFEF9";
const SOFT_PAPER = "#F5F3EC";

const REQUIRED_RESUME_FIELDS = [
  {
    key: "name",
    label: "Full name",
    section: "Basic Info",
    path: "/dashboard/builder/basicInfo",
    isValid: value => value.length > 0,
  },
  {
    key: "email",
    label: "Valid email",
    section: "Basic Info",
    path: "/dashboard/builder/basicInfo",
    isValid: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
  },
  {
    key: "phone_no",
    label: "Phone number",
    section: "Basic Info",
    path: "/dashboard/builder/basicInfo",
    isValid: value => value.length > 0,
  },
  {
    key: "address",
    label: "Address (at least 3 characters)",
    section: "Basic Info",
    path: "/dashboard/builder/basicInfo",
    isValid: value => value.length >= 3,
  },
  {
    key: "summary",
    label: "Professional summary (at least 20 characters)",
    section: "Summary",
    path: "/dashboard/builder/summary",
    isValid: value => value.length >= 20,
  },
];

const FinalStep = () => {
  const router = useRouter();

  const formData = useResumeStore(s => s.formData);
  const selectedTemplate = useResumeStore(s => s.selectedTemplate);
  const setSelectedTemplate = useResumeStore(s => s.setSelectedTemplate);

  const [activeTier, setActiveTier] = useState("Premium");
  const [couponCode, setCouponCode] = useState("");
  const [amount, setAmount] = useState(49);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [originalAmount, setOriginalAmount] = useState(0);
  const [isSubmit, setIsSubmit] = useState(false);
  const [applied, setApplied] = useState(false);
  const [draftId, setDraftId] = useState(null);
  const [discount, setDiscount] = useState(null);

  const previewDialogRef = useRef(null);
  const closePreviewButtonRef = useRef(null);
  const previewTriggerRef = useRef(null);

  const templates = templatesMetadata;
  const { authOverlay, requireAuth } = useAuthGuard();

  useEffect(() => {
    posthog.capture("builderstepviewed", {
      step: "review",
      step_number: 9,
    });
  }, []);

  useEffect(() => {
    if (!isPreviewOpen) return undefined;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closePreviewButtonRef.current?.focus();

    const handlePreviewKeyDown = event => {
      if (event.key === "Escape") {
        setIsPreviewOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = previewDialogRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handlePreviewKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handlePreviewKeyDown);

      previewTriggerRef.current?.focus();
      previewTriggerRef.current = null;
    };
  }, [isPreviewOpen]);

  const templateWithPricing = useMemo(() => {
    return templates.map(template => {
      const pricing = getTemplateByName(template.key);

      return {
        ...template,
        tier: pricing?.tier || "Basic",
        price: pricing?.priceDiscounted || 49,
        originalPrice: pricing?.priceOriginal || 99,
        style: pricing?.style || "",
      };
    });
  }, [templates]);

  const filteredTemplates = useMemo(() => {
    return templateWithPricing.filter(template => template.tier === activeTier);
  }, [templateWithPricing, activeTier]);

  const { handelPayment, isRedirecting } = usePayment({
    discount,
    originalAmount,
    formData,
    applied,
    selectedTemplate,
    setIsSubmit,
    couponCode,
    draftId,
  });

  const { handleCoupon, removeCoupon } = useCoupon({
    setIsSubmit,
    originalAmount,
    setAmount,
    setCouponCode,
    setApplied,
    setDiscount,
  });

  const { handleSaveDraft } = useDraft({
    setIsSubmit,
    selectedTemplate,
    formData,
    setIsFeedbackOpen,
    setDraftId,
  });

  const { pdfUrl } = useResumeGen({
    formData,
    selectedTemplate: selectedTemplate || "classicTemplate",
  });

  const { basePrice } = usePricing({
    selectedTemplate,
    applied,
    originalAmount,
    discount,
    setAmount,
    setOriginalAmount,
  });

  const validateResumeBeforeSubmit = () => {
    const missingFields = REQUIRED_RESUME_FIELDS.filter(({ key, isValid }) => {
      const value = typeof formData?.[key] === "string" ? formData[key].trim() : "";

      return !isValid(value);
    });

    if (missingFields.length === 0) return true;

    const sections = [...new Set(missingFields.map(({ section }) => section))];

    const firstMissingField = missingFields[0];

    toast.error("Complete your resume before continuing", {
      description: `Required: ${missingFields
        .map(({ label }) => label)
        .join(", ")}. Fill these in ${sections.join(" and ")}.`,
      descriptionClassName: "!text-gray-600 dark:!text-gray-300",
      action: {
        label: `Edit ${firstMissingField.section}`,
        onClick: () => router.push(firstMissingField.path),
      },
    });

    return false;
  };

  const debouncePayment = useDebouncedCallback(() => {
    if (!validateResumeBeforeSubmit()) return;

    posthog.capture("payment_started", {
      step: "review",
      step_number: 9,
    });

    requireAuth(() => {
      handelPayment();
    });
  }, 1000);

  const debounceDraft = useDebouncedCallback(() => {
    if (!validateResumeBeforeSubmit()) return;

    posthog.capture("resumesave_asdraft", {
      step: "review",
      step_number: 9,
    });

    requireAuth(() => {
      handleSaveDraft();
    });
  }, 1000);

  const debounceCoupon = useDebouncedCallback(coupon => {
    posthog.capture("coupon_applied", {
      step: "review",
      step_number: 9,
    });

    requireAuth(() => {
      handleCoupon(coupon);
    });
  }, 1000);

  const openPreview = event => {
    previewTriggerRef.current = event.currentTarget;
    setIsPreviewOpen(true);
  };

  const renderTemplateCard = template => (
    <button
      key={template.key}
      type="button"
      onClick={() => setSelectedTemplate(template.key)}
      aria-pressed={selectedTemplate === template.key}
      className="group relative w-full cursor-pointer overflow-hidden border text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24231F]"
      style={{
        borderColor: selectedTemplate === template.key ? INK : BORDER,
        backgroundColor: PAPER,
      }}
    >
      {template.tier === "Premium" && (
        <span className="absolute left-3 top-3 z-10 bg-[#24231F] px-2.5 py-1 font-mono text-[9px] tracking-widest text-[#FFFEF9]">
          MOST POPULAR
        </span>
      )}

      {template.tier === "Elite" && (
        <span className="absolute left-3 top-3 z-10 bg-[#777970] px-2.5 py-1 font-mono text-[9px] tracking-widest text-white">
          ALL ACCESS
        </span>
      )}

      <div className="aspect-3/4 w-full overflow-hidden bg-[#F5F3EC]">
        {template.image ? (
          <Image
            src={template.image}
            alt={template.label}
            height={400}
            width={300}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-[#A09E95]">
            <LayoutTemplate className="h-8 w-8 stroke-[1.2]" />
            <span className="font-mono text-[10px] uppercase tracking-widest">Preview</span>
          </div>
        )}
      </div>

      <div
        className="border-t px-3 py-4"
        style={{
          borderColor: BORDER,
          backgroundColor: selectedTemplate === template.key ? SOFT_PAPER : PAPER,
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-mono text-[10px] uppercase tracking-widest text-[#24231F]">
            {template.label}
          </span>

          {selectedTemplate === template.key && (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#24231F]" />
          )}
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#A09E95]">
            {template.tier}
          </span>

          <span className="font-mono text-[10px] text-[#A09E95] line-through">
            ₹{template.originalPrice}
          </span>

          <span className="font-mono text-[11px] font-medium text-[#24231F]">
            ₹{template.price}
          </span>
        </div>
      </div>
    </button>
  );

  const renderMobileTemplate = template => (
    <button
      key={template.key}
      type="button"
      onClick={() => setSelectedTemplate(template.key)}
      aria-pressed={selectedTemplate === template.key}
      className="relative flex w-36 shrink-0 snap-start flex-col overflow-hidden border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24231F]"
      style={{
        backgroundColor: selectedTemplate === template.key ? SOFT_PAPER : PAPER,
        borderColor: selectedTemplate === template.key ? INK : BORDER,
      }}
    >
      {template.tier === "Premium" && (
        <span className="absolute left-2 top-2 z-10 bg-[#24231F] px-2 py-1 font-mono text-[8px] tracking-widest text-white">
          POPULAR
        </span>
      )}

      <div className="aspect-3/4 w-full overflow-hidden bg-[#F5F3EC]">
        {template.image ? (
          <Image
            src={template.image}
            alt={template.label}
            height={200}
            width={150}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <LayoutTemplate className="h-6 w-6 text-[#A09E95]" />
          </div>
        )}
      </div>

      <div className="w-full border-t p-3" style={{ borderColor: BORDER }}>
        <p className="truncate font-mono text-[9px] uppercase tracking-widest text-[#24231F]">
          {template.label}
        </p>

        <div className="mt-2 flex items-center gap-1.5">
          <span className="font-mono text-[8px] text-[#A09E95] line-through">
            ₹{template.originalPrice}
          </span>

          <span className="font-mono text-[9px] text-[#24231F]">₹{template.price}</span>
        </div>
      </div>
    </button>
  );

  const renderTierSelector = compact => (
    <div className={compact ? "flex gap-2 overflow-x-auto pb-2" : "grid grid-cols-2 gap-2"}>
      {TIERS.map(tier => (
        <button
          key={tier}
          type="button"
          onClick={() => setActiveTier(tier)}
          aria-pressed={activeTier === tier}
          className={`shrink-0 border px-3 py-2.5 font-mono text-[10px] uppercase tracking-widest transition-colors ${
            compact ? "" : "w-full"
          }`}
          style={
            activeTier === tier
              ? {
                  backgroundColor: INK,
                  color: PAPER,
                  borderColor: INK,
                }
              : {
                  backgroundColor: PAPER,
                  color: MUTED,
                  borderColor: BORDER,
                }
          }
        >
          {tier}
        </button>
      ))}
    </div>
  );

  const renderCouponInput = compact => (
    <div className="space-y-2">
      <label className="font-mono text-[10px] uppercase tracking-widest text-[#777970]">
        Coupon code
      </label>

      <div className="flex gap-2">
        <Input
          value={couponCode}
          onChange={event => setCouponCode(event.target.value)}
          placeholder="Enter code"
          className="h-10 min-w-0 rounded-none border-0 border-b border-[#DCD9D0] bg-transparent px-0 font-mono text-xs uppercase tracking-widest text-[#24231F] shadow-none placeholder:normal-case placeholder:tracking-normal focus-visible:border-[#24231F] focus-visible:ring-0"
          disabled={applied}
        />

        {!applied ? (
          <Button
            type="button"
            onClick={() => debounceCoupon(couponCode)}
            disabled={!couponCode.trim() || isSubmit}
            className="h-10 rounded-none bg-[#24231F] px-4 font-mono text-[10px] uppercase tracking-widest text-[#FFFEF9] shadow-none hover:bg-[#3B3933]"
          >
            Apply
          </Button>
        ) : (
          <button
            type="button"
            onClick={removeCoupon}
            className="flex h-10 w-10 shrink-0 items-center justify-center text-[#777970] hover:text-[#24231F]"
            aria-label="Remove coupon"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {applied && (
        <p className="flex items-center gap-2 font-mono text-[10px] tracking-wide text-[#777970]">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Coupon applied
        </p>
      )}
    </div>
  );

  const renderPrice = compact => (
    <div className="border-y border-[#DCD9D0] py-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#777970]">
          {compact ? "Total" : "Your total"}
        </span>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#A09E95] line-through">₹{basePrice}</span>

          <span className="font-display text-2xl font-medium tracking-tight text-[#24231F]">
            ₹{amount}
          </span>
        </div>
      </div>

      {applied && discount && (
        <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#777970]">
          <span>Coupon discount</span>
          <span>
            {discount.type === "percentage" ? `${discount.value}%` : `₹${discount.value}`}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-full w-full min-w-0 overflow-x-hidden bg-[#FFFEF9] px-4 py-6 text-[#24231F] sm:px-6 lg:px-8 xl:px-10 md:py-10">
      <FontImports />

      {/* Header */}
      <header className="mb-8 border-b border-[#DCD9D0] pb-6 md:mb-10">
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#777970]">09</span>

          <span className="h-px w-8 bg-[#DCD9D0]" />

          <span className="font-mono text-[10px] tracking-[0.14em] text-[#777970]">
            REVIEW & DOWNLOAD
          </span>
        </div>

        <h2 className="font-display text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl">
          Choose your
          <br className="hidden sm:block" /> resume presentation.
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-6 text-[#777970]">
          Select a template, review your document, and download your resume as a PDF.
        </p>
      </header>

      {/* Mobile Layout */}
      <div className="flex min-w-0 flex-col gap-8 pb-6 pt-2 lg:hidden">
        <section className="min-w-0">
          <div className="mb-4 flex items-center justify-between border-b border-[#DCD9D0] pb-3">
            <h3 className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              <LayoutTemplate className="h-4 w-4" />
              TEMPLATE COLLECTION
            </h3>
          </div>

          {renderTierSelector(true)}

          <div className="mt-4 flex snap-x gap-3 overflow-x-auto overscroll-x-contain pb-3">
            {filteredTemplates.map(renderMobileTemplate)}
          </div>
        </section>

        <section className="min-w-0">
          <div className="mb-4 flex items-center justify-between border-b border-[#DCD9D0] pb-3">
            <h3 className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              <FileText className="h-4 w-4" />
              LIVE DOCUMENT
            </h3>

            <button
              type="button"
              onClick={openPreview}
              className="flex h-9 items-center gap-2 border border-[#DCD9D0] px-3 font-mono text-[10px] uppercase tracking-widest text-[#777970] transition-colors hover:bg-[#F5F3EC] hover:text-[#24231F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24231F]"
              aria-label="Expand live resume preview"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Expand
            </button>
          </div>

          <div className="relative flex min-h-90 w-full min-w-0 items-center justify-center overflow-hidden border-y border-[#DCD9D0] bg-[#F5F3EC] p-2">
            <div className="flex w-full min-w-0 items-center justify-center overflow-hidden">
              <PDFPreview pdfUrl={pdfUrl} variant="mobile" />
            </div>
          </div>
        </section>

        <section className="min-w-0">
          <div className="mb-5 flex items-center justify-between border-b border-[#DCD9D0] pb-3">
            <h3 className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              <IndianRupee className="h-4 w-4" />
              DOWNLOAD
            </h3>

            <span className="font-mono text-[10px] text-[#A09E95]">PDF EXPORT</span>
          </div>

          {renderPrice(true)}

          <div className="mt-5">{renderCouponInput(true)}</div>

          <div className="mt-6 space-y-4">
            <Button
              type="button"
              onClick={debouncePayment}
              disabled={isSubmit || (couponCode && !applied)}
              className="h-12 w-full rounded-none bg-[#24231F] font-mono text-[11px] tracking-[0.14em] text-[#FFFEF9] shadow-none hover:bg-[#3B3933]"
            >
              <Download className="mr-2 h-4 w-4" />
              Download resume
              <ArrowRight className="ml-3 h-4 w-4" />
            </Button>

            <div>
              <Tips section="review" />
            </div>

            <Button
              type="button"
              variant="ghost"
              onClick={debounceDraft}
              disabled={isSubmit}
              className="h-11 w-full rounded-none border border-[#DCD9D0] font-mono text-[10px] tracking-widest text-[#777970] hover:bg-[#F5F3EC] hover:text-[#24231F]"
            >
              <Save className="mr-2 h-3.5 w-3.5" />
              Save draft
            </Button>
          </div>
        </section>
      </div>

      {/* Desktop Layout */}
      <div className="hidden h-[calc(100dvh-250px)] min-h-155 max-h-225 gap-6 pt-2 lg:grid lg:grid-cols-[260px_minmax(0,1fr)_280px] xl:grid-cols-[290px_minmax(0,1fr)_310px]">
        {/* Template Sidebar */}
        <aside className="flex min-h-0 min-w-0 flex-col overflow-hidden">
          <div className="mb-5 shrink-0 border-b border-[#DCD9D0] pb-3">
            <h3 className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              <LayoutTemplate className="h-4 w-4" />
              TEMPLATE COLLECTION
            </h3>
          </div>

          <div className="shrink-0">{renderTierSelector(false)}</div>

          {/* Template list scrolls independently */}
          <div className="mt-5 min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain pr-2 [scrollbar-width:thin]">
            {filteredTemplates.length > 0 ? (
              filteredTemplates.map(renderTemplateCard)
            ) : (
              <p className="py-10 text-center font-mono text-[10px] tracking-widest text-[#A09E95]">
                NO TEMPLATES IN THIS COLLECTION
              </p>
            )}
          </div>

          <div className="mt-5 shrink-0 border-t border-[#DCD9D0] pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={debounceDraft}
              disabled={isSubmit}
              className="h-11 w-full rounded-none border border-[#DCD9D0] font-mono text-[10px] tracking-widest text-[#777970] hover:bg-[#F5F3EC] hover:text-[#24231F]"
            >
              <Save className="mr-2 h-3.5 w-3.5" />
              Save draft
            </Button>
          </div>
        </aside>

        {/* Center PDF Preview */}
        <section className="flex min-h-0 min-w-0 flex-col overflow-hidden">
          <div className="mb-5 flex shrink-0 items-center justify-between border-b border-[#DCD9D0] pb-3">
            <h3 className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              <FileText className="h-4 w-4" />
              LIVE DOCUMENT
            </h3>

            <div className="flex items-center gap-4">
              <span className="font-mono text-[9px] tracking-widest text-[#A09E95]">
                UPDATED LIVE
              </span>

              <button
                type="button"
                onClick={openPreview}
                className="flex h-9 items-center gap-2 border border-[#DCD9D0] px-3 font-mono text-[10px] uppercase tracking-widest text-[#777970] transition-colors hover:bg-[#F5F3EC] hover:text-[#24231F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24231F]"
                aria-label="Expand live resume preview"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Expand
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden border-y border-[#DCD9D0] bg-[#F5F3EC] p-3 xl:p-5">
            <div className="flex h-full w-full min-h-0 min-w-0 items-center justify-center overflow-hidden">
              <PDFPreview pdfUrl={pdfUrl} />
            </div>
          </div>
        </section>

        {/* Checkout Sidebar */}
        <aside className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden">
          {/* Fixed checkout heading */}
          <div className="mb-5 shrink-0 border-b border-[#DCD9D0] pb-3">
            <h3 className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[#777970]">
              <Sparkles className="h-4 w-4" />
              YOUR DOWNLOAD
            </h3>
          </div>

          {/* Right sidebar content scrolls independently */}
          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain pr-2 [scrollbar-width:thin]">
            <div>
              <p className="font-display text-2xl font-medium leading-snug tracking-tight">
                One resume.
                <br />
                Ready to apply.
              </p>

              <p className="mt-3 text-sm leading-6 text-[#777970]">
                Your selected template, prepared as a downloadable PDF.
              </p>
            </div>

            {renderPrice(false)}

            {renderCouponInput(false)}

            <div className="space-y-4">
              <Button
                type="button"
                onClick={debouncePayment}
                disabled={isSubmit || (couponCode && !applied)}
                className="h-12 w-full rounded-none bg-[#24231F] font-mono text-[10px] tracking-[0.12em] text-[#FFFEF9] shadow-none hover:bg-[#3B3933]"
              >
                <Download className="mr-2 h-4 w-4" />
                Download resume
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <div className="border-t border-[#DCD9D0] pt-4">
                <Tips section="review" />
              </div>
            </div>

            <div className="border-t border-[#DCD9D0] pt-4">
              <p className="font-mono text-[9px] leading-5 tracking-wider text-[#A09E95]">
                ONE-TIME PAYMENT
                <br />
                NO SUBSCRIPTION
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Expanded Preview Modal */}
      {isPreviewOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-[#24231F]/75 p-0 sm:p-5"
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setIsPreviewOpen(false);
            }
          }}
        >
          <section
            ref={previewDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-preview-title"
            className="flex h-dvh w-full max-w-330 flex-col overflow-hidden border border-[#DCD9D0] bg-[#FFFEF9] sm:h-[94dvh]"
          >
            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#DCD9D0] px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#A09E95]">
                  Final review / Live document
                </p>

                <h2
                  id="resume-preview-title"
                  className="mt-1 truncate font-display text-lg font-medium text-[#24231F]"
                >
                  Resume preview
                </h2>
              </div>

              <button
                ref={closePreviewButtonRef}
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#DCD9D0] text-[#24231F] transition-colors hover:bg-[#F5F3EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24231F]"
                aria-label="Close resume preview"
                title="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="min-h-0 min-w-0 flex-1 overflow-hidden bg-[#F5F3EC] p-2 sm:p-5">
              <div className="flex h-full w-full min-h-0 min-w-0 items-center justify-center overflow-hidden">
                <PDFPreview pdfUrl={pdfUrl} variant="modal" />
              </div>
            </div>
          </section>
        </div>
      )}

      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />

      {authOverlay}
      {isRedirecting && <RedirectToPayment />}
    </div>
  );
};

export default React.memo(FinalStep);
