"use client";

import React, { useEffect, useMemo, useState, useTransition } from "react";
import { ArrowRight, Check, Crown, Globe, LayoutTemplate, Link2, Sparkles } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { getTemplateByName } from "@/modules/resume/services/templateMap";
import useResumeStore from "@/store/useResumeStore";
import { Button } from "@/shared/components/ui/button";
import { templatesMetadata } from "@/shared/utils/template-metadata";
import posthog from "@/shared/utils/posthog";
import { FontImports } from "./fontImport";

const tierTabs = [
  {
    key: "basic",
    label: "Basic",
    subtitle: "Simple & clean",
    description: "A straightforward resume for applications, internships, and first jobs.",
    icon: LayoutTemplate,
    included: ["Clean resume layout", "Essential resume sections"],
  },
  {
    key: "standard",
    label: "Standard",
    subtitle: "Professional design",
    description: "Polished layouts with clear visual hierarchy for a professional presentation.",
    icon: Sparkles,
    included: ["Professional layouts", "Clear section hierarchy"],
  },
  {
    key: "premium",
    label: "Premium",
    subtitle: "Shareable resume",
    description: "A premium resume you can share with recruiters through a dedicated online link.",
    icon: Link2,
    included: ["Premium resume designs", "Shareable resume link"],
  },
  {
    key: "elite",
    label: "Elite",
    subtitle: "Resume + portfolio",
    description: "A resume and online portfolio to present your projects, skills, and experience.",
    icon: Crown,
    included: ["Exclusive resume designs", "Shareable resume link", "Portfolio website"],
  },
];

const templates = templatesMetadata;

const TemplateSelectorV3 = ({ onSelect, next }) => {
  const selectedTemplate = useResumeStore(state => state.selectedTemplate);
  const setSelectedTemplate = useResumeStore(state => state.setSelectedTemplate);

  const router = useRouter();

  const [activeTier, setActiveTier] = useState("standard");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    posthog.capture("builder_step_viewed", {
      step: "template_selection",
      step_number: 1,
    });

    router.prefetch("/dashboard/builder/basicInfo");
  }, [router]);

  const templatesWithData = useMemo(
    () =>
      templates.map(template => {
        const templateData = getTemplateByName(template.key);
        const tier = templateData?.tier?.toLowerCase()?.trim() || "standard";

        return { ...template, templateData, tier };
      }),
    []
  );

  const filteredTemplates = useMemo(
    () => templatesWithData.filter(template => template.tier === activeTier),
    [activeTier, templatesWithData]
  );

  const templateCounts = useMemo(
    () =>
      templatesWithData.reduce(
        (counts, template) => {
          if (counts[template.tier] !== undefined) {
            counts[template.tier] += 1;
          }

          return counts;
        },
        { basic: 0, standard: 0, premium: 0, elite: 0 }
      ),
    [templatesWithData]
  );

  const selectedTemplateData = useMemo(
    () => templatesWithData.find(template => template.key === selectedTemplate),
    [selectedTemplate, templatesWithData]
  );

  const currentTier = tierTabs.find(tier => tier.key === activeTier) || tierTabs[1];

  const changeTier = tierKey => {
    setActiveTier(tierKey);

    posthog.capture("template_tier_selected", {
      tier: tierKey,
    });
  };

  const handleSelect = templateKey => {
    if (!templateKey || isPending) return;

    const template = templatesWithData.find(item => item.key === templateKey);

    posthog.capture("builder_template_selected", {
      template: templateKey,
      template_name: template?.label,
      tier: template?.tier,
      price: template?.templateData?.priceDiscounted ?? 49,
    });

    startTransition(() => {
      setSelectedTemplate(templateKey);

      if (typeof onSelect === "function") {
        onSelect(templateKey);
        return;
      }

      if (typeof next === "function") {
        next();
        return;
      }

      router.push("/dashboard/builder/basicInfo");
    });
  };

  return (
    <main
      className={`min-h-screen bg-[#FFFEF9] px-4 pb-32 pt-6 text-[#24231F] sm:px-7 sm:pt-9 lg:px-10 xl:px-14 2xl:px-20 ${
        isPending ? "pointer-events-none opacity-80" : ""
      }`}
    >
      <FontImports />

      <div className="mx-auto max-w-450 space-y-10 sm:space-y-12">
        {/* Page heading */}
        <header className="flex flex-col gap-6 border-b border-[#EAE8E0] pb-8 sm:flex-row sm:items-end sm:justify-between sm:pb-10">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.17em] text-[#777970]">
              <span className="h-px w-8 bg-[#777970]" />
              Resume builder / 01
            </div>

            <h1 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-[#24231F] sm:text-5xl lg:text-6xl">
              A resume that
              <br className="hidden sm:block" /> feels like yours.
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-6 text-[#62645D] sm:text-base sm:leading-7">
              Choose a design that fits your career. You can add your details and make it your own
              in the next step.
            </p>
          </div>

          <div className="flex items-center gap-2 pb-1 text-xs text-[#777970]">
            <Check className="h-3.5 w-3.5" />
            <span>Preview before you choose</span>
          </div>
        </header>

        {/* Open tier navigation */}
        <section aria-label="Choose template tier" className="space-y-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#24231F] sm:text-3xl">
                Find your format
              </h2>
              <p className="mt-2 text-sm text-[#777970]">
                Browse designs by the kind of application you’re preparing for.
              </p>
            </div>

            <p className="font-mono text-[10px] tracking-wide text-[#777970]">
              {filteredTemplates.length} {filteredTemplates.length === 1 ? "DESIGN" : "DESIGNS"}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 sm:grid-cols-4 sm:gap-x-10 lg:max-w-5xl">
            {tierTabs.map(tier => {
              const active = activeTier === tier.key;
              const TierIcon = tier.icon;

              return (
                <button
                  key={tier.key}
                  type="button"
                  onClick={() => changeTier(tier.key)}
                  aria-pressed={active}
                  className={`group relative flex items-start gap-3 border-b-2 py-4 text-left transition-colors sm:py-5 ${
                    active
                      ? "border-[#24231F] text-[#24231F]"
                      : "border-transparent text-[#777970] hover:text-[#24231F]"
                  }`}
                >
                  <TierIcon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      active ? "text-[#24231F]" : "text-[#929087]"
                    }`}
                    strokeWidth={1.5}
                  />

                  <span className="min-w-0">
                    <span className="flex items-center gap-2">
                      <span className="text-sm font-medium">{tier.label}</span>
                      <span className="font-mono text-[10px] text-[#929087]">
                        {String(templateCounts[tier.key]).padStart(2, "0")}
                      </span>
                    </span>

                    <span className="mt-1 block text-[11px] leading-4 text-[#777970]">
                      {tier.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tier description, without a panel */}
          <div className="flex flex-col gap-5 border-b border-[#EAE8E0] pb-7 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#777970]">
                The {currentTier.label} collection
              </p>

              <h3 className="mt-2 font-display text-2xl font-medium text-[#24231F] sm:text-3xl">
                {currentTier.subtitle}
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#62645D]">
                {currentTier.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3 sm:max-w-md sm:justify-end sm:pt-5">
              {currentTier.included.map(item => {
                const isPortfolio = item.toLowerCase().includes("portfolio");
                const isShareable = item.toLowerCase().includes("shareable");
                const FeatureIcon = isPortfolio ? Globe : isShareable ? Link2 : Check;

                return (
                  <span key={item} className="flex items-center gap-2 text-xs text-[#62645D]">
                    <FeatureIcon
                      className="h-3.5 w-3.5 shrink-0 text-[#777970]"
                      strokeWidth={1.5}
                    />
                    {item}
                  </span>
                );
              })}
            </div>
          </div>
        </section>

        {/* Wide template gallery */}
        {filteredTemplates.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center border-y border-[#EAE8E0] px-6 text-center">
            <LayoutTemplate className="h-7 w-7 text-[#777970]" strokeWidth={1.4} />

            <h3 className="mt-4 font-display text-xl font-medium text-[#24231F]">
              No designs in this collection yet
            </h3>

            <p className="mt-2 text-sm text-[#777970]">
              Choose another category to explore available templates.
            </p>
          </div>
        ) : (
          <section id="tour-template-selection-v3" className="space-y-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#24231F] sm:text-3xl">
                  {currentTier.label} designs
                </h2>

                <p className="mt-2 text-sm text-[#777970]">Select a design to continue.</p>
              </div>

              {(activeTier === "elite" || activeTier === "premium") && (
                <div className="hidden items-center gap-2 text-xs text-[#62645D] sm:flex">
                  {activeTier === "elite" ? (
                    <Globe className="h-3.5 w-3.5" />
                  ) : (
                    <Link2 className="h-3.5 w-3.5" />
                  )}

                  {activeTier === "elite"
                    ? "Includes a portfolio website"
                    : "Includes a shareable resume link"}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8 xl:grid-cols-5 2xl:grid-cols-6">
              {filteredTemplates.map((template, index) => {
                const { templateData, tier, key, image, label } = template;

                const isSelected = selectedTemplate === key;
                const badge = templateData?.badge;
                const discountedPrice = templateData?.priceDiscounted ?? 49;
                const originalPrice = templateData?.price ?? 149;

                return (
                  <article key={key} className="group min-w-0">
                    <button
                      type="button"
                      onClick={() => handleSelect(key)}
                      disabled={isPending}
                      aria-label={`Select ${label} template`}
                      aria-pressed={isSelected}
                      className="block w-full text-left"
                    >
                      <div
                        className={`relative aspect-[3/4.15] overflow-hidden bg-[#F5F3EC] ${
                          isSelected ? "outline  outline-[#24231F] outline-offset-2" : ""
                        }`}
                      >
                        {image ? (
                          <Image
                            src={image}
                            alt={`${label} resume template preview`}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 16vw"
                            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                            priority={activeTier === "standard" && index === 0}
                          />
                        ) : (
                          <div className="flex h-full flex-col items-center justify-center gap-2 text-[#929087]">
                            <LayoutTemplate className="h-8 w-8" />
                            <span className="font-mono text-[9px] uppercase tracking-wider">
                              Preview unavailable
                            </span>
                          </div>
                        )}

                        {isSelected && (
                          <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center bg-[#24231F] text-white">
                            <Check className="h-4 w-4" />
                          </span>
                        )}

                        {badge && (
                          <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-[#FFFEF9]/95 px-2 py-1 text-[10px] text-[#24231F]">
                            <Sparkles className="h-3 w-3" />
                            {badge}
                          </span>
                        )}
                      </div>
                    </button>

                    <div className="pt-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-medium text-[#24231F]" title={label}>
                            {label}
                          </h3>

                          {templateData?.tag && (
                            <p className="mt-1 text-[10px] leading-4 text-[#777970]">
                              {templateData.tag}
                            </p>
                          )}
                        </div>

                        <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-[#929087]">
                          {tier}
                        </span>
                      </div>

                      <div className="mt-3 flex items-baseline gap-2">
                        <span className="text-sm font-medium text-[#24231F]">
                          ₹{discountedPrice}
                        </span>

                        {originalPrice > discountedPrice && (
                          <span className="text-[10px] text-[#929087] line-through">
                            ₹{originalPrice}
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-[10px] text-[#777970]">One-time payment</p>

                      <button
                        type="button"
                        onClick={() => handleSelect(key)}
                        disabled={isPending}
                        className={`mt-3 flex w-full items-center justify-between border-t py-2.5 text-xs transition-colors ${
                          isSelected
                            ? "border-[#24231F] text-[#24231F]"
                            : "border-[#EAE8E0] text-[#777970] hover:border-[#24231F] hover:text-[#24231F]"
                        }`}
                      >
                        <span>{isSelected ? "Selected" : "Choose design"}</span>

                        {isSelected ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Minimal sticky selection bar */}
      {selectedTemplate && selectedTemplateData && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#EAE8E0] bg-[#FFFEF9]/95 px-4 py-3 backdrop-blur-sm sm:px-8 sm:py-4">
          <div className="mx-auto flex max-w-450 items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative h-12 w-9 shrink-0 overflow-hidden bg-[#F5F3EC]">
                {selectedTemplateData.image ? (
                  <Image
                    src={selectedTemplateData.image}
                    alt=""
                    fill
                    sizes="36px"
                    className="object-cover object-top"
                  />
                ) : (
                  <LayoutTemplate className="m-auto h-4 w-4 text-[#929087]" />
                )}
              </div>

              <div className="min-w-0">
                <p className="font-mono text-[9px] uppercase tracking-wider text-[#777970]">
                  Your selection
                </p>

                <p className="max-w-[42vw] truncate text-sm font-medium text-[#24231F] sm:max-w-xs">
                  {selectedTemplateData.label}
                </p>
              </div>
            </div>

            <Button
              type="button"
              disabled={isPending}
              onClick={() => handleSelect(selectedTemplate)}
              className="h-11 shrink-0 bg-[#24231F] px-5 text-sm font-medium text-[#FFFEF9] hover:bg-[#3A3934] sm:px-7"
            >
              {isPending ? "Opening builder…" : "Continue"}
              {!isPending && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </div>
        </div>
      )}
    </main>
  );
};

export default React.memo(TemplateSelectorV3);
