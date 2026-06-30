import type { Metadata } from "next";
import AuditLanding from "@/components/pages/AuditLanding";

export const metadata: Metadata = {
  title: "Bepul ROI audit — UNIKA Solutions",
  description: "30 daqiqalik qo'ng'iroq: SI sizga kuniga 3+ soat qaerda tejashini topamiz. Aniq tavsiyalar, majburiyatsiz.",
  openGraph: {
    title: "Bepul ROI audit — UNIKA Solutions",
    description: "30 daqiqalik qo'ng'iroq: SI sizga kuniga 3+ soat qaerda tejashini topamiz. Aniq tavsiyalar, majburiyatsiz.",
    url: "https://www.unika.solutions/uz/audit",
    type: "website",
    siteName: "UNIKA",
    locale: "uz_UZ",
  },
  alternates: {
    canonical: "https://www.unika.solutions/uz/audit",
    languages: {
      "x-default": "https://www.unika.solutions/audit",
      ru: "https://www.unika.solutions/audit",
      en: "https://www.unika.solutions/en/audit",
      uz: "https://www.unika.solutions/uz/audit",
    },
  },
};

export default function AuditPage() {
  return <AuditLanding lang="uz" />;
}
