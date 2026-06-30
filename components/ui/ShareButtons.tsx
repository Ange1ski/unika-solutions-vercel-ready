"use client";

import { useState } from "react";
import { Linkedin, Send, Link } from "lucide-react";

const toastT = {
  ru: "Скопировано!",
  en: "Copied!",
  uz: "Nusxalandi!",
};

export default function ShareButtons({
  url,
  title,
  lang,
}: {
  url: string;
  title: string;
  lang: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;

  return (
    <div className="flex items-center gap-2 mt-4">
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-white/50 hover:text-white hover:bg-white/5 transition-colors"
      >
        <Linkedin className="w-4 h-4" />
        LinkedIn
      </a>
      <a
        href={telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-white/50 hover:text-white hover:bg-white/5 transition-colors"
      >
        <Send className="w-4 h-4" />
        Telegram
      </a>
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-white/50 hover:text-white hover:bg-white/5 transition-colors"
      >
        <Link className="w-4 h-4" />
        {copied ? toastT[lang as keyof typeof toastT] || toastT.en : "Copy"}
      </button>
    </div>
  );
}
