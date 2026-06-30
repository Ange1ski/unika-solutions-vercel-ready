import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "UNIKA | ИИ-автоматизация для бизнеса",
    template: "%s | UNIKA",
  },
  description:
    "ИИ-автоматизация для бизнеса в Ташкенте и Узбекистане. ИИ-агенты, ускоряющие работу команды в 2–120 раз. Автоматизация маркетинга, HR, финансов, продукта и IT. ROI 300–2000%.",
  keywords: [
    "ИИ автоматизация Ташкент",
    "AI для бизнеса Узбекистан",
    "автоматизация бизнес-процессов Ташкент",
    "ИИ агенты Узбекистан",
    "UNIKA",
  ],
  openGraph: {
    locale: "ru_RU",
    title: "UNIKA | ИИ-автоматизация для бизнеса в Ташкенте",
    description:
      "ИИ-автоматизация для бизнеса в Ташкенте и Узбекистане. ИИ-агенты, ускоряющие работу команды в 2–120 раз. Автоматизация маркетинга, HR, финансов.",
  },
  alternates: {
    canonical: "https://www.unika.solutions",
  },
};

export default function RuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
