import { NextResponse } from "next/server";
import { getAllBlogPosts } from "@/data/blog-posts";
import { getAllCaseSlugs } from "@/data/case-studies";

const KEY = "a339567e-1cdb-410d-91fb-c3a62a3d3dfe";
const HOST = "www.unika.solutions";
const BASE_URL = `https://${HOST}`;

function getAllUrls(): string[] {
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

  const urls: string[] = [];

  // Root (RU), EN, UZ static pages
  for (const prefix of ["", "/en", "/uz"]) {
    for (const route of routes) {
      urls.push(`${BASE_URL}${prefix}${route}`);
    }
  }

  // Case studies
  for (const slug of getAllCaseSlugs()) {
    urls.push(`${BASE_URL}/cases/${slug}`);
    urls.push(`${BASE_URL}/en/cases/${slug}`);
    urls.push(`${BASE_URL}/uz/cases/${slug}`);
  }

  // Blog posts
  for (const lang of ["ru", "en", "uz"] as const) {
    const prefix = lang === "ru" ? "" : `/${lang}`;
    for (const post of getAllBlogPosts(lang)) {
      urls.push(`${BASE_URL}${prefix}/blog/${post.slug}`);
    }
  }

  return urls;
}

export async function GET() {
  const urls = getAllUrls();

  const body = {
    host: HOST,
    key: KEY,
    keyLocation: `${BASE_URL}/${KEY}.txt`,
    urlList: urls,
  };

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });

  return NextResponse.json({
    status: res.status,
    submitted: urls.length,
    urls,
  });
}
