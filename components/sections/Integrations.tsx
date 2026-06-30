"use client";

import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import type { Lang } from "@/data/content";

const t: Record<string, { tag: string; title: string; subtitle: string }> = {
  en: {
    tag: "Integrations",
    title: "Plugs Into Your Existing Stack",
    subtitle: "We integrate AI agents with the tools your team already uses",
  },
  ru: {
    tag: "Интеграции",
    title: "Встраивается в ваш стек",
    subtitle: "Интегрируем ИИ-агентов с инструментами, которые ваша команда уже использует",
  },
  uz: {
    tag: "Integratsiyalar",
    title: "Mavjud stekinggizga ulanadi",
    subtitle: "SI-agentlarni jamoangiz allaqachon foydalanadigan vositalar bilan integrasiya qilamiz",
  },
};

const integrations = [
  { name: "Bitrix24", color: "#00aeef" },
  { name: "1C", color: "#ffd700" },
  { name: "Telegram", color: "#26a5e4" },
  { name: "Slack", color: "#4a154b" },
  { name: "Google Workspace", color: "#4285f4" },
  { name: "Microsoft 365", color: "#d83b01" },
  { name: "HubSpot", color: "#ff7a59" },
  { name: "Salesforce", color: "#00a1e0" },
  { name: "n8n", color: "#ea4b71" },
  { name: "Trello", color: "#0079bf" },
  { name: "Notion", color: "#ffffff" },
  { name: "WhatsApp", color: "#25d366" },
  { name: "Instagram", color: "#e4405f" },
  { name: "Google Sheets", color: "#0f9d58" },
  { name: "Airtable", color: "#18bfff" },
  { name: "Zapier", color: "#ff4a00" },
];

export default function Integrations({ lang }: { lang: Lang }) {
  const c = t[lang] || t.en;

  return (
    <section className="py-20 px-6 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll direction="up">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">{c.tag}</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              {c.title}
            </h2>
            <p className="text-[#ededed]/60 max-w-2xl mx-auto">{c.subtitle}</p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll direction="up" delay={0.15}>
          <div className="flex flex-wrap justify-center gap-4">
            {integrations.map((item) => (
              <div
                key={item.name}
                className="px-5 py-3 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
              >
                <span
                  className="text-sm font-semibold"
                  style={{ color: item.color === "#ffffff" ? "#ededed" : item.color }}
                >
                  {item.name}
                </span>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-[#ededed]/30 mt-6">
            {
              { en: "...and 40+ more via API", ru: "...и ещё 40+ через API", uz: "...va API orqali yana 40+" }[lang]
            }
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
