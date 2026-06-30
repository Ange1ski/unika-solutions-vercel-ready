import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactPage from "@/components/pages/ContactPage";
import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Контакты — разбор процессов",
  description: "Оставьте короткую заявку. Разберем ваши процессы, найдем рутину и предложим первый сценарий для пилота.",
  openGraph: {
    title: "Контакты — разбор процессов | UNIKA",
    description: "Оставьте короткую заявку. Разберем ваши процессы, найдем рутину и предложим первый сценарий для пилота.",
    url: "https://www.unika.solutions/contact",
    type: "website",
    siteName: "UNIKA",
    locale: "ru_RU",
    images: [{ url: "/api/og?title=Разбор+процессов&subtitle=Найдем+рутину+и+первый+сценарий+для+пилота", width: 1200, height: 630, alt: "UNIKA — контакты" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/contact",
    languages: {
      "x-default": "https://www.unika.solutions/contact",
      ru: "https://www.unika.solutions/contact",
      en: "https://www.unika.solutions/en/contact",
      uz: "https://www.unika.solutions/uz/contact",
    },
  },
};

export default function ContactRu() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Главная", url: "https://www.unika.solutions" }, { name: "Контакты", url: "https://www.unika.solutions/contact" }]} />
      <Navbar lang="ru" />
      <main className="pt-24"><ContactPage lang="ru" /></main>
      <Footer lang="ru" />
    </>
  );
}
