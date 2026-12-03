import Nav from "@/shared/components/ui/navbar";
import { Footer } from "@/shared/components/footer/Footer";

export const metadata = {
  metadataBase: new URL("https://www.nextcv.in"),
  title: "AI ATS Resume Builder for India | NextCV",
  description:
    "Create an ATS-friendly resume with AI writing, modern templates and job-description matching. Build free, then download for a one-time price starting at ₹49.",

  applicationName: "NextCV",
  authors: [{ name: "NextCV" }],
  creator: "NextCV",
  publisher: "NextCV",

  robots: "index, follow",

  alternates: {
    canonical: "https://www.nextcv.in/",
  },

  openGraph: {
    title: "AI ATS Resume Builder for India | NextCV",
    description:
      "Create an ATS-friendly resume with AI writing, modern templates and job-description matching. Build free, then download for a one-time price starting at ₹49.",
    url: "https://www.nextcv.in/",
    siteName: "NextCV",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "AI ATS Resume Builder for India | NextCV",
    description:
      "Create an ATS-friendly resume with AI writing, modern templates and job-description matching. Build free, then download for a one-time price starting at ₹49.",
    creator: "@aurpitaurpit",
  },
};
export default function LandingLayout({ children }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-600"
      >
        Skip to content
      </a>
      <div className="landing-theme antialiased">
        {/* JSON-LD for LocalBusiness/SoftwareApplication */}

        <Nav />
        <main id="main-content">{children}</main>
        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              operatingSystem: "Web",
              name: "NextCV AI Resume Builder",
              description:
                "Create and edit an ATS-friendly resume for free with AI writing assistance, professional templates and job-description matching. One-time download plans start at ₹49.",
              applicationCategory: "Productivity",
              url: "https://www.nextcv.in",
              screenshot: "https://www.nextcv.in/opengraph-image.png",
              softwareVersion: "1.0.0",
              offers: {
                "@type": "Offer",
                url: "https://www.nextcv.in/pricing",
                priceCurrency: "INR",
                price: "49",
                itemCondition: "https://schema.org/NewCondition",
                availability: "https://schema.org/InStock",
              },
            }),
          }}
        />
      </div>
    </>
  );
}
