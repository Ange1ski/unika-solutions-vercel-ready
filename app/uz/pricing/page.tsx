import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PricingPage from "@/components/pages/PricingPage";
import { FAQSchema, BreadcrumbSchema } from "@/components/seo/JsonLd";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "AI avtomatlashtirish tariflari — $5,000 dan boshlab",
  description: "UNIKA tariflari: Starter $5,000, Professional $15,000, Enterprise $40,000 dan. Shaffof narxlar, natija kafolati, ROI 300–2000%. Bepul konsultatsiya oling.",
  openGraph: {
    title: "AI avtomatlashtirish tariflari — $5,000 dan | UNIKA",
    description: "UNIKA tariflari: Starter $5,000, Professional $15,000, Enterprise $40,000 dan. Shaffof narxlar, natija kafolati, ROI 300–2000%. Bepul konsultatsiya oling.",
    url: "https://www.unika.solutions/uz/pricing",
    type: "website",
    siteName: "UNIKA",
    locale: "uz_UZ",
    images: [{ url: "/api/og?title=AI+Avtomatlashtirish+Tariflari&subtitle=Starter+$5K+•+Professional+$15K+•+Enterprise+$40K%2B", width: 1200, height: 630, alt: "UNIKA — Tariflar" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/uz/pricing",
    languages: {
      "x-default": "https://www.unika.solutions/pricing",
      ru: "https://www.unika.solutions/pricing",
      en: "https://www.unika.solutions/en/pricing",
      uz: "https://www.unika.solutions/uz/pricing",
    },
  },
};

export default function PricingUz() {
  return (
    <>
      <FAQSchema faqs={content.uz.pricingFaq} />
      <BreadcrumbSchema items={[
        { name: "Bosh sahifa", url: "https://www.unika.solutions/uz" },
        { name: "Tariflar", url: "https://www.unika.solutions/uz/pricing" },
      ]} />
      <Navbar lang="uz" />
      <main className="pt-24"><PricingPage lang="uz" /></main>
      <Footer lang="uz" />
    </>
  );
}
