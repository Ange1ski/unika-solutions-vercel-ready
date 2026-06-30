import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "UNIKA | Biznes uchun AI avtomatlashtirish",
    template: "%s | UNIKA",
  },
  description:
    "Toshkent va O'zbekistonda biznes uchun SI avtomatizatsiya. Jamoangiz ishini 2–120 marta tezlashtiradigan AI-agentlar. Marketing, HR, moliya, mahsulot va IT avtomatlashtirish. ROI 300–2000%.",
  keywords: [
    "SI avtomatizatsiya Toshkent",
    "biznes avtomatlashtirish O'zbekiston",
    "AI agentlar Toshkent",
    "sun'iy intellekt O'zbekiston",
    "biznes uchun AI O'zbekiston",
    "UNIKA",
    "n8n avtomatizatsiya",
    "multiagent tizimlar",
  ],
  openGraph: {
    type: "website",
    locale: "uz_UZ",
    siteName: "UNIKA",
    title: "UNIKA | Biznes uchun AI avtomatlashtirish",
    description:
      "Toshkent va O'zbekistonda biznes uchun SI avtomatizatsiya. Jamoangiz ishini 2–120 marta tezlashtiradigan AI-agentlar. Marketing, HR, moliya avtomatlashtirish.",
    url: "https://www.unika.solutions/uz",
  },
  alternates: {
    canonical: "https://www.unika.solutions/uz",
  },
};

export default function UzLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
