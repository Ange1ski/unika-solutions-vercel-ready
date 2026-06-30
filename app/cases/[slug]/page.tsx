import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CaseStudyDetail from "@/components/pages/CaseStudyDetail";
import { getCaseStudy, getAllCaseSlugs } from "@/data/case-studies";
import { getAllBlogPosts } from "@/data/blog-posts";

export async function generateStaticParams() {
  return getAllCaseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug, "ru");
  if (!study) return {};
  return {
    title: `${study.title} — кейс UNIKA`,
    description: study.problem.slice(0, 160),
    openGraph: {
      title: `${study.title} — кейс UNIKA`,
      description: study.problem.slice(0, 160),
      url: `https://www.unika.solutions/cases/${slug}`,
    },
    alternates: {
      canonical: `https://www.unika.solutions/cases/${slug}`,
      languages: {
        ru: `https://www.unika.solutions/cases/${slug}`,
        en: `https://www.unika.solutions/en/cases/${slug}`,
        uz: `https://www.unika.solutions/uz/cases/${slug}`,
      },
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug, "ru");
  if (!study) notFound();
  const relatedPosts = getAllBlogPosts("ru").slice(0, 3);
  return (
    <>
      <Navbar lang="ru" />
      <main className="pt-24"><CaseStudyDetail study={study} lang="ru" relatedPosts={relatedPosts} /></main>
      <Footer lang="ru" />
    </>
  );
}
