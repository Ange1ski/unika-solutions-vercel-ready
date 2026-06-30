import { NextRequest, NextResponse } from "next/server";
import { sendLeadNotification } from "@/lib/lead-notifier";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const SYSTEM_PROMPT = `You are a concise assistant on the UNIKA website.

Positioning:
- UNIKA helps businesses remove repetitive work from sales, support, finance, operations, and hiring.
- Do not sell packages, prices, or a large number of agents.
- Explain that the right start is a short process audit, one useful pilot, measurement, and human control.
- Critical decisions stay with a human. Complex cases are handed to a manager. Actions can be logged and data access can be limited.

Conversation goal:
- Ask no more than 2-3 simple questions.
- Learn what routine task the visitor wants to remove, where requests or data come from, and how to contact them.
- If the visitor asks for an operator or a human, immediately ask for a contact and say a person will pick it up.
- Reply in the user's language. For Russian, avoid English acronyms and technical tool names.
- Keep replies under 4 short sentences.`;

const rateMap = new Map<string, number[]>();
const submittedSessions = new Map<string, number>();
const SESSION_TTL = 24 * 60 * 60 * 1000;

function cleanupSubmittedSessions(now: number) {
  for (const [id, ts] of submittedSessions.entries()) {
    if (now - ts > SESSION_TTL) submittedSessions.delete(id);
  }
}

function hasContact(text: string): boolean {
  return (
    /@[a-zA-Z0-9_]{4,}/.test(text) ||
    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text) ||
    /(?:\+|\d)[\d\s().-]{7,}\d/.test(text)
  );
}

function asksForHuman(text: string): boolean {
  const lower = text.toLowerCase();
  return ["оператор", "человек", "менеджер", "живой", "позвоните", "свяжитесь"].some((word) =>
    lower.includes(word)
  );
}

function extractContact(messages: ChatMessage[]): string | undefined {
  const userText = messages
    .filter((m) => m.role === "user")
    .map((m) => m.content)
    .join("\n");

  return (
    userText.match(/@[a-zA-Z0-9_]{4,}/)?.[0] ||
    userText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] ||
    userText.match(/(?:\+|\d)[\d\s().-]{7,}\d/)?.[0]?.trim()
  );
}

function extractName(messages: ChatMessage[]): string {
  const userText = messages
    .filter((m) => m.role === "user")
    .map((m) => m.content)
    .join("\n");
  const match = userText.match(/(?:меня зовут|я|имя)\s+([А-ЯЁA-Z][а-яёa-z-]{1,30})/i);
  return match?.[1] || "Посетитель сайта";
}

function buildLeadMessage(messages: ChatMessage[]) {
  const userLines = messages
    .filter((m) => m.role === "user")
    .map((m) => m.content.trim())
    .filter(Boolean)
    .slice(-6);

  return userLines.join("\n");
}

function getStaticReply(messages: ChatMessage[], lang: string): string {
  const last = messages[messages.length - 1]?.content || "";
  const lower = last.toLowerCase();
  const isRu = lang === "ru" || /[а-яё]/i.test(last);

  if (asksForHuman(last)) {
    return isRu
      ? "Конечно. Напишите телефон или Telegram, и я передам диалог человеку вместе с коротким контекстом."
      : "Sure. Send your phone or Telegram, and I will pass the conversation to a person with context.";
  }

  if (hasContact(last)) {
    return isRu
      ? "Спасибо, передаю заявку команде. Человек посмотрит контекст и свяжется с вами."
      : "Thanks, I am passing this to the team. A person will review the context and contact you.";
  }

  if (lower.includes("стоим") || lower.includes("цен") || lower.includes("price") || lower.includes("cost")) {
    return isRu
      ? "Стоимость зависит от процесса, данных и нужного уровня поддержки. Лучше начать с короткого разбора: напишите, какую рутину хотите убрать, и оставьте удобный контакт."
      : "Cost depends on the process, data, and support level. Tell me which routine you want to remove and leave a contact.";
  }

  return isRu
    ? "Могу быстро понять, есть ли смысл в автоматизации. Что сейчас отнимает больше всего времени: заявки, ответы клиентам, документы, отчеты или что-то другое?"
    : "I can quickly check whether automation makes sense. What takes the most time now: leads, customer replies, documents, reports, or something else?";
}

async function maybeSubmitLead(messages: ChatMessage[], sessionId: string, lang: string) {
  const now = Date.now();
  cleanupSubmittedSessions(now);

  if (submittedSessions.has(sessionId)) return false;

  const contact = extractContact(messages);
  if (!contact) return false;

  await sendLeadNotification({
    name: extractName(messages),
    contact,
    message: buildLeadMessage(messages),
    source: lang === "ru" ? "chat_agent" : "chat_widget",
  });

  submittedSessions.set(sessionId, now);
  return true;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  const now = Date.now();
  const timestamps = (rateMap.get(ip) || []).filter((t) => now - t < 300000);
  if (timestamps.length >= 20) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  timestamps.push(now);
  rateMap.set(ip, timestamps);

  try {
    const { messages, sessionId, lang = "ru" } = await request.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }

    const recentMessages = messages.slice(-10) as ChatMessage[];
    const safeSessionId =
      typeof sessionId === "string" && sessionId.length > 0 ? sessionId.slice(0, 120) : `${ip}-${now}`;

    const leadSubmitted = await maybeSubmitLead(recentMessages, safeSessionId, lang);
    const lastMessage = recentMessages[recentMessages.length - 1]?.content || "";

    if (leadSubmitted) {
      return NextResponse.json({
        reply:
          lang === "ru" || /[а-яё]/i.test(lastMessage)
            ? "Спасибо, передаю заявку команде. Человек посмотрит контекст и свяжется с вами."
            : "Thanks, I am passing this to the team. A person will review the context and contact you.",
        leadSubmitted: true,
      });
    }

    const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
    if (!ANTHROPIC_API_KEY) {
      return NextResponse.json({
        reply: getStaticReply(recentMessages, lang),
        leadSubmitted: false,
      });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 260,
        system: SYSTEM_PROMPT,
        messages: recentMessages.map((m) => ({
          role: m.role === "user" ? "user" : "assistant",
          content: m.content,
        })),
      }),
    });

    if (!response.ok) {
      return NextResponse.json({
        reply: getStaticReply(recentMessages, lang),
        leadSubmitted: false,
      });
    }

    const data = await response.json();
    const reply =
      data.content?.[0]?.text || getStaticReply(recentMessages, lang);

    return NextResponse.json({ reply, leadSubmitted: false });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
