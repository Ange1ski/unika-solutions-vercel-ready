export type LeadPayload = {
  name: string;
  message: string;
  source?: string;
  contact?: string;
  email?: string;
  phone?: string;
  company?: string;
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function detectEmail(contact?: string): string | undefined {
  return contact?.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0];
}

function detectPhone(contact?: string): string | undefined {
  const value = contact?.match(/(?:\+|\d)[\d\s().-]{7,}\d/)?.[0];
  return value?.replace(/[^\d+]/g, "");
}

export async function sendLeadNotification(lead: LeadPayload) {
  const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;
  const source = lead.source || "site";
  const contact = lead.contact || lead.email || lead.phone || "";
  const email = lead.email || detectEmail(contact);
  const phone = lead.phone || detectPhone(contact);

  if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
    const text = [
      "<b>Новая заявка с сайта</b>",
      "",
      `<b>Источник:</b> ${escapeHtml(source)}`,
      `<b>Имя:</b> ${escapeHtml(lead.name)}`,
      contact ? `<b>Контакт:</b> ${escapeHtml(contact)}` : "",
      lead.company ? `<b>Компания:</b> ${escapeHtml(lead.company)}` : "",
      "",
      "<b>Сообщение:</b>",
      escapeHtml(lead.message),
      "",
      new Date().toLocaleString("ru-RU", { timeZone: "Asia/Tashkent" }),
    ]
      .filter(Boolean)
      .join("\n");

    await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text,
        parse_mode: "HTML",
      }),
    });
  }

  const CRM_WEBHOOK_URL = process.env.CRM_WEBHOOK_URL;
  if (CRM_WEBHOOK_URL) {
    try {
      await fetch(CRM_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: {
            TITLE: `Lead from unika.solutions: ${lead.name}`,
            NAME: lead.name,
            EMAIL: email ? [{ VALUE: email, VALUE_TYPE: "WORK" }] : [],
            PHONE: phone ? [{ VALUE: phone, VALUE_TYPE: "WORK" }] : [],
            COMPANY_TITLE: lead.company || "",
            COMMENTS: `${lead.message}\n\nContact: ${contact}\nSource: ${source}`,
            SOURCE_ID: "WEB",
            SOURCE_DESCRIPTION: "unika.solutions",
          },
        }),
      });
    } catch (e) {
      console.error("CRM webhook error:", e);
    }
  }
}
