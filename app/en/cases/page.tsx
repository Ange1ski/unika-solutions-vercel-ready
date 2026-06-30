import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CasesPage from "@/components/pages/CasesPage";
import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Case Studies — Real AI Automation Results",
  description: "Real AI automation results: retail, construction, tourism companies. 12-56x speed increase, $5K-$15K monthly savings, ROI up to 1200%. See how UNIKA delivers.",
  openGraph: {
    title: "Case Studies — Real AI Automation Results | UNIKA",
    description: "Real AI automation results: retail, construction, tourism companies. 12-56x speed increase, $5K-$15K monthly savings, ROI up to 1200%. See how UNIKA delivers.",
    url: "https://www.unika.solutions/en/cases",
    type: "website",
    siteName: "UNIKA",
    locale: "en_US",
    images: [{ url: "/api/og?title=Client+Case+Studies&subtitle=Up+to+1200%25+ROI+•+12–56x+Speed+Increase", width: 1200, height: 630, alt: "UNIKA — Case Studies" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/en/cases",
    languages: {
      "x-default": "https://www.unika.solutions/cases",
      ru: "https://www.unika.solutions/cases",
      en: "https://www.unika.solutions/en/cases",
      uz: "https://www.unika.solutions/uz/cases",
    },
  },
};

export default function CasesEn() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: "https://www.unika.solutions/en" }, { name: "Cases", url: "https://www.unika.solutions/en/cases" }]} />
      <Navbar lang="en" />
      <main className="pt-24"><CasesPage lang="en" /></main>
      <Footer lang="en" />
    </>
  );
}
