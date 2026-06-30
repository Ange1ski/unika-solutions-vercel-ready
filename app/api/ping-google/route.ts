import { NextResponse } from "next/server";

const SITEMAP_URL = "https://www.unika.solutions/sitemap.xml";

export async function GET() {
  const pingUrl = `https://www.google.com/ping?sitemap=${encodeURIComponent(SITEMAP_URL)}`;

  const res = await fetch(pingUrl);

  return NextResponse.json({
    status: res.status,
    pinged: pingUrl,
  });
}
