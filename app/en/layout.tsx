import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "UNIKA | AI Automation for Business",
    template: "%s | UNIKA",
  },
  description:
    "AI automation agency in Tashkent, Uzbekistan. AI agents that make your team work 2–120x faster. Custom automation for Marketing, HR, Finance, Product & IT. ROI 300–2000%.",
  keywords: [
    "AI automation Tashkent",
    "business automation Uzbekistan",
    "AI agents Central Asia",
    "AI consulting Uzbekistan",
    "AI for business Tashkent",
    "UNIKA",
    "multi-agent systems",
    "n8n automation",
    "AI automation CIS",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "UNIKA",
    title: "UNIKA | AI Automation for Business",
    description:
      "AI automation agency in Tashkent, Uzbekistan. AI agents that make your team work 2–120x faster. Custom automation for Marketing, HR, Finance, Product & IT.",
    url: "https://www.unika.solutions/en",
  },
  alternates: {
    canonical: "https://www.unika.solutions/en",
  },
};

export default function EnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
