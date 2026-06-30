import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutPage from "@/components/pages/AboutPage";
import { BreadcrumbSchema, PersonSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Biz haqimizda — O'zbekistondagi AI avtomatlashtirish agentligi",
  description: "UNIKA — O'zbekiston va MDH davlatlaridagi o'rta bizneslar uchun AI avtomatlashtirish agentligi. Amaliy yechimlar, tajribali jamoa. 2–12 haftada joriy etamiz.",
  openGraph: {
    title: "O'zbekistondagi AI avtomatlashtirish agentligi | UNIKA",
    description: "UNIKA — O'zbekiston va MDH davlatlaridagi o'rta bizneslar uchun AI avtomatlashtirish agentligi. Amaliy yechimlar, tajribali jamoa. 2–12 haftada joriy etamiz.",
    url: "https://www.unika.solutions/uz/about",
    type: "website",
    siteName: "UNIKA",
    locale: "uz_UZ",
    images: [{ url: "/api/og?title=AI+Avtomatlashtirish+Agentligi&subtitle=O'zbekiston+•+MDH+•+2–12+Hafta", width: 1200, height: 630, alt: "UNIKA — Biz haqimizda" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/uz/about",
    languages: {
      "x-default": "https://www.unika.solutions/about",
      ru: "https://www.unika.solutions/about",
      en: "https://www.unika.solutions/en/about",
      uz: "https://www.unika.solutions/uz/about",
    },
  },
};

export default function AboutUz() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Bosh sahifa", url: "https://www.unika.solutions/uz" }, { name: "Biz haqimizda", url: "https://www.unika.solutions/uz/about" }]} />
      <PersonSchema lang="uz" />
      <Navbar lang="uz" />
      <main className="pt-24"><AboutPage lang="uz" /></main>
      <Footer lang="uz" />
    </>
  );
}
