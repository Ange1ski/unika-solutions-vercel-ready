import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — How We Protect Your Data",
  description: "UNIKA Solutions privacy policy. Learn how we collect, use, and protect your personal data. SSL encryption, GDPR compliance, and transparent data practices.",
  openGraph: {
    title: "Privacy Policy — How We Protect Your Data | UNIKA",
    description: "UNIKA Solutions privacy policy. Learn how we collect, use, and protect your personal data. SSL encryption, GDPR compliance, and transparent data practices.",
    url: "https://www.unika.solutions/en/privacy",
    type: "website",
    siteName: "UNIKA",
    locale: "en_US",
    images: [{ url: "/api/og?title=Privacy+Policy&subtitle=How+We+Protect+Your+Data", width: 1200, height: 630, alt: "UNIKA — Privacy Policy" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/en/privacy",
    languages: {
      "x-default": "https://www.unika.solutions/privacy",
      ru: "https://www.unika.solutions/privacy",
      en: "https://www.unika.solutions/en/privacy",
      uz: "https://www.unika.solutions/uz/privacy",
    },
  },
};

export default function PrivacyEn() {
  return (
    <>
      <Navbar lang="en" />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold font-display mb-8">Privacy Policy</h1>
          <div className="prose prose-invert prose-sm max-w-none space-y-6 text-white/70">
            <p>Last updated: March 16, 2026</p>

            <h2 className="text-xl font-semibold text-white mt-8">1. Information We Collect</h2>
            <p>We collect information you provide directly to us: name, email, phone number, company name, and message text when you fill out our contact form.</p>

            <h2 className="text-xl font-semibold text-white mt-8">2. How We Use Information</h2>
            <p>We use the information to respond to your inquiries, provide AI automation services, and send relevant business communications. We do not sell or share your data with third parties.</p>

            <h2 className="text-xl font-semibold text-white mt-8">3. Data Security</h2>
            <p>We implement appropriate security measures to protect your personal information. All data transmitted through our website is encrypted using SSL/TLS.</p>

            <h2 className="text-xl font-semibold text-white mt-8">4. Analytics</h2>
            <p>We use Google Analytics with consent mode to understand how visitors interact with our website. You can opt out of analytics tracking at any time via the cookie banner.</p>

            <h2 className="text-xl font-semibold text-white mt-8">5. Cookies</h2>
            <p>Our website uses technical cookies for site functionality and analytics cookies (Google Analytics) with your consent. You can manage cookie settings via the banner on your first visit.</p>

            <h2 className="text-xl font-semibold text-white mt-8">6. Your Rights</h2>
            <p>You have the right to request access to your data, correction, or deletion. Please contact us via email to exercise these rights.</p>

            <h2 className="text-xl font-semibold text-white mt-8">7. Contact</h2>
            <p>For privacy-related inquiries, please contact us at contact@unika-digital.com.</p>
          </div>
        </div>
      </main>
      <Footer lang="en" />
    </>
  );
}
