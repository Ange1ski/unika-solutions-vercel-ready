import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = {
  title: { absolute: "UNIKA | AI Automation for Business" },
  description:
    "AI agents that make your team work 2–120x faster. Custom automation for Marketing, HR, Finance, Product & IT. ROI 300–2000%. Free consultation available.",
  openGraph: {
    title: "UNIKA | AI Automation for Business",
    description:
      "AI agents that make your team work 2–120x faster. Custom automation for Marketing, HR, Finance, Product & IT. ROI 300–2000%. Free consultation available.",
    url: "https://www.unika.solutions/en",
    type: "website",
    siteName: "UNIKA",
    locale: "en_US",
    images: [{ url: "/api/og?title=AI+Automation+for+Business&subtitle=2–120x+Team+Acceleration+•+ROI+300–2000%25", width: 1200, height: 630, alt: "UNIKA — AI Automation for Business" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/en",
    languages: {
      "x-default": "https://www.unika.solutions",
      ru: "https://www.unika.solutions",
      en: "https://www.unika.solutions/en",
      uz: "https://www.unika.solutions/uz",
    },
  },
};

export default function HomePageEn() {
  return <HomeContent lang="en" />;
}
