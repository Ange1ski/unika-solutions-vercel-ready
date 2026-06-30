import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServicesPage from "@/components/pages/ServicesPage";
import { ServiceSchema, BreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Что можно автоматизировать в бизнесе",
  description: "Автоматизация заявок, поддержки, финансов, документов и операционных процессов. Находим рутину, запускаем пилот и измеряем экономию времени.",
  openGraph: {
    title: "Что можно автоматизировать в бизнесе | UNIKA",
    description: "Автоматизация заявок, поддержки, финансов, документов и операционных процессов. Находим рутину, запускаем пилот и измеряем экономию времени.",
    url: "https://www.unika.solutions/services",
    type: "website",
    siteName: "UNIKA",
    locale: "ru_RU",
    images: [{ url: "/api/og?title=Что+можно+автоматизировать&subtitle=Заявки+•+Поддержка+•+Документы+•+Операции", width: 1200, height: 630, alt: "UNIKA — услуги автоматизации" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/services",
    languages: {
      "x-default": "https://www.unika.solutions/services",
      ru: "https://www.unika.solutions/services",
      en: "https://www.unika.solutions/en/services",
      uz: "https://www.unika.solutions/uz/services",
    },
  },
};

export default function ServicesRu() {
  return (
    <>
      <ServiceSchema lang="ru" />
      <BreadcrumbSchema items={[
        { name: "Главная", url: "https://www.unika.solutions" },
        { name: "Услуги", url: "https://www.unika.solutions/services" },
      ]} />
      <Navbar lang="ru" />
      <main className="pt-24"><ServicesPage lang="ru" /></main>
      <Footer lang="ru" />
    </>
  );
}
