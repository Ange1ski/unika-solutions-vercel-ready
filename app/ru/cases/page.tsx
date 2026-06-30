import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CasesPage from "@/components/pages/CasesPage";
import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Кейсы клиентов — автоматизация рутины с понятным результатом",
  description: "Кейсы UNIKA: что болело в процессе, что изменили и какой результат измеряли после запуска пилота.",
  openGraph: {
    title: "Кейсы клиентов — автоматизация рутины с понятным результатом | UNIKA",
    description: "Кейсы UNIKA: что болело в процессе, что изменили и какой результат измеряли после запуска пилота.",
    url: "https://www.unika.solutions/cases",
    type: "website",
    siteName: "UNIKA",
    locale: "ru_RU",
    images: [{ url: "/api/og?title=Кейсы+клиентов&subtitle=Проблема+•+Пилот+•+Измеримый+результат", width: 1200, height: 630, alt: "UNIKA — кейсы клиентов" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/cases",
    languages: {
      "x-default": "https://www.unika.solutions/cases",
      ru: "https://www.unika.solutions/cases",
      en: "https://www.unika.solutions/en/cases",
      uz: "https://www.unika.solutions/uz/cases",
    },
  },
};

export default function CasesRu() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Главная", url: "https://www.unika.solutions" }, { name: "Кейсы", url: "https://www.unika.solutions/cases" }]} />
      <Navbar lang="ru" />
      <main className="pt-24"><CasesPage lang="ru" /></main>
      <Footer lang="ru" />
    </>
  );
}
