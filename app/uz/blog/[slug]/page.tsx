import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogArticle from "@/components/pages/BlogArticle";
import { getBlogPost, getAllBlogPosts, getTranslatedSlugs } from "@/data/blog-posts";
import { getAllCaseStudies } from "@/data/case-studies";
import { ArticleSchema, BreadcrumbSchema } from "@/components/seo/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogPosts("uz").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug, "uz");
  if (!post) return {};
  const slugs = getTranslatedSlugs(slug);
  const ogImage = `https://www.unika.solutions/api/og?title=${encodeURIComponent(post.title)}`;
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      locale: "uz_UZ",
      url: `https://www.unika.solutions/uz/blog/${slug}`,
      siteName: "UNIKA",
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
      publishedTime: post.dateISO,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
    alternates: {
      canonical: `https://www.unika.solutions/uz/blog/${slug}`,
      languages: slugs
        ? {
            "x-default": `https://www.unika.solutions/blog/${slugs.ru}`,
            ru: `https://www.unika.solutions/blog/${slugs.ru}`,
            en: `https://www.unika.solutions/en/blog/${slugs.en}`,
            uz: `https://www.unika.solutions/uz/blog/${slugs.uz}`,
          }
        : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug, "uz");
  if (!post) notFound();
  const allPosts = getAllBlogPosts("uz");
  const caseStudies = getAllCaseStudies("uz");

  return (
    <>
      <ArticleSchema post={post} lang="uz" />
      <BreadcrumbSchema items={[
        { name: "Bosh sahifa", url: "https://www.unika.solutions/uz" },
        { name: "Blog", url: "https://www.unika.solutions/uz/blog" },
        { name: post.title, url: `https://www.unika.solutions/uz/blog/${post.slug}` },
      ]} />
      <Navbar lang="uz" />
      <main className="pt-24">
        <BlogArticle post={post} lang="uz" allPosts={allPosts} caseStudies={caseStudies} />
      </main>
      <Footer lang="uz" />
    </>
  );
}
