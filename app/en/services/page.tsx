import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServicesPage from "@/components/pages/ServicesPage";
import { ServiceSchema, BreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "AI Automation Services for Marketing, HR, Finance & IT",
  description: "Five AI automation directions to transform your business: Marketing, HR, Finance, Product & IT. Speed up processes 2-120x. Free consultation and audit from UNIKA.",
  openGraph: {
    title: "AI Automation Services for Marketing, HR & IT | UNIKA",
    description: "Five AI automation directions to transform your business: Marketing, HR, Finance, Product & IT. Speed up processes 2-120x. Free consultation and audit from UNIKA.",
    url: "https://www.unika.solutions/en/services",
    type: "website",
    siteName: "UNIKA",
    locale: "en_US",
    images: [{ url: "/api/og?title=AI+Automation+Services&subtitle=Marketing+•+HR+•+Finance+•+Product+•+IT", width: 1200, height: 630, alt: "UNIKA — AI Automation Services" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/en/services",
    languages: {
      "x-default": "https://www.unika.solutions/services",
      ru: "https://www.unika.solutions/services",
      en: "https://www.unika.solutions/en/services",
      uz: "https://www.unika.solutions/uz/services",
    },
  },
};

export default function ServicesEn() {
  return (
    <>
      <ServiceSchema lang="en" />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.unika.solutions/en" },
        { name: "Services", url: "https://www.unika.solutions/en/services" },
      ]} />
      <Navbar lang="en" />
      <main className="pt-24"><ServicesPage lang="en" /></main>
      <Footer lang="en" />
    </>
  );
}
