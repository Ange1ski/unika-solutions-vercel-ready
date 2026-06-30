import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PricingPage from "@/components/pages/PricingPage";
import { FAQSchema, BreadcrumbSchema } from "@/components/seo/JsonLd";
import { ruSiteCopy } from "@/data/ru-site-copy";

export const metadata: Metadata = {
  title: "Как мы работаем — от разбора процесса до пилота",
  description: "Не продаем готовые наборы по количеству агентов. Разбираем процесс, запускаем один полезный пилот и измеряем экономию времени.",
  openGraph: {
    title: "Как мы работаем — от разбора процесса до пилота | UNIKA",
    description: "Не продаем готовые наборы по количеству агентов. Разбираем процесс, запускаем один полезный пилот и измеряем экономию времени.",
    url: "https://www.unika.solutions/pricing",
    type: "website",
    siteName: "UNIKA",
    locale: "ru_RU",
    images: [{ url: "/api/og?title=Как+мы+работаем&subtitle=Разбор+процесса+•+Пилот+•+Поддержка", width: 1200, height: 630, alt: "UNIKA — как мы работаем" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/pricing",
    languages: {
      "x-default": "https://www.unika.solutions/pricing",
      ru: "https://www.unika.solutions/pricing",
      en: "https://www.unika.solutions/en/pricing",
      uz: "https://www.unika.solutions/uz/pricing",
    },
  },
};

export default function PricingRoute() {
  return (
    <>
      <FAQSchema faqs={ruSiteCopy.pricingFaq} />
      <BreadcrumbSchema items={[
        { name: "Главная", url: "https://www.unika.solutions" },
        { name: "Как работаем", url: "https://www.unika.solutions/pricing" },
      ]} />
      <Navbar lang="ru" />
      <main className="pt-24"><PricingPage lang="ru" /></main>
      <Footer lang="ru" />
    </>
  );
}
