import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = {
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

export default function HomePage() {
  return <HomeContent lang="ru" />;
}
