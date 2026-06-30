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
  return getAllBlogPosts("en").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug, "en");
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
      locale: "en_US",
      url: `https://www.unika.solutions/en/blog/${slug}`,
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
      canonical: `https://www.unika.solutions/en/blog/${slug}`,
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
  const post = getBlogPost(slug, "en");
  if (!post) notFound();
  const allPosts = getAllBlogPosts("en");
  const caseStudies = getAllCaseStudies("en");

  return (
    <>
      <ArticleSchema post={post} lang="en" />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.unika.solutions/en" },
        { name: "Blog", url: "https://www.unika.solutions/en/blog" },
        { name: post.title, url: `https://www.unika.solutions/en/blog/${post.slug}` },
      ]} />
      <Navbar lang="en" />
      <main className="pt-24">
        <BlogArticle post={post} lang="en" allPosts={allPosts} caseStudies={caseStudies} />
      </main>
      <Footer lang="en" />
    </>
  );
}
