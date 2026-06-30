import type { Metadata } from "next";
import AuditLanding from "@/components/pages/AuditLanding";

export const metadata: Metadata = {
  title: "Free ROI Audit — UNIKA Solutions",
  description: "30-minute call: we'll find where AI saves you 3+ hours a day. Specific recommendations, no obligation.",
  openGraph: {
    title: "Free ROI Audit — UNIKA Solutions",
    description: "30-minute call: we'll find where AI saves you 3+ hours a day. Specific recommendations, no obligation.",
    url: "https://www.unika.solutions/en/audit",
    type: "website",
    siteName: "UNIKA",
    locale: "en_US",
  },
  alternates: {
    canonical: "https://www.unika.solutions/en/audit",
    languages: {
      "x-default": "https://www.unika.solutions/audit",
      ru: "https://www.unika.solutions/audit",
      en: "https://www.unika.solutions/en/audit",
      uz: "https://www.unika.solutions/uz/audit",
    },
  },
};

export default function AuditPage() {
  return <AuditLanding lang="en" />;
}
