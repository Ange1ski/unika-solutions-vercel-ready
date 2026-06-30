"use client";

import { useState } from "react";
import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { Globe, Mail, MessageCircle, Phone, Calendar } from "lucide-react";
import { track } from "@/lib/gtag";

const CAL_LINK = "https://cal.com/unika-solutions/roi-audit";

const calButtonText: Record<string, string> = {
  en: "Book a Free ROI Audit",
  ru: "Забронировать созвон",
  uz: "Bepul ROI auditga yozilish",
};

const industryLabel: Record<string, string> = {
  en: "Industry", ru: "Отрасль", uz: "Soha",
};
const sizeLabel: Record<string, string> = {
  en: "Company Size", ru: "Размер компании", uz: "Kompaniya hajmi",
};
const industryOptions: Record<string, string[]> = {
  en: ["Select industry...", "E-Commerce", "Real Estate", "Digital Agency", "SaaS / IT", "Finance", "HR / Recruiting", "Education", "Healthcare", "Other"],
  ru: ["Выберите отрасль...", "E-Commerce", "Недвижимость", "Диджитал-агентство", "SaaS / IT", "Финансы", "HR / Рекрутинг", "Образование", "Медицина", "Другое"],
  uz: ["Sohani tanlang...", "E-Commerce", "Ko'chmas mulk", "Raqamli agentlik", "SaaS / IT", "Moliya", "HR / Rekruting", "Ta'lim", "Tibbiyot", "Boshqa"],
};
const sizeOptions: Record<string, string[]> = {
  en: ["Select size...", "1–10", "11–50", "51–200", "200+"],
  ru: ["Выберите размер...", "1–10", "11–50", "51–200", "200+"],
  uz: ["Hajmni tanlang...", "1–10", "11–50", "51–200", "200+"],
};

const contactIcons: Record<string, React.ElementType> = {
  Website: Globe,
  Email: Mail,
  "Почта": Mail,
  Telegram: MessageCircle,
  Phone: Phone,
  "Сайт": Globe,
  "Телефон": Phone,
  "Veb-sayt": Globe,
  "Telefon": Phone,
};

function getContactHref(type: string, value: string): string | null {
  const t = type.toLowerCase();
  if (t === "email" || t === "почта") return `mailto:${value}`;
  if (t === "telegram") return `https://t.me/${value.replace("@", "")}`;
  if (t === "phone" || t === "телефон" || t === "telefon") return `tel:${value.replace(/[^\d+]/g, "")}`;
  if (t === "website" || t === "сайт" || t === "veb-sayt") return `https://${value}`;
  return null;
}

export default function ContactPage({ lang }: { lang: Lang }) {
  const t = lang === "ru" ? ruSiteCopy.contact : content[lang].contact;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    contact: "",
    company: "",
    industry: "",
    companySize: "",
    message: "",
    website: "", // honeypot
  });

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          lang === "ru"
            ? {
                name: form.name,
                contact: form.contact,
                message: form.message,
                source: "contact_form",
                website: form.website,
              }
            : form
        ),
      });

      if (res.ok) {
        setStatus("sent");
        track.formSubmit();
        setForm({ name: "", email: "", phone: "", contact: "", company: "", industry: "", companySize: "", message: "", website: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-4">
              {t.title}
            </h1>
            <p className="text-lg text-[#ededed]/60 max-w-2xl mx-auto">
              {t.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column: Form */}
          <RevealOnScroll direction="left">
            <Card className="glass">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-[#ededed]/80 mb-2">
                      {t.form.name}
                    </label>
                    <Input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t.form.name}
                      required
                    />
                  </div>

                  {lang === "ru" ? (
                    <div>
                      <label className="block text-sm font-medium text-[#ededed]/80 mb-2">
                        {ruSiteCopy.contact.form.contact}
                      </label>
                      <Input
                        name="contact"
                        value={form.contact}
                        onChange={handleChange}
                        placeholder="+998 90 123 45 67 или @username"
                        required
                      />
                    </div>
                  ) : (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-[#ededed]/80 mb-2">
                          {content[lang].contact.form.email}
                        </label>
                        <Input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder={content[lang].contact.form.email}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[#ededed]/80 mb-2">
                          {content[lang].contact.form.phone || "Телефон"}
                        </label>
                        <Input
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+998 90 123 45 67"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[#ededed]/80 mb-2">
                          {content[lang].contact.form.company}
                        </label>
                        <Input
                          name="company"
                          value={form.company}
                          onChange={handleChange}
                          placeholder={content[lang].contact.form.company}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-[#ededed]/80 mb-2">
                            {industryLabel[lang] || industryLabel.en}
                          </label>
                          <select
                            name="industry"
                            value={form.industry}
                            onChange={handleChange}
                            className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none transition-colors appearance-none"
                          >
                            {(industryOptions[lang] || industryOptions.en).map((opt, i) => (
                              <option key={i} value={i === 0 ? "" : opt} className="bg-[#1a1a24] text-white">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#ededed]/80 mb-2">
                            {sizeLabel[lang] || sizeLabel.en}
                          </label>
                          <select
                            name="companySize"
                            value={form.companySize}
                            onChange={handleChange}
                            className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none transition-colors appearance-none"
                          >
                            {(sizeOptions[lang] || sizeOptions.en).map((opt, i) => (
                              <option key={i} value={i === 0 ? "" : opt} className="bg-[#1a1a24] text-white">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-[#ededed]/80 mb-2">
                      {t.form.message}
                    </label>
                    <Textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t.form.message}
                      rows={5}
                      required
                    />
                  </div>

                  {/* Honeypot — hidden from real users */}
                  <div className="absolute opacity-0 -z-10" aria-hidden="true" tabIndex={-1}>
                    <input
                      name="website"
                      value={form.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "sending"
                      ? "..."
                      : status === "sent"
                        ? ({ en: "Sent!", ru: "Отправлено!", uz: "Yuborildi!" } as Record<string, string>)[lang]
                        : t.form.submit}
                  </button>

                  <div aria-live="polite" role="status">
                    {status === "error" && (
                      <p className="text-sm text-red-400 text-center">
                        {{ en: "Something went wrong. Please try again.", ru: "Что-то пошло не так. Попробуйте ещё раз.", uz: "Xatolik yuz berdi. Qayta urinib ko'ring." }[lang]}
                      </p>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </RevealOnScroll>

          {/* Right Column: Contact Info */}
          <RevealOnScroll direction="right">
            <div className="flex flex-col gap-4">
              {t.info.map((item, i) => {
                const Icon =
                  contactIcons[item.type] || Globe;
                const href = getContactHref(item.type, item.value);

                const inner = (
                  <CardContent className="p-6 flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                        i % 2 === 0
                          ? "bg-[#6c5ce7]/10 text-[#6c5ce7]"
                          : "bg-[#00cec9]/10 text-[#00cec9]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-[#ededed]/50 mb-1">
                        {item.type}
                      </p>
                      <p className="text-white font-medium">{item.value}</p>
                    </div>
                  </CardContent>
                );

                return href ? (
                  <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="block">
                    <Card className="glass hover:border-[#6c5ce7]/30 transition-colors cursor-pointer">
                      {inner}
                    </Card>
                  </a>
                ) : (
                  <Card key={i} className="glass">
                    {inner}
                  </Card>
                );
              })}

              {/* Cal.com booking button */}
              <a
                href={CAL_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track.ctaClick("contact_cal_button")}
                className="mt-4 w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white font-semibold hover:opacity-90 transition-opacity"
              >
                <Calendar className="w-5 h-5" />
                {calButtonText[lang] || calButtonText.en}
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
