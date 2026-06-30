import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServicesPage from "@/components/pages/ServicesPage";
import { ServiceSchema, BreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Marketing, HR, moliya va IT uchun AI avtomatlashtirish",
  description: "Biznesni AI avtomatlashtirish: marketing, HR, moliya, mahsulot va IT. Jarayonlarni 2–120 marta tezlashtiring. UNIKA dan bepul konsultatsiya va audit oling.",
  openGraph: {
    title: "Marketing, HR, moliya va IT uchun AI avtomatlashtirish | UNIKA",
    description: "Biznesni AI avtomatlashtirish: marketing, HR, moliya, mahsulot va IT. Jarayonlarni 2–120 marta tezlashtiring. UNIKA dan bepul konsultatsiya va audit oling.",
    url: "https://www.unika.solutions/uz/services",
    type: "website",
    siteName: "UNIKA",
    locale: "uz_UZ",
    images: [{ url: "/api/og?title=AI+Avtomatlashtirish+Xizmatlari&subtitle=Marketing+•+HR+•+Moliya+•+Mahsulot+•+IT", width: 1200, height: 630, alt: "UNIKA — AI Avtomatlashtirish Xizmatlari" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/uz/services",
    languages: {
      "x-default": "https://www.unika.solutions/services",
      ru: "https://www.unika.solutions/services",
      en: "https://www.unika.solutions/en/services",
      uz: "https://www.unika.solutions/uz/services",
    },
  },
};

export default function ServicesUz() {
  return (
    <>
      <ServiceSchema lang="uz" />
      <BreadcrumbSchema items={[
        { name: "Bosh sahifa", url: "https://www.unika.solutions/uz" },
        { name: "Xizmatlar", url: "https://www.unika.solutions/uz/services" },
      ]} />
      <Navbar lang="uz" />
      <main className="pt-24"><ServicesPage lang="uz" /></main>
      <Footer lang="uz" />
    </>
  );
}
