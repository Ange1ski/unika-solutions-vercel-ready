import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CasesPage from "@/components/pages/CasesPage";
import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Keyslar — AI avtomatlashtirish real natijalari",
  description: "AI avtomatlashtirish natijalari: savdo, qurilish, turizm kompaniyalari. Jarayonlar 12–56 marta tezlashdi, oyiga $5K–$15K tejash, ROI 800% gacha. UNIKA natijalari.",
  openGraph: {
    title: "Keyslar — AI avtomatlashtirish real natijalari | UNIKA",
    description: "AI avtomatlashtirish natijalari: savdo, qurilish, turizm kompaniyalari. Jarayonlar 12–56 marta tezlashdi, oyiga $5K–$15K tejash, ROI 800% gacha. UNIKA natijalari.",
    url: "https://www.unika.solutions/uz/cases",
    type: "website",
    siteName: "UNIKA",
    locale: "uz_UZ",
    images: [{ url: "/api/og?title=Mijozlar+Keyslari&subtitle=ROI+800%25+gacha+•+12–56+marta+tezlashish", width: 1200, height: 630, alt: "UNIKA — Keyslar" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/uz/cases",
    languages: {
      "x-default": "https://www.unika.solutions/cases",
      ru: "https://www.unika.solutions/cases",
      en: "https://www.unika.solutions/en/cases",
      uz: "https://www.unika.solutions/uz/cases",
    },
  },
};

export default function CasesUz() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Bosh sahifa", url: "https://www.unika.solutions/uz" }, { name: "Keyslar", url: "https://www.unika.solutions/uz/cases" }]} />
      <Navbar lang="uz" />
      <main className="pt-24"><CasesPage lang="uz" /></main>
      <Footer lang="uz" />
    </>
  );
}
