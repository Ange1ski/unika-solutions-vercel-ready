import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactPage from "@/components/pages/ContactPage";
import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Contact Us — Free AI Automation Consultation",
  description: "Get in touch with UNIKA for a free AI automation consultation. Tashkent, Uzbekistan. We respond within 24 hours and calculate ROI for your specific business needs.",
  openGraph: {
    title: "Contact Us — Free AI Automation Consultation | UNIKA",
    description: "Get in touch with UNIKA for a free AI automation consultation. Tashkent, Uzbekistan. We respond within 24 hours and calculate ROI for your specific business needs.",
    url: "https://www.unika.solutions/en/contact",
    type: "website",
    siteName: "UNIKA",
    locale: "en_US",
    images: [{ url: "/api/og?title=Free+AI+Consultation&subtitle=We+Calculate+ROI+for+Your+Business+in+24+Hours", width: 1200, height: 630, alt: "UNIKA — Contact" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/en/contact",
    languages: {
      "x-default": "https://www.unika.solutions/contact",
      ru: "https://www.unika.solutions/contact",
      en: "https://www.unika.solutions/en/contact",
      uz: "https://www.unika.solutions/uz/contact",
    },
  },
};

export default function ContactEn() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: "https://www.unika.solutions/en" }, { name: "Contact", url: "https://www.unika.solutions/en/contact" }]} />
      <Navbar lang="en" />
      <main className="pt-24"><ContactPage lang="en" /></main>
      <Footer lang="en" />
    </>
  );
}
