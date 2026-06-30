import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/data/blog-posts";
import { getAllCaseSlugs } from "@/data/case-studies";

const BASE_URL = "https://www.unika.solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/cases",
    "/about",
    "/blog",
    "/contact",
    "/pricing",
    "/privacy",
    "/terms",
    "/audit",
  ];

  const entries: MetadataRoute.Sitemap = [];

  // Root pages (RU — default)
  for (const route of routes) {
    entries.push({
      url: `${BASE_URL}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: route === "" ? 1 : 0.8,
    });
  }

  // EN pages
  for (const route of routes) {
    entries.push({
      url: `${BASE_URL}/en${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: route === "" ? 0.9 : 0.7,
    });
  }

  // UZ pages
  for (const route of routes) {
    entries.push({
      url: `${BASE_URL}/uz${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: route === "" ? 0.9 : 0.7,
    });
  }

  // Case studies — root (RU)
  for (const slug of getAllCaseSlugs()) {
    entries.push({
      url: `${BASE_URL}/cases/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Case studies — EN, UZ
  for (const lang of ["en", "uz"] as const) {
    for (const slug of getAllCaseSlugs()) {
      entries.push({
        url: `${BASE_URL}/${lang}/cases/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  // RU alias pages excluded — root routes already serve RU content

  // Blog posts — root (RU)
  for (const post of getAllBlogPosts("ru")) {
    entries.push({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  // Blog posts — EN, UZ (RU blog posts already in root /blog/)
  for (const lang of ["en", "uz"] as const) {
    for (const post of getAllBlogPosts(lang)) {
      entries.push({
        url: `${BASE_URL}/${lang}/blog/${post.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
