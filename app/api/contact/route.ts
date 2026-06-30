import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendLeadNotification } from "@/lib/lead-notifier";

const schema = z.object({
  name: z.string().min(1).max(100),
  contact: z.string().min(1).max(200).optional(),
  email: z.string().email().max(200).optional(),
  phone: z.string().min(1).max(50).optional(),
  company: z.string().max(200).optional(),
  message: z.string().min(1).max(2000),
  source: z.string().max(100).optional(),
  website: z.string().max(0).optional(), // honeypot — must be empty
}).refine((data) => data.contact || data.email || data.phone, {
  message: "Contact, email, or phone is required",
  path: ["contact"],
});

// Simple in-memory rate limiter (per IP, 3 requests per 5 minutes)
const rateMap = new Map<string, number[]>();
const RATE_LIMIT = 3;
const RATE_WINDOW = 5 * 60 * 1000; // 5 minutes

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateMap.get(ip) || []).filter((t) => now - t < RATE_WINDOW);
  if (timestamps.length >= RATE_LIMIT) return true;
  timestamps.push(now);
  rateMap.set(ip, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot check — if website field is filled, it's a bot
    if (body.website) {
      // Silently accept to not tip off bots
      return NextResponse.json({ success: true });
    }

    const data = schema.parse(body);

    await sendLeadNotification({
      name: data.name,
      contact: data.contact,
      email: data.email,
      phone: data.phone,
      company: data.company,
      message: data.message,
      source: data.source || "contact_form",
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid form data", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
