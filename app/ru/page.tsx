import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = {
  title: "UNIKA | Автоматизация рутины для бизнеса",
  description:
    "Автоматизируем рутину и возвращаем команде до 100 часов в месяц. Разбираем процессы, находим потери и запускаем измеримый пилот.",
  alternates: {
    canonical: "https://www.unika.solutions",
    languages: {
      "x-default": "https://www.unika.solutions",
      ru: "https://www.unika.solutions",
      en: "https://www.unika.solutions/en",
      uz: "https://www.unika.solutions/uz",
    },
  },
};

export default function HomePageRu() {
  return <HomeContent lang="ru" />;
}
