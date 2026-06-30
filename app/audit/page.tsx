import type { Metadata } from "next";
import AuditLanding from "@/components/pages/AuditLanding";

export const metadata: Metadata = {
  title: "Бесплатный ROI-аудит — UNIKA Solutions",
  description: "30-минутный звонок: найдём, где ИИ сэкономит вам 3+ часа в день. Конкретные рекомендации, без обязательств.",
  openGraph: {
    title: "Бесплатный ROI-аудит — UNIKA Solutions",
    description: "30-минутный звонок: найдём, где ИИ сэкономит вам 3+ часа в день. Конкретные рекомендации, без обязательств.",
    url: "https://www.unika.solutions/audit",
    type: "website",
    siteName: "UNIKA",
    locale: "ru_RU",
  },
  alternates: {
    canonical: "https://www.unika.solutions/audit",
    languages: {
      "x-default": "https://www.unika.solutions/audit",
      ru: "https://www.unika.solutions/audit",
      en: "https://www.unika.solutions/en/audit",
      uz: "https://www.unika.solutions/uz/audit",
    },
  },
};

export default function AuditPage() {
  return <AuditLanding lang="ru" />;
}
