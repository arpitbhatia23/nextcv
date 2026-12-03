import Link from "next/link";
import { Scale, MapPin } from "lucide-react";
import PrivacyPreferencesButton from "@/shared/components/PrivacyPreferencesButton";

export const metadata = {
  title: "Terms & Conditions - NextCV",
  description:
    "Review NextCV's terms and conditions of use for our AI resume builder and career tools platform.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.nextcv.in/terms",
  },
};

export default function TermsPage() {
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms & Conditions",
    url: "https://www.nextcv.in/terms",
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

  const sections = [
    { id: "agreement", title: "Agreement & Acceptance" },
    { id: "services", title: "Platform Services" },
    { id: "ai-limitations", title: "AI & Accuracy" },
    { id: "public-sharing", title: "Public Sharing" },
    { id: "transactions", title: "Pricing & Transactions" },
    { id: "refunds", title: "Cancellation & Refunds" },
    { id: "privacy-data", title: "Privacy & Data" },
    { id: "indemnity", title: "Liability & Indemnity" },
    { id: "jurisdiction", title: "Governing Law" },
    { id: "contact", title: "Contact Details" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdSchema),
        }}
      />

      <main className="relative min-h-screen overflow-hidden bg-[#FFFEF9] font-sans text-[#171714] selection:bg-[#E7E3D8] selection:text-[#171714]">
        {/* Hero */}
        <section className="mx-auto max-w-7xl border-b border-[#DCD9D0] px-5 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-32 lg:px-10">
          <div className="max-w-4xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-[#DCD9D0] text-[#66655E]">
                <Scale className="h-4 w-4" />
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#66655E]">
                Terms of use
              </span>
            </div>

            <h1 className="font-display text-4xl leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-7xl">
              Terms & Conditions
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-[#66655E] sm:text-lg sm:leading-8">
              The terms that apply when you use NextCV to create resumes, explore career tools, and
              prepare for your next application.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#77766E]">
              <span>Last updated: March 2026</span>
              <span className="hidden h-1 w-1 rounded-full bg-[#B8B5AC] sm:block" />
              <span>Applicable Indian laws</span>
            </div>
          </div>
        </section>

        {/* Main content */}
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Contents navigation */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-24">
                <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                  On this page
                </p>

                <nav className="space-y-0.5">
                  {sections.map((section, index) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="group flex items-start gap-3 border-l border-[#DCD9D0] py-2.5 pl-4 text-xs leading-5 text-[#66655E] transition-colors hover:border-[#171714] hover:text-[#171714]"
                    >
                      <span className="font-mono text-[10px] text-[#A09D94]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  ))}
                </nav>

                <div className="mt-8 border-t border-[#DCD9D0] pt-5">
                  <Link
                    href="/privacy-policy"
                    className="text-xs text-[#171714] underline decoration-[#B8B5AC] underline-offset-4 transition-colors hover:decoration-[#171714]"
                  >
                    Read our Privacy Policy
                  </Link>

                  <div className="mt-4">
                    <PrivacyPreferencesButton className="text-xs text-[#77766E] underline decoration-[#DCD9D0] underline-offset-4 transition-colors hover:text-[#171714] hover:decoration-[#171714]" />
                  </div>
                </div>
              </div>
            </aside>

            {/* Legal text */}
            <div className="space-y-10 text-sm leading-7 text-[#55544E] sm:text-[15px] sm:leading-8 lg:col-span-9">
              {/* Intro */}
              <section className="border-b border-[#DCD9D0] pb-10">
                <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#77766E]">
                  Introduction
                </p>

                <p>
                  This electronic record is generated by a computer system and does not require any
                  physical or digital signatures. It is published in accordance with the provisions
                  of Rule 3(1) of the Information Technology (Intermediary Guidelines and Digital
                  Media Ethics Code) Rules, 2021.
                </p>

                <p className="mt-5">
                  The platform <strong className="font-medium text-[#171714]">NextCV.in</strong> is
                  owned and operated by its founders.
                </p>

                <div className="mt-7 flex items-start gap-4 border-y border-[#DCD9D0] py-5">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#77766E]" />

                  <div>
                    <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#77766E]">
                      Operating address
                    </p>
                    <p className="text-sm leading-6 text-[#171714]">
                      Village Arth, Post Office Jalag, Tehsil Jaisinghpur, District Kangra, Himachal
                      Pradesh, 176094, India.
                    </p>
                  </div>
                </div>
              </section>

              {/* 1 */}
              <section id="agreement" className="scroll-mt-24 border-b border-[#DCD9D0] pb-10">
                <SectionHeading number="01">Agreement & Acceptance of Terms</SectionHeading>

                <p>
                  By creating an account, building a resume, or using NextCV services, you agree to
                  be bound by these Terms & Conditions. If you do not agree to these terms, please
                  do not use our services.
                </p>
              </section>

              {/* 2 */}
              <section id="services" className="scroll-mt-24 border-b border-[#DCD9D0] pb-10">
                <SectionHeading number="02">
                  Platform Services & User Responsibilities
                </SectionHeading>

                <ul className="space-y-5">
                  <LegalListItem title="Truthful representation">
                    You are solely responsible for the authenticity, accuracy, and truthfulness of
                    all qualifications, employment records, grades, and technical skills entered in
                    your resume or portfolio. NextCV does not verify external credentials.
                  </LegalListItem>

                  <LegalListItem title="Lawful usage">
                    You agree not to upload defamatory, fraudulent, infringing, or malicious
                    content, nor use NextCV to generate deceptive job application materials.
                  </LegalListItem>

                  <LegalListItem title="Account integrity">
                    You are responsible for maintaining the confidentiality of your Google
                    authentication credentials and all actions taken under your account.
                  </LegalListItem>
                </ul>
              </section>

              {/* 3 */}
              <section id="ai-limitations" className="scroll-mt-24 border-b border-[#DCD9D0] pb-10">
                <SectionHeading number="03">
                  AI-Generated Content & Accuracy Disclaimer
                </SectionHeading>

                <p>
                  NextCV integrates automated artificial intelligence tools to suggest bullet
                  points, summaries, and cover letter drafts. You acknowledge and agree that:
                </p>

                <ul className="mt-5 space-y-4">
                  <LegalListItem>
                    AI recommendations are assistive drafting suggestions and may occasionally
                    contain inaccuracies or exaggerated wording.
                  </LegalListItem>

                  <LegalListItem>
                    You must review, verify, and personalize all AI-generated drafts prior to
                    submitting them to prospective employers.
                  </LegalListItem>

                  <LegalListItem>
                    NextCV provides no guarantee that an AI-generated resume or cover letter will
                    pass any particular corporate ATS or result in job interviews or employment
                    offers.
                  </LegalListItem>
                </ul>
              </section>

              {/* 4 */}
              <section id="public-sharing" className="scroll-mt-24 border-b border-[#DCD9D0] pb-10">
                <SectionHeading number="04">Public Sharing & Privacy Controls</SectionHeading>

                <p>
                  When you explicitly choose to generate a public resume link{" "}
                  <code className="border border-[#DCD9D0] bg-[#F5F3EC] px-1.5 py-0.5 font-mono text-xs text-[#171714]">
                    /r/[slug]
                  </code>{" "}
                  or portfolio{" "}
                  <code className="border border-[#DCD9D0] bg-[#F5F3EC] px-1.5 py-0.5 font-mono text-xs text-[#171714]">
                    /p/[slug]
                  </code>
                  , you understand that anyone with access to that URL can view the rendered
                  content.
                </p>

                <p className="mt-5">
                  You retain full control to pause public sharing at any time via the modal in your
                  dashboard, displaying a private notice to subsequent visitors, or to permanently
                  delete the share link from NextCV servers.
                </p>
              </section>

              {/* 5 */}
              <section id="transactions" className="scroll-mt-24 border-b border-[#DCD9D0] pb-10">
                <SectionHeading number="05">
                  Pricing, Transactions & Digital Deliveries
                </SectionHeading>

                <p>
                  NextCV operates on a transparent,{" "}
                  <strong className="font-medium text-[#171714]">
                    one-time payment model per resume template
                  </strong>{" "}
                  (Basic ₹49, Standard ₹99, Premium ₹199, Elite ₹399). There are no hidden recurring
                  monthly subscriptions. All prices are denominated in Indian Rupees (INR) and
                  processed via authorized payment aggregators (e.g. Razorpay).
                </p>
              </section>

              {/* 6 */}
              <section id="refunds" className="scroll-mt-24 border-b border-[#DCD9D0] pb-10">
                <SectionHeading number="06">Cancellation & Refund Policy</SectionHeading>

                <div className="border-l-2 border-[#171714] pl-5 sm:pl-6">
                  <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.14em] text-[#77766E]">
                    Digital products & immediate service delivery
                  </p>

                  <p>
                    Because resume documents, AI generations, and high-resolution PDF download links
                    are provisioned and delivered immediately upon successful transaction
                    verification,{" "}
                    <strong className="font-medium text-[#171714]">
                      payments are non-refundable once download access has been unlocked
                    </strong>
                    .
                  </p>

                  <p className="mt-5">
                    If an amount was debited from your account due to a payment gateway error
                    without generating an unlocked download, please write to{" "}
                    <a
                      href="mailto:help@nextcv.in"
                      className="text-[#171714] underline decoration-[#B8B5AC] underline-offset-4 hover:decoration-[#171714]"
                    >
                      help@nextcv.in
                    </a>{" "}
                    with your transaction ID for prompt reconciliation.
                  </p>
                </div>
              </section>

              {/* 7 */}
              <section id="privacy-data" className="scroll-mt-24 border-b border-[#DCD9D0] pb-10">
                <SectionHeading number="07">Data Protection & Privacy Rights</SectionHeading>

                <p>
                  We process personal data strictly in compliance with India&apos;s Digital Personal
                  Data Protection (DPDP) Act, 2023 and our detailed{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-[#171714] underline decoration-[#B8B5AC] underline-offset-4 hover:decoration-[#171714]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>

                <p className="mt-5">
                  General usage of NextCV does not constitute blanket consent to optional
                  advertising or session replay tracking. You can manage your analytics choices at
                  any time using our{" "}
                  <PrivacyPreferencesButton className="text-[#171714] underline decoration-[#B8B5AC] underline-offset-4 hover:decoration-[#171714]" />
                  .
                </p>
              </section>

              {/* 8 */}
              <section id="indemnity" className="scroll-mt-24 border-b border-[#DCD9D0] pb-10">
                <SectionHeading number="08">Indemnity & Limitation of Liability</SectionHeading>

                <p>
                  To the maximum extent permitted under applicable Indian law, NextCV and its
                  operators shall not be liable for any indirect, incidental, consequential, or
                  punitive damages arising out of your use of or inability to use the platform,
                  hiring rejections, or recruitment decisions made by third-party recruiters.
                </p>
              </section>

              {/* 9 */}
              <section id="jurisdiction" className="scroll-mt-24 border-b border-[#DCD9D0] pb-10">
                <SectionHeading number="09">Governing Law & Dispute Resolution</SectionHeading>

                <p>
                  These Terms shall be governed by and interpreted in accordance with the laws of
                  India. Any legal dispute, controversy, or claim arising out of or relating to
                  these terms shall be subject to the exclusive jurisdiction of the competent courts
                  in Jaisinghpur, District Kangra, Himachal Pradesh, India.
                </p>
              </section>

              {/* 10 */}
              <section id="contact" className="scroll-mt-24 border-b border-[#DCD9D0] pb-10">
                <SectionHeading number="10">Contact & Operator Details</SectionHeading>

                <p>
                  If you have inquiries, feedback, or legal questions concerning these Terms, please
                  contact our support team at{" "}
                  <a
                    href="mailto:help@nextcv.in"
                    className="text-[#171714] underline decoration-[#B8B5AC] underline-offset-4 hover:decoration-[#171714]"
                  >
                    help@nextcv.in
                  </a>{" "}
                  or visit our{" "}
                  <Link
                    href="/contact"
                    className="text-[#171714] underline decoration-[#B8B5AC] underline-offset-4 hover:decoration-[#171714]"
                  >
                    Contact Page
                  </Link>
                  .
                </p>
              </section>

              {/* Footer links */}
              <div className="flex flex-wrap items-center justify-between gap-5 pt-2">
                <Link
                  href="/privacy-policy"
                  className="text-xs text-[#66655E] transition-colors hover:text-[#171714]"
                >
                  Privacy Policy <span aria-hidden="true">↗</span>
                </Link>

                <Link
                  href="/"
                  className="text-xs text-[#66655E] transition-colors hover:text-[#171714]"
                >
                  Back to NextCV <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

function SectionHeading({ number, children }) {
  return (
    <div className="mb-5 flex items-start gap-4 sm:gap-6">
      <span className="mt-1 font-mono text-[11px] text-[#99968D]">{number}</span>

      <h2 className="font-display text-2xl leading-tight tracking-[-0.025em] text-[#171714] sm:text-3xl">
        {children}
      </h2>
    </div>
  );
}

function LegalListItem({ title, children }) {
  return (
    <li className="list-none">
      <div className="flex items-start gap-3">
        <span className="mt-2.75 h-1 w-1 shrink-0 rounded-full bg-[#99968D]" />

        <p>
          {title && <strong className="font-medium text-[#171714]">{title}: </strong>}
          {children}
        </p>
      </div>
    </li>
  );
}
