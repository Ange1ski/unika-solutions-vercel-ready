import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutPage from "@/components/pages/AboutPage";
import { BreadcrumbSchema, PersonSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "О UNIKA — автоматизация рутины для бизнеса",
  description: "UNIKA помогает бизнесу убирать ручную работу из процессов, где каждый день теряются время, заявки и деньги.",
  openGraph: {
    title: "О UNIKA — автоматизация рутины для бизнеса | UNIKA",
    description: "UNIKA помогает бизнесу убирать ручную работу из процессов, где каждый день теряются время, заявки и деньги.",
    url: "https://www.unika.solutions/about",
    type: "website",
    siteName: "UNIKA",
    locale: "ru_RU",
    images: [{ url: "/api/og?title=О+UNIKA&subtitle=Автоматизация+рутины+с+измеримым+результатом", width: 1200, height: 630, alt: "UNIKA — о компании" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/about",
    languages: {
      "x-default": "https://www.unika.solutions/about",
      ru: "https://www.unika.solutions/about",
      en: "https://www.unika.solutions/en/about",
      uz: "https://www.unika.solutions/uz/about",
    },
  },
};

export default function AboutRu() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Главная", url: "https://www.unika.solutions" }, { name: "О нас", url: "https://www.unika.solutions/about" }]} />
      <PersonSchema lang="ru" />
      <Navbar lang="ru" />
      <main className="pt-24"><AboutPage lang="ru" /></main>
      <Footer lang="ru" />
    </>
  );
}
