import Link from "next/link";
import { createSeoMetadata } from "@/shared/utils/seo";
import { Button } from "@/shared/components/ui/button";
import {
  Check,
  ShieldCheck,
  Zap,
  Download,
  HelpCircle,
  ArrowRight,
  Sparkles,
  Star,
  Globe,
  Crown,
  X,
  FileText,
  Layers,
  Percent,
} from "lucide-react";

export const metadata = createSeoMetadata({
  title: "Resume Builder Pricing: Download ATS PDF from ₹49 | NextCV",
  description:
    "Build an ATS-friendly resume for free and download PDF from ₹49. Pay once with UPI or card—no auto-debit or monthly subscription. Get 20% off with FIRST20.",
  path: "/pricing",
  keywords: [
    "resume builder pricing",
    "resume maker price India",
    "resume builder ₹49",
    "resume builder without subscription",
    "ats resume builder pricing",
    "one time payment resume builder",
    "affordable resume maker",
    "resume builder ₹99",
    "resume builder ₹199",
    "resume builder ₹399",
    "resume sharing link",
    "online resume portfolio",
    "portfolio website for resume",
    "NextCV pricing",
  ],
});

const plans = [
  {
    name: "Basic",
    price: 49,
    description: "A clean professional resume for getting started.",
    icon: FileText,
    popular: false,
    href: "/templates?plan=basic",
    features: [
      "Single-column ATS format",
      "Professional resume structure",
      "High-resolution PDF download",
      "AI-assisted resume writing",
      "Instant UPI & card checkout",
    ],
    unavailable: [
      "Resume sharing link",
      "Professional portfolio",
      "AI cover letter (separate ₹79 purchase)",
    ],
  },
  {
    name: "Standard",
    price: 99,
    description: "More layouts and AI tools for a stronger resume.",
    icon: Layers,
    popular: false,
    href: "/templates?plan=standard",
    features: [
      "Multiple professional formats",
      "AI bullet optimizer",
      "Role-focused resume layouts",
      "High-resolution PDF download",
      "AI-assisted content generation",
    ],
    unavailable: [
      "Resume sharing link",
      "Professional portfolio",
      "AI cover letter (separate ₹79 purchase)",
    ],
  },
  {
    name: "Premium",
    price: 199,
    description: "A polished resume plus a shareable online resume link.",
    icon: Globe,
    popular: true,
    href: "/templates?plan=premium",
    features: [
      "Live resume sharing link",
      "1-click LinkedIn & WhatsApp sharing",
      "20+ professional layouts",
      "Specialized role templates",
      "AI writer tools",
      "High-resolution PDF download",
    ],
    unavailable: ["Professional portfolio website", "AI cover letter (separate ₹79 purchase)"],
  },
  {
    name: "Elite",
    price: 399,
    description: "A premium resume with a sharing link and professional portfolio website.",
    icon: Crown,
    popular: false,
    href: "/templates?plan=elite",
    features: [
      "Live resume sharing link",
      "Professional portfolio website",
      "Generate portfolio from your resume",
      "Shareable portfolio link",
      "Modern premium layouts",
      "High-resolution PDF download",
      "Advanced AI writing tools",
    ],
    unavailable: ["AI cover letter (separate ₹79 purchase)"],
  },
];

const faqs = [
  {
    question: "Do I need a monthly subscription to download my resume on NextCV?",
    answer:
      "No. NextCV uses 100% transparent one-time payments starting from ₹49. There are no automatic renewals, recurring card charges, or hidden subscriptions.",
  },
  {
    question: "Is building and editing my resume free?",
    answer:
      "Yes. You can create your account, try templates, customize sections, write with AI, and preview your ATS-friendly resume completely free. You only pay when you are ready to download the high-resolution PDF or create a public sharing link.",
  },
  {
    question: "How does the FIRST20 coupon work?",
    answer:
      "Use coupon code FIRST20 at checkout to receive 20% OFF your first payment. The discount applies immediately to your eligible checkout amount.",
  },
  {
    question: "What payment methods are supported in India?",
    answer:
      "We support all popular Indian payment options including UPI (Google Pay, PhonePe, Paytm, BHIM), RuPay, Visa, Mastercard, and Net Banking with instant activation.",
  },
  {
    question: "Which plans include a Resume Sharing Link?",
    answer:
      "Premium (₹199) and Elite (₹399) include a public Resume Sharing Link. You can share your resume as a clean web page on LinkedIn, WhatsApp, email, or job applications.",
  },
  {
    question: "Which plan includes the Portfolio Website?",
    answer:
      "The professional Portfolio Website is included with the Elite ₹399 plan. You can automatically turn your resume into an impressive personal portfolio website showcasing your skills, experience, and projects.",
  },
  {
    question: "Does Elite include normal PDF resume download?",
    answer:
      "Yes. Elite includes a high-resolution ATS-optimized PDF resume download along with the online resume sharing link and hosted portfolio website.",
  },
  {
    question: "Is the AI Cover Letter included in a resume plan?",
    answer:
      "No. The AI Cover Letter builder is a separate tool available for a one-time payment of ₹79. It is not included with resume plans.",
  },
  {
    question: "Can I edit my resume after purchasing?",
    answer:
      "Yes. You can return to your dashboard, make edits, and update your information anytime before re-downloading or updating your live resume link.",
  },
  {
    question: "What is the difference between Premium and Elite?",
    answer:
      "Premium includes 20+ resume templates, AI tools, and a live web resume sharing link. Elite adds a full personal portfolio website generated directly from your resume data.",
  },
];

function DiscountPrice({ price }) {
  const discounted = (price * 0.8).toFixed(2).replace(".00", "");

  return (
    <div className="mt-6">
      <div className="flex items-baseline gap-2">
        <span className="font-display text-4xl tracking-tight text-[#171714]">₹{discounted}</span>
        <span className="text-sm text-[#85847D] line-through">₹{price}</span>
      </div>

      <div className="mt-3 inline-flex items-center gap-1.5 border border-[#D9D6CD] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#55544D]">
        <Percent className="h-3 w-3" />
        FIRST20 applied
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#77766E]">
          {eyebrow}
        </p>
      )}

      <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-[#171714] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-[#66655E] sm:text-base">{description}</p>
      )}
    </div>
  );
}

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://www.nextcv.in/pricing#service",
        name: "NextCV AI Resume Builder",
        serviceType: "AI Resume Builder & Career Platform",
        description:
          "ATS-friendly resume builder with transparent one-time payment options starting from ₹49. No recurring monthly subscriptions.",
        areaServed: "IN",
        provider: {
          "@type": "Organization",
          name: "NextCV",
          url: "https://www.nextcv.in",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "NextCV One-Time Resume Plans",
          itemListElement: plans.map(p => ({
            "@type": "Offer",
            name: `${p.name} Plan`,
            description: p.description,
            price: String(p.price),
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: "https://www.nextcv.in/pricing",
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(faq => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.nextcv.in",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Pricing",
            item: "https://www.nextcv.in/pricing",
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#FFFEF9] text-[#171714]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="border-b border-[#DCD9D0] bg-[#FFFEF9]">
        <div className="nc-container pb-16 pt-28 sm:pb-24 sm:pt-36">
          <div className="max-w-5xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-[#171714]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#66655E]">
                NextCV pricing
              </span>
            </div>

            <div className="max-w-3xl">
              <h1 className="font-display text-5xl leading-[1.04] tracking-tight text-[#171714] sm:text-6xl lg:text-7xl">
                A better resume.
                <br />
                <span className="italic">A simpler price.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-7 text-[#66655E] sm:text-lg">
                Build and edit your resume for free. Pay once when you are ready to download or
                share. No monthly subscription. No auto-renewal.
              </p>

              <div className="mt-8 flex flex-wrap justify-start gap-x-6 gap-y-3 text-xs text-[#55544D]">
                <span className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#171714]" />
                  Free to build & preview
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#171714]" />
                  One-time payment
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#171714]" />
                  UPI & card checkout
                </span>
              </div>

              {/* Centered coupon strip */}
              <div className="mx-auto mt-10 flex w-full min-w-6xl flex-col items-center justify-between gap-5 border-y border-[#DCD9D0] py-5 sm:flex-row">
                <div className="flex items-center gap-3 text-left">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#DCD9D0] bg-[#F5F3EC] text-[#171714]">
                    <Percent className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-[#171714]">20% off your first payment</p>
                    <p className="mt-1 text-xs text-[#77766E]">Apply at checkout</p>
                  </div>
                </div>

                <div className="border border-dashed border-[#85847D] px-5 py-2.5 font-mono text-sm font-medium tracking-[0.18em] text-[#171714]">
                  FIRST20
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING PLANS */}
      <section className="bg-[#FFFEF9] py-16 sm:py-24">
        <div className="nc-container">
          <SectionHeading
            eyebrow="Choose your plan"
            title="Pay once. Keep moving."
            description="Start with what you need today. Choose a higher tier when you need more ways to present your work."
          />

          <div className="mt-12 grid grid-cols-1 border-y border-[#DCD9D0] md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan, index) => {
              const Icon = plan.icon;

              return (
                <article
                  key={plan.name}
                  className={`relative flex flex-col border-b border-[#DCD9D0] px-5 py-9 transition-colors hover:bg-[#F5F3EC] sm:px-7 ${
                    index % 2 === 0 ? "md:border-r" : ""
                  } xl:border-b-0 xl:border-r xl:last:border-r-0`}
                >
                  {plan.popular && (
                    <div className="absolute left-5 top-0 -translate-y-1/2 flex items-center gap-2 bg-[#FFFEF9] pr-3 text-[9px] font-medium uppercase tracking-[0.18em] text-[#171714] sm:left-7">
                      <Star className="h-3 w-3 fill-current" />
                      Most popular
                    </div>
                  )}

                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77766E]">
                        0{index + 1} / Plan
                      </p>

                      <h3 className="mt-4 font-display text-3xl tracking-tight text-[#171714]">
                        {plan.name === "Elite" ? "Complete" : plan.name}
                      </h3>
                    </div>

                    <Icon className="h-5 w-5 text-[#77766E]" strokeWidth={1.4} />
                  </div>

                  <p className="mt-4 min-h-12 text-sm leading-6 text-[#66655E]">
                    {plan.description}
                  </p>

                  <div className="mt-5">
                    <DiscountPrice price={plan.price} />
                  </div>

                  <div className="my-7 h-px bg-[#DCD9D0]" />

                  <div className="flex-1 space-y-3">
                    {plan.features.map(feature => (
                      <div
                        key={feature}
                        className={`flex items-start gap-2.5 text-sm leading-5 ${
                          plan.name === "Elite" && feature === "Professional portfolio website"
                            ? "border border-[#DCD9D0] bg-[#F5F3EC] p-3 font-medium text-[#171714]"
                            : "text-[#33332E]"
                        }`}
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#171714]" />
                        <span>{feature}</span>
                      </div>
                    ))}

                    {plan.unavailable.map(feature => (
                      <div
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-5 text-[#A09E94]"
                      >
                        <X className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-9">
                    <Button
                      asChild
                      className="h-11 w-full rounded-none! border border-[#171714] bg-[#171714] text-[#FFFEF9] shadow-none transition-colors hover:bg-[#393832]"
                    >
                      <Link href={plan.href}>
                        Choose {plan.name}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col items-center justify-center gap-2 text-center text-xs leading-5 text-[#77766E] sm:flex-row">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#171714]" />
            <span>
              Prices shown reflect the 20% FIRST20 introductory discount. Coupon applies to your
              first eligible payment.
            </span>
          </div>
        </div>
      </section>

      {/* ELITE PORTFOLIO FEATURE */}
      <section className="border-y border-[#DCD9D0] bg-[#FFFEF9] py-16 sm:py-24">
        <div className="nc-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 border border-[#DCD9D0] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#55544D]">
              <Crown className="h-3.5 w-3.5" />
              Included with Elite
            </div>

            <h2 className="font-display text-4xl leading-tight tracking-tight text-[#171714] sm:text-5xl">
              Your resume is the start.
              <br />
              <span className="italic">Your portfolio is the next step.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#66655E] sm:text-base">
              Turn your resume information into a clean personal portfolio website you can share
              with recruiters, clients, and your professional network.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl border-y border-[#DCD9D0] md:grid-cols-3 md:divide-x md:divide-[#DCD9D0]">
            {[
              {
                icon: FileText,
                number: "01",
                title: "Create your resume",
                text: "Build your resume using NextCV's ATS templates and AI writing tools.",
              },
              {
                icon: Layers,
                number: "02",
                title: "Generate your portfolio",
                text: "Turn your resume information into a structured personal portfolio.",
              },
              {
                icon: Globe,
                number: "03",
                title: "Share one link",
                text: "Get a public portfolio link you can share on LinkedIn, WhatsApp or email.",
              },
            ].map(item => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="border-b border-[#DCD9D0] px-6 py-8 last:border-b-0 md:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#77766E]">{item.number}</span>
                    <Icon className="h-5 w-5 text-[#171714]" strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-8 font-display text-2xl text-[#171714]">{item.title}</h3>

                  <p className="mt-3 text-sm leading-6 text-[#66655E]">{item.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-8 max-w-3xl border border-[#DCD9D0] p-5 text-center">
            <p className="text-sm font-semibold text-[#171714]">
              Elite = Resume + Resume Sharing + Portfolio Website
            </p>
            <p className="mt-2 text-xs leading-5 text-[#66655E]">
              Present your professional profile online in one place.
            </p>
          </div>
        </div>
      </section>

      {/* RESUME SHARING AND PORTFOLIO */}
      <section className="bg-[#F5F3EC] py-16 sm:py-20">
        <div className="nc-container">
          <div className="grid border-y border-[#DCD9D0] lg:grid-cols-2 lg:divide-x lg:divide-[#DCD9D0]">
            <div className="border-b border-[#DCD9D0] px-6 py-9 lg:border-b-0 lg:px-10">
              <div className="flex items-center justify-between">
                <Globe className="h-6 w-6 text-[#171714]" strokeWidth={1.5} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77766E]">
                  Premium & Elite
                </span>
              </div>

              <h3 className="mt-8 font-display text-3xl text-[#171714]">Live Resume Sharing</h3>

              <p className="mt-4 text-sm leading-7 text-[#66655E]">
                Share your resume through a clean public web link such as{" "}
                <span className="font-semibold text-[#171714]">nextcv.in/r/your-name</span>.
              </p>

              <div className="mt-7 flex items-center gap-2 border-t border-[#DCD9D0] pt-4 text-xs font-semibold text-[#33332E]">
                <Check className="h-4 w-4 text-[#171714]" />
                LinkedIn & WhatsApp friendly
              </div>
            </div>

            <div className="px-6 py-9 lg:px-10">
              <div className="flex items-center justify-between">
                <Layers className="h-6 w-6 text-[#171714]" strokeWidth={1.5} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77766E]">
                  Elite only
                </span>
              </div>

              <h3 className="mt-8 font-display text-3xl text-[#171714]">Professional Portfolio</h3>

              <p className="mt-4 text-sm leading-7 text-[#66655E]">
                Turn your resume into a personal portfolio website with your experience, projects,
                skills, education and contact details.
              </p>

              <div className="mt-7 flex items-center gap-2 border-t border-[#DCD9D0] pt-4 text-xs font-semibold text-[#33332E]">
                <Check className="h-4 w-4 text-[#171714]" />
                Shareable portfolio link
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY NEXTCV */}
      <section className="border-b border-[#DCD9D0] bg-[#FFFEF9] py-16 sm:py-24">
        <div className="nc-container">
          <SectionHeading
            eyebrow="The NextCV difference"
            title="No subscriptions. No surprises."
            description="A straightforward way to create a professional resume without committing to a recurring plan."
          />

          <div className="mt-12 grid border-y border-[#DCD9D0] md:grid-cols-3 md:divide-x md:divide-[#DCD9D0]">
            {[
              {
                icon: ShieldCheck,
                number: "01",
                title: "One-time payment",
                text: "NextCV offers one-time payments from ₹49 with no surprise renewals or monthly subscription charges.",
              },
              {
                icon: Download,
                number: "02",
                title: "ATS-friendly PDF",
                text: "Download a clean PDF designed with readable structure and formatting for applicant tracking systems.",
              },
              {
                icon: Zap,
                number: "03",
                title: "AI writing tools",
                text: "Refine bullet points, draft professional summaries, and explore relevant skills with AI suggestions.",
              },
            ].map(item => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="border-b border-[#DCD9D0] px-6 py-8 last:border-b-0 md:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#77766E]">{item.number}</span>
                    <Icon className="h-5 w-5 text-[#171714]" strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-8 font-display text-2xl text-[#171714]">{item.title}</h3>

                  <p className="mt-3 text-sm leading-6 text-[#66655E]">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="bg-[#FFFEF9] py-16 sm:py-24">
        <div className="nc-container">
          <SectionHeading
            eyebrow="Plan comparison"
            title="Know what you get."
            description="Compare the core features before choosing your plan."
          />

          <div className="mt-12">
            <div className="mb-4 flex items-center justify-between border-b border-[#DCD9D0] pb-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77766E]">
                Features by plan
              </p>
              <p className="text-xs text-[#77766E]">01 — 04</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-190 border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#DCD9D0]">
                    {[
                      "Plan",
                      "Price",
                      "Resume PDF",
                      "Sharing Link",
                      "Portfolio",
                      "Cover Letter",
                    ].map((heading, index) => (
                      <th
                        key={heading}
                        className={`px-5 py-4 text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E] ${
                          index === 0 ? "pl-0" : ""
                        }`}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {[
                    ["Basic", "₹49", "✓", "—", "—", "—"],
                    ["Standard", "₹99", "✓", "—", "—", "—"],
                    ["Premium", "₹199", "✓", "✓ Resume", "—", "—"],
                    [
                      "Elite",
                      "₹399",
                      "✓",
                      "✓ Resume",
                      "✓ Portfolio",
                      <Link
                        key="cl"
                        href="/ai-cover-letter-generator"
                        className="font-medium text-[#171714] underline decoration-[#B7B3A8] underline-offset-4 transition-colors hover:decoration-[#171714]"
                      >
                        Separate · ₹79
                      </Link>,
                    ],
                  ].map((row, rowIndex) => (
                    <tr key={row[0]} className="group border-b border-[#DCD9D0] last:border-0">
                      {row.map((cell, index) => (
                        <td
                          key={`${row[0]}-${index}`}
                          className={`px-5 py-6 text-sm ${
                            index === 0
                              ? "pl-0 font-display text-lg text-[#171714]"
                              : "text-[#66655E]"
                          } ${rowIndex === 3 ? "bg-[#F5F3EC]/60" : ""}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 max-w-xl text-xs leading-6 text-[#77766E]">
              All plans include resume PDF export. Sharing, portfolio, and cover letter options are
              available according to the plan details above.
            </p>
          </div>
        </div>
      </section>
      {/* COUPON BANNER */}
      <section className="bg-[#FFFEF9] py-16 sm:py-20">
        <div className="nc-container">
          <div className="relative overflow-hidden border-y border-[#DCD9D0] py-10 sm:py-14">
            {/* Subtle editorial detail */}
            <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 translate-x-1/3 -translate-y-1/3 rounded-full border border-[#DCD9D0]/70" />
            <div className="pointer-events-none absolute right-8 top-8 h-28 w-28 rounded-full border border-[#DCD9D0]/70" />

            <div className="relative grid gap-10 md:grid-cols-[1fr_auto] md:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#171714]" />
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#77766E]">
                    Introductory offer
                  </p>
                </div>

                <h2 className="mt-6 max-w-xl font-display text-3xl leading-[1.12] tracking-tight text-[#171714] sm:text-4xl lg:text-5xl">
                  Make your next
                  <br className="hidden sm:block" /> application count.
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-[#66655E]">
                  Get 20% off your first eligible payment with coupon FIRST20. Choose your plan and
                  apply it at checkout.
                </p>
              </div>

              <div className="relative w-full max-w-xs md:w-64">
                <div className="border border-[#DCD9D0] bg-[#F5F3EC] px-6 py-7 text-center">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#77766E]">
                    Coupon code
                  </p>

                  <p className="mt-3 font-mono text-2xl font-medium tracking-[0.14em] text-[#171714]">
                    FIRST20
                  </p>

                  <div className="mx-auto my-4 h-px w-12 bg-[#DCD9D0]" />

                  <p className="font-display text-2xl italic text-[#171714]">20% off</p>
                </div>

                <p className="mt-3 text-center text-[10px] uppercase tracking-[0.16em] text-[#77766E]">
                  Apply at checkout
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#DCD9D0] bg-[#F5F3EC] py-16 sm:py-24">
        <div className="nc-container">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <HelpCircle className="mx-auto h-5 w-5 text-[#171714]" strokeWidth={1.5} />
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#77766E]">
                Need to know
              </p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-[#171714] sm:text-4xl">
                Pricing questions, answered.
              </h2>
            </div>

            <div className="divide-y divide-[#DCD9D0] border-y border-[#DCD9D0]">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold text-[#171714]">
                    <span className="flex items-start gap-4">
                      <span className="pt-0.5 font-mono text-[10px] text-[#77766E]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{faq.question}</span>
                    </span>

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center  text-[#171714] transition-transform group-open:rotate-45">
                      <span className="text-lg leading-none">+</span>
                    </span>
                  </summary>

                  <p className="mt-4 pl-8 text-sm leading-7 text-[#66655E]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-[#DCD9D0] bg-[#FFFEF9] py-20 sm:py-28">
        <div className="nc-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#171714]" />
              <Sparkles className="h-4 w-4 text-[#171714]" />
              <span className="h-px w-8 bg-[#171714]" />
            </div>

            <h2 className="font-display text-4xl leading-tight tracking-tight text-[#171714] sm:text-5xl">
              Your next opportunity
              <br />
              <span className="italic">starts on paper.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#66655E] sm:text-base">
              Build your ATS-friendly resume from ₹49. Use FIRST20 for 20% off your first eligible
              payment. Pay once via UPI or card.
            </p>

            <Button
              asChild
              className="mt-8 h-12 rounded-none! bg-[#171714] px-7 text-sm font-semibold text-[#FFFEF9] shadow-none transition-colors hover:bg-[#393832]"
            >
              <Link href="/templates">
                Browse Templates
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-[#66655E]">
              <span className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#171714]" />
                One-time payment
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#171714]" />
                ATS-friendly PDF
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#171714]" />
                FIRST20 available
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
