import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Terms of Service — AI Automation Agreements",
  description: "UNIKA Solutions terms of service: payment terms, money-back guarantees, intellectual property rights. Clear terms for Starter, Professional, and Enterprise plans.",
  openGraph: {
    title: "Terms of Service — AI Automation Agreements | UNIKA",
    description: "UNIKA Solutions terms of service: payment terms, money-back guarantees, intellectual property rights. Clear terms for Starter, Professional, and Enterprise plans.",
    url: "https://www.unika.solutions/en/terms",
    type: "website",
    siteName: "UNIKA",
    locale: "en_US",
    images: [{ url: "/api/og?title=Terms+of+Service&subtitle=Payment+•+Guarantees+•+Intellectual+Property", width: 1200, height: 630, alt: "UNIKA — Terms of Service" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/en/terms",
    languages: {
      "x-default": "https://www.unika.solutions/terms",
      ru: "https://www.unika.solutions/terms",
      en: "https://www.unika.solutions/en/terms",
      uz: "https://www.unika.solutions/uz/terms",
    },
  },
};

export default function TermsEn() {
  return (
    <>
      <Navbar lang="en" />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold font-display mb-8">Terms of Service</h1>
          <div className="prose prose-invert prose-sm max-w-none space-y-6 text-white/70">
            <p>Last updated: March 16, 2026</p>

            <h2 className="text-xl font-semibold text-white mt-8">1. Services</h2>
            <p>UNIKA provides AI automation consulting and implementation services. Service scope, deliverables, and timelines are defined in individual project agreements.</p>

            <h2 className="text-xl font-semibold text-white mt-8">2. Payment Terms</h2>
            <p>All packages are one-time payments unless otherwise specified. Payment is due upon project kickoff. Enterprise packages may include milestone-based payment schedules.</p>

            <h2 className="text-xl font-semibold text-white mt-8">3. Guarantees</h2>
            <ul>
              <li><strong>Starter:</strong> 100% money-back guarantee if no results after 30 days of active usage.</li>
              <li><strong>Professional / Enterprise:</strong> free rework if acceleration is less than 3x; 50% refund if ROI is less than 200% after 12 months.</li>
            </ul>

            <h2 className="text-xl font-semibold text-white mt-8">4. Intellectual Property</h2>
            <p>All custom AI agents, workflows, and configurations developed for clients become the client&apos;s property upon full payment. UNIKA retains the right to use anonymized case studies and methodologies.</p>

            <h2 className="text-xl font-semibold text-white mt-8">5. Limitation of Liability</h2>
            <p>UNIKA&apos;s liability is limited to the amount paid for services. We are not responsible for indirect, incidental, or consequential damages.</p>

            <h2 className="text-xl font-semibold text-white mt-8">6. Technical Support</h2>
            <p>Support period depends on the selected package. After support ends, agents continue to operate. Additional support months can be purchased separately.</p>

            <h2 className="text-xl font-semibold text-white mt-8">7. Contact</h2>
            <p>For questions about these terms, contact us at contact@unika-digital.com.</p>
          </div>
        </div>
      </main>
      <Footer lang="en" />
    </>
  );
}
