import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogPage from "@/components/pages/BlogPage";

export const metadata: Metadata = {
  title: "Blog — AI Automation Insights and Business Strategy",
  description: "Articles on AI automation, productivity, and digital business transformation. Practical case studies, implementation guides, and analytics from the UNIKA team.",
  openGraph: {
    title: "Blog — AI Automation Insights and Strategy | UNIKA",
    description: "Articles on AI automation, productivity, and digital business transformation. Practical case studies, implementation guides, and analytics from the UNIKA team.",
    url: "https://www.unika.solutions/en/blog",
    type: "website",
    siteName: "UNIKA",
    locale: "en_US",
    images: [{ url: "/api/og?title=AI+Automation+Blog&subtitle=Case+Studies+•+Guides+•+Analytics", width: 1200, height: 630, alt: "UNIKA — Blog" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/en/blog",
    languages: {
      "x-default": "https://www.unika.solutions/blog",
      ru: "https://www.unika.solutions/blog",
      en: "https://www.unika.solutions/en/blog",
      uz: "https://www.unika.solutions/uz/blog",
    },
  },
};

export default function BlogEn() {
  return (
    <>
      <Navbar lang="en" />
      <main className="pt-24"><BlogPage lang="en" /></main>
      <Footer lang="en" />
    </>
  );
}
