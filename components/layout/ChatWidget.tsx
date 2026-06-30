"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { track } from "@/lib/gtag";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const t = {
  en: {
    greeting: "Hello! I'm the UNIKA AI assistant. I can tell you about our services, pricing, and help you choose a package. What are you interested in?",
    retry: "Please try again.",
    error: "Connection error. Please try later.",
    typing: "Typing...",
    placeholder: "Type a message...",
    online: "Online",
  },
  ru: {
    greeting: "Здравствуйте! Я помощник UNIKA. Могу быстро понять, какую рутину стоит автоматизировать первой. Что сейчас отнимает больше всего времени?",
    retry: "Попробуйте ещё раз.",
    error: "Ошибка соединения. Попробуйте позже.",
    typing: "Печатает...",
    placeholder: "Введите сообщение...",
    online: "На связи",
  },
  uz: {
    greeting: "Salom! Men UNIKA SI-yordamchisiman. Xizmatlarimiz, narxlarimiz haqida aytib beraman va paket tanlashda yordam beraman. Sizni nima qiziqtiradi?",
    retry: "Qaytadan urinib ko'ring.",
    error: "Ulanish xatosi. Keyinroq urinib ko'ring.",
    typing: "Yozmoqda...",
    placeholder: "Xabar yozing...",
    online: "Onlayn",
  },
};

export default function ChatWidget({ lang = "ru" }: { lang?: string }) {
  const l = t[lang as keyof typeof t] || t.ru;
  const [open, setOpen] = useState(false);
  const [sessionId] = useState(() =>
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: l.greeting },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleOpen = () => {
    setOpen(true);
    track.ctaClick("chatbot_opened");
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: Message = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages, sessionId, lang }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || l.retry },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: l.error },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={handleOpen}
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 animate-fade-in"
        aria-label="Open chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 left-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-6rem)] rounded-2xl bg-[#0a0a1a] border border-white/10 shadow-2xl flex flex-col animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 flex items-center justify-center">
            <MessageCircle className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              {lang === "ru" ? "UNIKA помощник" : "UNIKA AI"}
            </p>
            <p className="text-xs text-green-400">{l.online}</p>
          </div>
        </div>
        <button
          onClick={() => setOpen(false)}
          className="text-white/40 hover:text-white transition-colors"
          aria-label="Close chat"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-purple-600 text-white"
                  : "bg-white/5 text-white/80 border border-white/10"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/50">
              <span className="animate-pulse">{l.typing}</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={sendMessage}
        className="px-4 py-3 border-t border-white/10 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={l.placeholder}
          className="flex-1 rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-purple-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="w-10 h-10 rounded-lg bg-purple-600 text-white flex items-center justify-center hover:bg-purple-500 transition-colors disabled:opacity-30"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
