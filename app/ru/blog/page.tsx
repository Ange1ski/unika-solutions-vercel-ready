import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogPage from "@/components/pages/BlogPage";

export const metadata: Metadata = {
  title: "Блог об ИИ-автоматизации и трансформации бизнеса",
  description: "Статьи об ИИ-автоматизации, продуктивности и цифровой трансформации бизнеса. Практические кейсы, руководства и аналитика от команды UNIKA Solutions.",
  openGraph: {
    title: "Блог об ИИ-автоматизации и трансформации бизнеса | UNIKA",
    description: "Статьи об ИИ-автоматизации, продуктивности и цифровой трансформации бизнеса. Практические кейсы, руководства и аналитика от команды UNIKA Solutions.",
    url: "https://www.unika.solutions/blog",
    type: "website",
    siteName: "UNIKA",
    locale: "ru_RU",
    images: [{ url: "/api/og?title=Блог+об+ИИ-автоматизации&subtitle=Кейсы+•+Руководства+•+Аналитика", width: 1200, height: 630, alt: "UNIKA — Блог" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/blog",
    languages: {
      "x-default": "https://www.unika.solutions/blog",
      ru: "https://www.unika.solutions/blog",
      en: "https://www.unika.solutions/en/blog",
      uz: "https://www.unika.solutions/uz/blog",
    },
  },
};

export default function BlogRu() {
  return (
    <>
      <Navbar lang="ru" />
      <main className="pt-24"><BlogPage lang="ru" /></main>
      <Footer lang="ru" />
    </>
  );
}
