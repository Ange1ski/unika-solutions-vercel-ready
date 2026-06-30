import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactPage from "@/components/pages/ContactPage";
import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Kontaktlar — AI avtomatlashtirish bo'yicha bepul konsultatsiya",
  description: "UNIKA bilan bog'laning — AI avtomatlashtirish bo'yicha bepul konsultatsiya. Toshkent, O'zbekiston. 24 soat ichida javob beramiz va biznesingiz uchun ROI hisoblaymiz.",
  openGraph: {
    title: "Kontaktlar — bepul AI konsultatsiya | UNIKA",
    description: "UNIKA bilan bog'laning — AI avtomatlashtirish bo'yicha bepul konsultatsiya. Toshkent, O'zbekiston. 24 soat ichida javob beramiz va biznesingiz uchun ROI hisoblaymiz.",
    url: "https://www.unika.solutions/uz/contact",
    type: "website",
    siteName: "UNIKA",
    locale: "uz_UZ",
    images: [{ url: "/api/og?title=Bepul+AI+Konsultatsiya&subtitle=24+soat+ichida+biznesingiz+uchun+ROI+hisoblaymiz", width: 1200, height: 630, alt: "UNIKA — Kontaktlar" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/uz/contact",
    languages: {
      "x-default": "https://www.unika.solutions/contact",
      ru: "https://www.unika.solutions/contact",
      en: "https://www.unika.solutions/en/contact",
      uz: "https://www.unika.solutions/uz/contact",
    },
  },
};

export default function ContactUz() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Bosh sahifa", url: "https://www.unika.solutions/uz" }, { name: "Kontaktlar", url: "https://www.unika.solutions/uz/contact" }]} />
      <Navbar lang="uz" />
      <main className="pt-24"><ContactPage lang="uz" /></main>
      <Footer lang="uz" />
    </>
  );
}
