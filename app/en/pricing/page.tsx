import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PricingPage from "@/components/pages/PricingPage";
import { FAQSchema, BreadcrumbSchema } from "@/components/seo/JsonLd";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "AI Automation Pricing — Plans from $5,000",
  description: "UNIKA pricing: Starter $5K, Professional $15K, Enterprise from $40K. Transparent pricing, guaranteed results, 300-2000% ROI. Book a free consultation today.",
  openGraph: {
    title: "AI Automation Pricing — Plans from $5,000 | UNIKA",
    description: "UNIKA pricing: Starter $5K, Professional $15K, Enterprise from $40K. Transparent pricing, guaranteed results, 300-2000% ROI. Book a free consultation today.",
    url: "https://www.unika.solutions/en/pricing",
    type: "website",
    siteName: "UNIKA",
    locale: "en_US",
    images: [{ url: "/api/og?title=AI+Automation+Pricing&subtitle=Starter+$5K+•+Professional+$15K+•+Enterprise+$40K%2B", width: 1200, height: 630, alt: "UNIKA — Pricing" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/en/pricing",
    languages: {
      "x-default": "https://www.unika.solutions/pricing",
      ru: "https://www.unika.solutions/pricing",
      en: "https://www.unika.solutions/en/pricing",
      uz: "https://www.unika.solutions/uz/pricing",
    },
  },
};

export default function PricingEn() {
  return (
    <>
      <FAQSchema faqs={content.en.pricingFaq} />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.unika.solutions/en" },
        { name: "Pricing", url: "https://www.unika.solutions/en/pricing" },
      ]} />
      <Navbar lang="en" />
      <main className="pt-24"><PricingPage lang="en" /></main>
      <Footer lang="en" />
    </>
  );
}
