import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutPage from "@/components/pages/AboutPage";
import { BreadcrumbSchema, PersonSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "About UNIKA — AI Automation Agency in Uzbekistan",
  description: "UNIKA is an AI automation agency for mid-size businesses in Uzbekistan and CIS. Practical, affordable solutions from a team of experts. AI agents deployed in 2-12 weeks.",
  openGraph: {
    title: "About UNIKA — AI Automation Agency in Uzbekistan | UNIKA",
    description: "UNIKA is an AI automation agency for mid-size businesses in Uzbekistan and CIS. Practical, affordable solutions from a team of experts. AI agents deployed in 2-12 weeks.",
    url: "https://www.unika.solutions/en/about",
    type: "website",
    siteName: "UNIKA",
    locale: "en_US",
    images: [{ url: "/api/og?title=AI+Automation+Agency&subtitle=Uzbekistan+•+CIS+•+2–12+Weeks+Deployment", width: 1200, height: 630, alt: "UNIKA — About Us" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/en/about",
    languages: {
      "x-default": "https://www.unika.solutions/about",
      ru: "https://www.unika.solutions/about",
      en: "https://www.unika.solutions/en/about",
      uz: "https://www.unika.solutions/uz/about",
    },
  },
};

export default function AboutEn() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: "https://www.unika.solutions/en" }, { name: "About", url: "https://www.unika.solutions/en/about" }]} />
      <PersonSchema lang="en" />
      <Navbar lang="en" />
      <main className="pt-24"><AboutPage lang="en" /></main>
      <Footer lang="en" />
    </>
  );
}
