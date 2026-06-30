import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import {
  getWelcomeEmailHtml,
  getWelcomeEmailSubject,
} from "@/lib/emails/welcome-email";

const schema = z.object({
  email: z.string().email().max(200),
  name: z.string().max(100).optional(),
  lang: z.enum(["ru", "en", "uz"]).optional().default("ru"),
  website: z.string().max(0).optional(), // honeypot — must be empty
});

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Simple in-memory rate limiter (per IP, 3 requests per 5 minutes)
const rateMap = new Map<string, number[]>();
const RATE_LIMIT = 3;
const RATE_WINDOW = 5 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateMap.get(ip) || []).filter(
    (t) => now - t < RATE_WINDOW
  );
  if (timestamps.length >= RATE_LIMIT) return true;
  timestamps.push(now);
  rateMap.set(ip, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  try {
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

    // Honeypot check
    if (body.website) {
      return NextResponse.json({ success: true });
    }

    const data = schema.parse(body);

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    if (!RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not set");
      return NextResponse.json(
        { error: "Email service not configured" },
        { status: 500 }
      );
    }

    const resend = new Resend(RESEND_API_KEY);

    // 1. Add contact to Resend Audience (if configured)
    const RESEND_AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID;
    if (RESEND_AUDIENCE_ID) {
      try {
        await resend.contacts.create({
          audienceId: RESEND_AUDIENCE_ID,
          email: data.email,
          firstName: data.name || "",
        });
      } catch (e) {
        console.error("Resend audience error:", e);
      }
    }

    // 2. Send welcome email with PDF guide link
    const lang = data.lang ?? "ru";
    try {
      await resend.emails.send({
        from: "UNIKA Solutions <hello@unika-digital.com>",
        to: data.email,
        subject: getWelcomeEmailSubject(lang),
        html: getWelcomeEmailHtml(lang),
      });
    } catch (e) {
      console.error("Resend email send error:", e);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    // 3. Notify via Telegram
    const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;
    if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
      const text = [
        `<b>New Subscriber — unika.solutions</b>`,
        ``,
        `<b>Email:</b> ${escapeHtml(data.email)}`,
        data.name ? `<b>Name:</b> ${escapeHtml(data.name)}` : "",
        `<b>Language:</b> ${lang}`,
        `<b>Source:</b> AI Guide subscription`,
      ]
        .filter(Boolean)
        .join("\n");

      try {
        await fetch(
          `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: TELEGRAM_CHAT_ID,
              text,
              parse_mode: "HTML",
            }),
          }
        );
      } catch (e) {
        console.error("Telegram notification error:", e);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid form data", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Subscribe error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
