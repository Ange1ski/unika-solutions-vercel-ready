import { getAllBlogPosts } from "@/data/blog-posts";

const BASE_URL = "https://www.unika.solutions";

export async function GET() {
  const ruPosts = getAllBlogPosts("ru");
  const enPosts = getAllBlogPosts("en");

  const items = [
    ...ruPosts.map((post) => ({
      title: post.title,
      link: `${BASE_URL}/blog/${post.slug}`,
      description: post.excerpt,
      pubDate: post.date,
      guid: `${BASE_URL}/blog/${post.slug}`,
    })),
    ...enPosts.map((post) => ({
      title: post.title,
      link: `${BASE_URL}/en/blog/${post.slug}`,
      description: post.excerpt,
      pubDate: post.date,
      guid: `${BASE_URL}/en/blog/${post.slug}`,
    })),
  ];

  const escapeXml = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>UNIKA Solutions Blog</title>
    <link>${BASE_URL}</link>
    <description>AI automation insights for business — case studies, guides, and trends</description>
    <language>ru</language>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${item.link}</link>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${item.pubDate}</pubDate>
      <guid isPermaLink="true">${item.guid}</guid>
    </item>`
  )
  .join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}
