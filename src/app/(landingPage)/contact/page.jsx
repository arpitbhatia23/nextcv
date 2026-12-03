import ContactForm from "@/modules/contact/components/ContactForm";
import { createSeoMetadata } from "@/shared/utils/seo";
import { Mail, MessageSquare, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = createSeoMetadata({
  title: "Contact NextCV | Get Help with Your Resume & Career Tools",
  description:
    "Have a question about NextCV? Get help with your resume, account, payments, templates, AI tools, and other career-related services.",
  path: "/contact",
  keywords: ["contact nextcv", "resume builder support", "nextcv help"],
});

export const revalidate = 86400;

export default function ContactPage() {
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Contact us",
    url: "https://www.nextcv.in/contact",
    isPartOf: {
      "@type": "WebSite",
      name: "NextCV",
      url: "https://www.nextcv.in",
    },
    mainEntity: {
      "@type": "Organization",
      name: "NextCV",
      url: "https://www.nextcv.in",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdSchema),
        }}
      />

      <main className="min-h-screen bg-[#FFFEF9] text-[#171714] font-sans selection:bg-[#EAE5D9] selection:text-[#171714]">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
              <MessageSquare className="h-4 w-4" />
              Contact NextCV
            </div>

            <h1 className="font-display text-4xl font-normal leading-[1.08] tracking-tight text-[#171714] sm:text-5xl lg:text-6xl">
              Questions about your resume?
              <span className="mt-1 block italic text-[#77766E]">We’re here to help.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#66655E] sm:text-lg">
              Need help with your resume, account, payment, or one of our career tools? Send us a
              message and the NextCV team will get back to you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="mailto:help@nextcv.in"
                className="inline-flex items-center gap-2 bg-[#171714] px-6 py-3 text-sm font-semibold text-[#FFFEF9] transition-colors hover:bg-[#393832]"
              >
                Email support
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 border border-[#DCD9D0] px-6 py-3 text-sm font-medium text-[#171714] transition-colors hover:bg-[#F5F3EC]"
              >
                View pricing
              </Link>
            </div>
          </div>

          {/* Contact details */}
          <div className="mt-12 grid border-y border-[#DCD9D0] sm:grid-cols-3">
            <div className="flex items-start gap-4 py-6 sm:pr-6">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-[#77766E]" />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#77766E]">
                  Email support
                </p>
                <a
                  href="mailto:help@nextcv.in"
                  className="mt-2 inline-block text-sm font-medium text-[#171714] underline decoration-[#DCD9D0] underline-offset-4 hover:decoration-[#171714]"
                >
                  help@nextcv.in
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-[#DCD9D0] py-6 sm:border-l sm:border-t-0 sm:px-6">
              <span className="mt-0.5 text-xl font-medium text-[#77766E]">₹</span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#77766E]">
                  Resume downloads
                </p>
                <p className="mt-2 text-sm font-medium text-[#171714]">₹49 – ₹399</p>
                <p className="mt-1 text-xs text-[#77766E]">One-time plans</p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-[#DCD9D0] py-6 sm:border-l sm:border-t-0 sm:pl-6">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#77766E]" />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#77766E]">
                  Simple pricing
                </p>
                <p className="mt-2 text-sm font-medium text-[#171714]">No monthly subscription</p>
                <p className="mt-1 text-xs text-[#77766E]">Pay once for your download</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact form and support information */}
        <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_300px]">
            {/* Form */}
            <div className="min-w-0">
              <div className="mb-8">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Send us a message
                </p>
                <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-[#171714] sm:text-4xl">
                  How can we help?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#66655E] sm:text-base">
                  Share a few details about your question so we can understand what you need help
                  with.
                </p>
              </div>

              <div className="border-t border-[#DCD9D0] pt-8">
                <ContactForm />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-10">
              {/* Direct email */}
              <div className="border-t border-[#DCD9D0] pt-6">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#77766E]" />
                  <h3 className="text-sm font-semibold text-[#171714]">Direct email support</h3>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#66655E]">
                  Prefer email? Contact us directly about your resume download, account, payment, or
                  another issue.
                </p>

                <a
                  href="mailto:help@nextcv.in"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#171714] underline decoration-[#DCD9D0] underline-offset-4 transition-colors hover:decoration-[#171714]"
                >
                  help@nextcv.in
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Helpful links */}
              <div className="border-t border-[#DCD9D0] pt-6">
                <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Helpful links
                </h3>

                <nav className="mt-4 divide-y divide-[#EAE7DF]">
                  <Link
                    href="/pricing"
                    className="group flex items-center justify-between gap-4 py-4 text-sm text-[#34342F] transition-colors hover:text-[#77766E]"
                  >
                    <span>Pricing details</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href="/privacy-policy"
                    className="group flex items-center justify-between gap-4 py-4 text-sm text-[#34342F] transition-colors hover:text-[#77766E]"
                  >
                    <span>Privacy policy</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href="/terms"
                    className="group flex items-center justify-between gap-4 py-4 text-sm text-[#34342F] transition-colors hover:text-[#77766E]"
                  >
                    <span>Terms of service</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                </nav>
              </div>

              {/* Location */}
              <div className="border-t border-[#DCD9D0] pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#77766E]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#171714]">
                      Himachal Pradesh, India
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#77766E]">
                      Remote-first operations team
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="border-t border-[#DCD9D0] bg-[#F5F3EC]">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
            <div>
              <h2 className="font-display text-2xl font-normal tracking-tight text-[#171714] sm:text-3xl">
                Keep moving toward your next opportunity.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#66655E]">
                Build your resume, review your ATS feedback, and prepare for your next application
                with NextCV.
              </p>
            </div>

            <Link
              href="/ai-resume-builder"
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#171714] px-6 py-3 text-sm font-semibold text-[#FFFEF9] transition-colors hover:bg-[#393832]"
            >
              Build your resume
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
