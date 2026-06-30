import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogPage from "@/components/pages/BlogPage";

export const metadata: Metadata = {
  title: "Blog — AI avtomatlashtirish va biznes strategiyasi",
  description: "AI avtomatlashtirish, samaradorlik va biznes transformatsiyasi haqida maqolalar. Amaliy keyslar, qo'llanmalar va UNIKA jamoasi tahlillari.",
  openGraph: {
    title: "Blog — AI avtomatlashtirish va biznes strategiyasi | UNIKA",
    description: "AI avtomatlashtirish, samaradorlik va biznes transformatsiyasi haqida maqolalar. Amaliy keyslar, qo'llanmalar va UNIKA jamoasi tahlillari.",
    url: "https://www.unika.solutions/uz/blog",
    type: "website",
    siteName: "UNIKA",
    locale: "uz_UZ",
    images: [{ url: "/api/og?title=AI+Avtomatlashtirish+Blogi&subtitle=Keyslar+•+Qo'llanmalar+•+Tahlillar", width: 1200, height: 630, alt: "UNIKA — Blog" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/uz/blog",
    languages: {
      "x-default": "https://www.unika.solutions/blog",
      ru: "https://www.unika.solutions/blog",
      en: "https://www.unika.solutions/en/blog",
      uz: "https://www.unika.solutions/uz/blog",
    },
  },
};

export default function BlogUz() {
  return (
    <>
      <Navbar lang="uz" />
      <main className="pt-24"><BlogPage lang="uz" /></main>
      <Footer lang="uz" />
    </>
  );
}
