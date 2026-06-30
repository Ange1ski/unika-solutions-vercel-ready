import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = {
  title: { absolute: "UNIKA | Biznes uchun AI avtomatlashtirish" },
  description:
    "Jamoangiz ishini 2–120 marta tezlashtiradigan AI-agentlar. Marketing, HR, moliya, mahsulot va IT avtomatlashtirish. ROI 300–2000%. Bepul konsultatsiya.",
  openGraph: {
    title: "UNIKA | Biznes uchun AI avtomatlashtirish",
    description:
      "Jamoangiz ishini 2–120 marta tezlashtiradigan AI-agentlar. Marketing, HR, moliya, mahsulot va IT avtomatlashtirish. ROI 300–2000%. Bepul konsultatsiya.",
    url: "https://www.unika.solutions/uz",
    type: "website",
    siteName: "UNIKA",
    locale: "uz_UZ",
    images: [{ url: "/api/og?title=Biznes+uchun+AI+Avtomatlashtirish&subtitle=Jamoani+2–120+marta+tezlashtirish+•+ROI+300–2000%25", width: 1200, height: 630, alt: "UNIKA — Biznes uchun AI avtomatlashtirish" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/uz",
    languages: {
      "x-default": "https://www.unika.solutions",
      ru: "https://www.unika.solutions",
      en: "https://www.unika.solutions/en",
      uz: "https://www.unika.solutions/uz",
    },
  },
};

export default function HomePageUz() {
  return <HomeContent lang="uz" />;
}
