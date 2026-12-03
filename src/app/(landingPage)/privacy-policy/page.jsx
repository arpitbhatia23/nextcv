import { ShieldCheck, AlertTriangle, Eye, Database, Cpu, Lock } from "lucide-react";
import Link from "next/link";
import PrivacyPreferencesButton from "@/shared/components/PrivacyPreferencesButton";

export const metadata = {
  title: "Privacy Policy | NextCV – Data Protection & Privacy Notice",
  description:
    "Learn how NextCV collects, processes, and protects your personal data under India's Digital Personal Data Protection (DPDP) Act, 2023 and DPDP Rules, 2025.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.nextcv.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy",
    url: "https://www.nextcv.in/privacy-policy",
    description:
      "Privacy policy and data protection notice for NextCV under the Digital Personal Data Protection (DPDP) Act, 2023.",
    isPartOf: {
      "@type": "WebSite",
      name: "NextCV",
      url: "https://www.nextcv.in",
    },
    mainEntity: {
      "@type": "Organization",
      name: "NextCV",
      url: "https://www.nextcv.in",
      email: "help@nextcv.in",
    },
  };

  const sections = [
    { id: "overview", title: "Overview & Data Fiduciary" },
    { id: "collection", title: "Personal Data We Collect" },
    { id: "ai-processing", title: "Resume & AI Processing" },
    { id: "service-providers", title: "Third-Party Providers" },
    { id: "analytics-cookies", title: "Analytics & Cookies" },
    { id: "sharing-controls", title: "Public Links & Sharing" },
    { id: "retention-deletion", title: "Retention & Deletion" },
    { id: "security", title: "Data Security" },
    { id: "user-rights", title: "Rights & Grievances" },
    { id: "updates", title: "Policy Updates" },
  ];

  const sectionHeading = "font-display text-2xl sm:text-3xl tracking-tight text-[#171714]";

  const bodyText = "text-sm sm:text-base leading-7 text-[#66655E]";

  const detailRow = "border-t border-[#DCD9D0] py-5";

  const infoItem = "space-y-2 border-t border-[#DCD9D0] pt-4";

  const contactLink =
    "text-[#171714] underline underline-offset-4 decoration-[#B8B5AA] hover:decoration-[#171714]";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdSchema),
        }}
      />

      <main className="min-h-screen bg-[#FFFEF9] text-[#171714] selection:bg-[#E8E5DB] selection:text-[#171714]">
        {/* Hero */}
        <section className="mx-auto max-w-7xl border-b border-[#DCD9D0] px-5 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-32 lg:px-10">
          <div className="max-w-4xl">
            <div className="mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
              <ShieldCheck className="h-4 w-4" />
              <span>Privacy & Data Protection</span>
            </div>

            <h1 className="font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Privacy
              <br />
              <span className="italic text-[#77766E]">Policy.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-7 text-[#66655E] sm:text-lg sm:leading-8">
              This Privacy Notice explains how NextCV collects, processes, protects, and handles
              your personal data in accordance with India&apos;s Digital Personal Data Protection
              (DPDP) Act, 2023 and DPDP Rules, 2025.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#DCD9D0] pt-5 text-xs text-[#77766E]">
              <span>Last updated: March 2026</span>
              <span>India</span>
              <span>NextCV</span>
            </div>
          </div>
        </section>

        {/* Main content */}
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Sidebar */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-24">
                <p className="mb-5 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  On this page
                </p>

                <nav className="space-y-1">
                  {sections.map((section, index) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="group flex items-start gap-3 border-l border-[#DCD9D0] py-2 pl-4 text-sm text-[#77766E] transition-colors hover:border-[#171714] hover:text-[#171714]"
                    >
                      <span className="mt-0.5 text-[10px] tabular-nums text-[#A09D93]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  ))}
                </nav>

                <div className="mt-8 border-t border-[#DCD9D0] pt-5">
                  <p className="mb-3 text-xs leading-5 text-[#77766E]">
                    You can review or change your optional analytics choices at any time.
                  </p>

                  <PrivacyPreferencesButton className="flex w-full items-center justify-center gap-2 border border-[#DCD9D0] px-4 py-3 text-sm font-medium text-[#171714] transition-colors hover:border-[#171714] hover:bg-[#F5F3EC]" />
                </div>
              </div>
            </aside>

            {/* Policy content */}
            <div className="lg:col-span-9">
              <div className="mb-14 border-y border-[#DCD9D0] py-6 sm:py-8">
                <p className={bodyText}>
                  This Privacy Policy constitutes a formal notice under Section 5 of the{" "}
                  <strong className="font-semibold text-[#171714]">
                    Digital Personal Data Protection Act, 2023 (&quot;DPDP Act&quot;)
                  </strong>{" "}
                  and applicable rules. NextCV (&quot;Platform&quot;, &quot;we&quot;,
                  &quot;our&quot;, or &quot;us&quot;) operates as a <strong>Data Fiduciary</strong>{" "}
                  regarding the personal data you furnish while using our services.
                </p>

                <p className={`${bodyText} mt-4`}>
                  We are committed to processing your personal data lawfully, transparently, and
                  only for specific, explicit, and legitimate purposes relating to resume creation,
                  AI drafting, portfolio building, and digital downloads.
                </p>
              </div>

              {/* 1. Overview */}
              <section id="overview" className="scroll-mt-24 border-t border-[#DCD9D0] pt-8">
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Section 01
                </p>

                <h2 className={sectionHeading}>Overview & Data Fiduciary Details</h2>

                <p className={`${bodyText} mt-5`}>
                  The platform <strong className="font-semibold text-[#171714]">NextCV.in</strong>{" "}
                  is an online resume-building service operated in India.
                </p>

                <div className="mt-7">
                  <div className={detailRow}>
                    <p className="text-xs uppercase tracking-wider text-[#77766E]">Entity Name</p>
                    <p className="mt-1 text-sm font-medium">NextCV</p>
                  </div>

                  <div className={detailRow}>
                    <p className="text-xs uppercase tracking-wider text-[#77766E]">
                      Primary Contact & Support
                    </p>
                    <a
                      href="mailto:help@nextcv.in"
                      className={`${contactLink} mt-1 inline-block text-sm`}
                    >
                      help@nextcv.in
                    </a>
                  </div>

                  <div className={detailRow}>
                    <p className="text-xs uppercase tracking-wider text-[#77766E]">
                      Registered Address
                    </p>
                    <p className="mt-1 text-sm leading-6 text-[#66655E]">
                      Village Arth, Post Office Jalag, Tehsil Jaisinghpur, District Kangra, Himachal
                      Pradesh, 176094, India.
                    </p>
                  </div>

                  <div className={detailRow}>
                    <p className="text-xs uppercase tracking-wider text-[#77766E]">
                      Grievance Officer
                    </p>
                    <p className="mt-1 text-sm text-[#66655E]">
                      Grievance Redressal Officer, NextCV
                    </p>
                    <a
                      href="mailto:help@nextcv.in?subject=DPDP%20Grievance"
                      className={`${contactLink} mt-1 inline-block text-sm`}
                    >
                      help@nextcv.in
                    </a>
                  </div>
                </div>
              </section>

              {/* 2. Data collection */}
              <section
                id="collection"
                className="mt-14 scroll-mt-24 border-t border-[#DCD9D0] pt-8"
              >
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Section 02
                </p>

                <h2 className={sectionHeading}>Personal Data We Collect</h2>

                <p className={`${bodyText} mt-5`}>
                  Under the DPDP Act, personal data is processed either on the basis of your
                  explicit consent (Section 6) or for certain legitimate uses as recognized by law
                  (Section 7). We collect:
                </p>

                <div className="mt-8 grid gap-x-8 sm:grid-cols-2">
                  <div className={infoItem}>
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <Database className="h-4 w-4 text-[#77766E]" />
                      Account & Profile Information
                    </h3>
                    <p className="text-sm leading-6 text-[#66655E]">
                      When signing in via Google NextAuth or email registration: your name, email
                      address, profile avatar, and account authentication identifiers.
                    </p>
                    <p className="text-xs leading-5 text-[#77766E]">
                      Purpose: User authentication, session management, and dashboard access.
                    </p>
                  </div>

                  <div className={infoItem}>
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <Eye className="h-4 w-4 text-[#77766E]" />
                      Resume & Career Content
                    </h3>
                    <p className="text-sm leading-6 text-[#66655E]">
                      Contact details (phone number, physical city/address), educational background,
                      employment history, project descriptions, skills, certifications, and
                      LinkedIn/GitHub URLs.
                    </p>
                    <p className="text-xs leading-5 text-[#77766E]">
                      Purpose: Template formatting, PDF generation, and cover-letter tailoring.
                    </p>
                  </div>

                  <div className={infoItem}>
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <Cpu className="h-4 w-4 text-[#77766E]" />
                      Uploaded Documents & Parsing
                    </h3>
                    <p className="text-sm leading-6 text-[#66655E]">
                      Files you upload (.pdf or .docx up to 5 MB) for parsing into the resume editor
                      or AI cover letter generator.
                    </p>
                    <p className="text-xs leading-5 text-[#77766E]">
                      Purpose: Temporary text extraction; uploaded raw files are parsed and not
                      retained longer than necessary.
                    </p>
                  </div>

                  <div className={infoItem}>
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <Lock className="h-4 w-4 text-[#77766E]" />
                      Transaction & Payment Records
                    </h3>
                    <p className="text-sm leading-6 text-[#66655E]">
                      Razorpay order ID, payment ID, transaction amounts, timestamps, and coupon
                      codes used.
                    </p>
                    <p className="text-xs leading-5 text-[#77766E]">
                      Purpose: Statutory accounting, fraud prevention, and template download access.
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-y border-[#DCD9D0] py-5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#77766E]" />
                    <div>
                      <h3 className="text-sm font-semibold">Payment Safety Notice</h3>
                      <p className="mt-2 text-sm leading-6 text-[#66655E]">
                        NextCV never collects, stores, or sees your bank account passwords, UPI
                        PINs, credit/debit card numbers, or CVVs. All monetary transactions are
                        processed directly by RBI-licensed payment aggregators (Razorpay).
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 3. AI processing */}
              <section
                id="ai-processing"
                className="mt-14 scroll-mt-24 border-t border-[#DCD9D0] pt-8"
              >
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Section 03
                </p>

                <h2 className={sectionHeading}>Resume Data, Portfolios & AI Processing</h2>

                <p className={`${bodyText} mt-5`}>
                  NextCV utilizes artificial intelligence (including Google Gemini AI and Groq Llama
                  models) to help draft summaries, optimize bullet points, and generate personalized
                  cover letters.
                </p>

                <div className="mt-7">
                  <div className={detailRow}>
                    <h3 className="text-sm font-semibold">User-Initiated Only</h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      AI generation operates strictly when you request assistance (e.g. clicking
                      &quot;Improve with AI&quot; or &quot;Generate Cover Letter&quot;).
                    </p>
                  </div>

                  <div className={detailRow}>
                    <h3 className="text-sm font-semibold">No Public Model Training</h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      Your private resume drafts and personal documents are processed via enterprise
                      API endpoints and are not utilized to train public foundational AI models.
                    </p>
                  </div>

                  <div className={detailRow}>
                    <h3 className="text-sm font-semibold">Human Review Required</h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      AI output is a draft. You maintain sole responsibility for reviewing and
                      verifying the accuracy of all qualifications and claims prior to submitting
                      resumes to employers.
                    </p>
                  </div>
                </div>
              </section>

              {/* 4. Service providers */}
              <section
                id="service-providers"
                className="mt-14 scroll-mt-24 border-t border-[#DCD9D0] pt-8"
              >
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Section 04
                </p>

                <h2 className={sectionHeading}>Third-Party Service Providers</h2>

                <p className={`${bodyText} mt-5`}>
                  To deliver secure web services, we engage trusted third-party technology providers
                  under strict data-protection and confidentiality obligations:
                </p>

                <div className="mt-7 overflow-x-auto">
                  <table className="w-full min-w-150 border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-y border-[#DCD9D0] text-xs uppercase tracking-wider text-[#77766E]">
                        <th className="py-4 pr-5 font-medium">Provider</th>
                        <th className="py-4 pr-5 font-medium">Role / Purpose</th>
                        <th className="py-4 font-medium">Data Shared</th>
                      </tr>
                    </thead>
                    <tbody className="text-[#66655E]">
                      {[
                        [
                          "MongoDB Atlas",
                          "Encrypted Database Hosting",
                          "User accounts, saved resumes, cover letter drafts",
                        ],
                        [
                          "Google Cloud / NextAuth",
                          "OAuth Sign-in & Authentication",
                          "Email address, verified profile name, avatar",
                        ],
                        [
                          "Razorpay (India)",
                          "Payment Gateway & Invoicing",
                          "Order amount, email, phone (for invoice delivery)",
                        ],
                        [
                          "Google Gemini & Groq",
                          "AI Text & Bullet Suggestion API",
                          "Role description, skills, bullet prompt text",
                        ],
                        [
                          "PostHog, GA4, Clarity",
                          "Optional Product Analytics (Consented)",
                          "Aggregated interaction events, device type, traffic sources",
                        ],
                      ].map(row => (
                        <tr key={row[0]} className="border-b border-[#DCD9D0]">
                          <td className="py-4 pr-5 align-top font-medium text-[#171714]">
                            {row[0]}
                          </td>
                          <td className="py-4 pr-5 align-top">{row[1]}</td>
                          <td className="py-4 align-top leading-6">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 5. Analytics */}
              <section
                id="analytics-cookies"
                className="mt-14 scroll-mt-24 border-t border-[#DCD9D0] pt-8"
              >
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Section 05
                </p>

                <h2 className={sectionHeading}>Analytics, Cookies & Tracking Consent</h2>

                <p className={`${bodyText} mt-5`}>
                  NextCV employs an explicit, opt-in consent model for optional analytics tools in
                  compliance with DPDP principles:
                </p>

                <div className="mt-7">
                  <div className={detailRow}>
                    <h3 className="text-sm font-semibold">Default Non-Tracking State</h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      When you first visit NextCV, optional analytics scripts (PostHog, Google
                      Analytics 4, and Microsoft Clarity) remain{" "}
                      <strong>completely disabled</strong>. No optional cookies or tracking beacons
                      are stored until you make an affirmative choice.
                    </p>
                  </div>

                  <div className={detailRow}>
                    <h3 className="text-sm font-semibold">Scope of Optional Tools</h3>
                    <ul className="mt-3 space-y-3 text-sm leading-6 text-[#66655E]">
                      <li>
                        <strong className="text-[#171714]">PostHog:</strong> Evaluates funnel
                        completion rates and product usability. Input fields are masked, and session
                        tracking does not record passwords or raw credit card data.
                      </li>
                      <li>
                        <strong className="text-[#171714]">Google Analytics 4 (GA4):</strong>{" "}
                        Aggregates page view statistics and visitor acquisition channels with IP
                        anonymization active.
                      </li>
                      <li>
                        <strong className="text-[#171714]">Microsoft Clarity:</strong> Provides
                        aggregated click heatmaps and session replay with full input masking to
                        ensure sensitive resume text is not stored in heatmaps.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-y border-[#DCD9D0] py-6">
                  <h3 className="text-base font-semibold">Manage or Withdraw Your Consent</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#66655E]">
                    You can modify your analytics choices or withdraw consent at any time without
                    impacting your resume editing or account access.
                  </p>

                  <PrivacyPreferencesButton className="mt-5 inline-flex items-center justify-center border border-[#171714] bg-[#171714] px-5 py-3 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]" />
                </div>
              </section>

              {/* 6. Public sharing */}
              <section
                id="sharing-controls"
                className="mt-14 scroll-mt-24 border-t border-[#DCD9D0] pt-8"
              >
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Section 06
                </p>

                <h2 className={sectionHeading}>Public Resume & Portfolio Sharing Controls</h2>

                <p className={`${bodyText} mt-5`}>
                  NextCV offers optional public sharing links for your resume{" "}
                  <code className="bg-[#F5F3EC] px-1.5 py-0.5 text-xs">/r/[slug]</code> and online
                  portfolio <code className="bg-[#F5F3EC] px-1.5 py-0.5 text-xs">/p/[slug]</code>.
                </p>

                <div className="mt-7">
                  <div className={detailRow}>
                    <h3 className="text-sm font-semibold">Explicit Generation</h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      Public links are never generated automatically. A shareable link is created
                      only when you explicitly click &quot;Generate Share Link&quot; or
                      &quot;Generate Portfolio&quot;.
                    </p>
                  </div>

                  <div className={detailRow}>
                    <h3 className="text-sm font-semibold">Pause Public Access</h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      You can pause public access at any moment by clicking &quot;Pause
                      Sharing&quot; in the share modal. While paused, visitors to your link see a
                      private status notice rather than your profile.
                    </p>
                  </div>

                  <div className={detailRow}>
                    <h3 className="text-sm font-semibold">Delete Public Link</h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      You can permanently delete the share record. Deleting the link removes the
                      public slug from our servers immediately.
                    </p>
                  </div>
                </div>
              </section>

              {/* 7. Retention */}
              <section
                id="retention-deletion"
                className="mt-14 scroll-mt-24 border-t border-[#DCD9D0] pt-8"
              >
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Section 07
                </p>

                <h2 className={sectionHeading}>Data Retention & Account Deletion</h2>

                <div className="mt-5">
                  <p className={bodyText}>
                    <strong className="font-semibold text-[#171714]">Retention Period:</strong> We
                    retain your resume drafts and account profile for as long as your account
                    remains active so you can update and re-download resumes in the future.
                    Financial transaction logs are preserved for the statutory period mandated under
                    Indian tax and accounting regulations.
                  </p>
                </div>

                <div className="mt-7">
                  <div className={detailRow}>
                    <h3 className="text-sm font-semibold">
                      Individual Resume Deletion — Implemented
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      You can delete any saved resume draft or cover letter draft at any time
                      directly from your dashboard via the delete button.
                    </p>
                  </div>

                  <div className={detailRow}>
                    <h3 className="text-sm font-semibold">Public Link Revocation — Implemented</h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      You can pause or delete public resume links and portfolio URLs at any time.
                    </p>
                  </div>

                  <div className={detailRow}>
                    <h3 className="text-sm font-semibold">
                      Full Account Deletion — Planned / Available on Request
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#66655E]">
                      Automated one-click account deletion is currently being finalized in the
                      dashboard. In the interim, you may exercise your statutory right to erasure
                      under the DPDP Act by emailing{" "}
                      <a
                        href="mailto:help@nextcv.in?subject=Account%20Deletion%20Request"
                        className={contactLink}
                      >
                        help@nextcv.in
                      </a>{" "}
                      with the subject <em>&quot;Account Deletion Request&quot;</em>. Requests are
                      verified and processed within 30 days.
                    </p>
                  </div>
                </div>
              </section>

              {/* 8. Security */}
              <section id="security" className="mt-14 scroll-mt-24 border-t border-[#DCD9D0] pt-8">
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Section 08
                </p>

                <h2 className={sectionHeading}>Data Security & Technical Measures</h2>

                <p className={`${bodyText} mt-5`}>
                  We deploy industry-grade security protocols, including HTTPS (TLS 1.3) encryption
                  in transit, isolated database environments with access-control logging, and
                  stateless AI API integrations. While we maintain rigorous technical controls, no
                  internet transmission is 100% impenetrable; we recommend safeguarding your
                  Google/NextCV login credentials.
                </p>
              </section>

              {/* 9. Rights */}
              <section
                id="user-rights"
                className="mt-14 scroll-mt-24 border-t border-[#DCD9D0] pt-8"
              >
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Section 09
                </p>

                <h2 className={sectionHeading}>Data Principal Rights & Grievance Redressal</h2>

                <p className={`${bodyText} mt-5`}>
                  Under the DPDP Act, 2023, you are recognized as a{" "}
                  <strong className="font-semibold text-[#171714]">Data Principal</strong> and
                  possess specific statutory rights:
                </p>

                <div className="mt-7">
                  {[
                    [
                      "Right to Access Information",
                      "Request a summary of personal data being processed and identities of processors.",
                    ],
                    [
                      "Right to Correction & Erasure",
                      "Correct outdated data, update inaccurate qualifications, or request complete erasure.",
                    ],
                    [
                      "Right of Grievance Redressal",
                      "File complaints with our designated Grievance Officer and receive timely resolution.",
                    ],
                    [
                      "Right to Nominate",
                      "Nominate another individual to exercise your rights in the event of death or incapacity.",
                    ],
                  ].map(([title, description]) => (
                    <div key={title} className={detailRow}>
                      <h3 className="text-sm font-semibold">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#66655E]">{description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-y border-[#DCD9D0] py-6">
                  <h3 className="text-base font-semibold">Grievance Redressal Mechanism</h3>

                  <p className={`${bodyText} mt-3`}>
                    If you have any grievance regarding the processing of your personal data or wish
                    to exercise any statutory right, please submit a communication to:
                  </p>

                  <p className="mt-4 text-sm font-medium">Grievance Officer, NextCV</p>
                  <a
                    href="mailto:help@nextcv.in?subject=Grievance%20Redressal"
                    className={`${contactLink} mt-1 inline-block text-sm`}
                  >
                    help@nextcv.in
                  </a>

                  <p className="mt-4 text-xs leading-6 text-[#77766E]">
                    We will acknowledge your grievance and endeavor to resolve it expeditiously
                    within the timeframes prescribed under the DPDP Rules. If your grievance is not
                    resolved satisfactorily, you may approach the Data Protection Board of India in
                    accordance with applicable rules and notifications.
                  </p>
                </div>
              </section>

              {/* 10. Updates */}
              <section id="updates" className="mt-14 scroll-mt-24 border-t border-[#DCD9D0] pt-8">
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-[#77766E]">
                  Section 10
                </p>

                <h2 className={sectionHeading}>Updates to This Policy</h2>

                <p className={`${bodyText} mt-5`}>
                  We may periodically revise this Privacy Policy to reflect evolving technical
                  features, commencement notifications, or regulatory guidelines issued under the
                  DPDP Act. When changes occur, the &quot;Last Updated&quot; date at the top of this
                  notice will be amended. Continued usage of NextCV after publication of updates
                  constitutes acknowledgment of the revised policy.
                </p>
              </section>

              {/* Closing */}
              <div className="mt-16 border-t border-[#DCD9D0] pt-8">
                <p className="font-display text-2xl italic text-[#77766E]">
                  Your data. Your choices.
                </p>

                <p className="mt-3 text-sm text-[#66655E]">
                  Questions about this policy?{" "}
                  <a href="mailto:help@nextcv.in" className={contactLink}>
                    Contact NextCV
                  </a>
                  .
                </p>

                <Link
                  href="/"
                  className="mt-6 inline-flex items-center border border-[#171714] bg-[#171714] px-5 py-3 text-sm font-medium text-[#FFFEF9] transition-colors hover:bg-[#393832]"
                >
                  Back to NextCV
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
