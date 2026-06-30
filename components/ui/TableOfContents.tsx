"use client";

import { useMemo } from "react";

interface TocItem {
  id: string;
  text: string;
}

const tocLabels: Record<string, string> = {
  ru: "Содержание",
  en: "Table of Contents",
  uz: "Mundarija",
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u0400-\u04FF\u0600-\u06FF-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function extractHeadings(html: string): TocItem[] {
  const regex = /<h2[^>]*>(.*?)<\/h2>/gi;
  const items: TocItem[] = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    const text = match[1].replace(/<[^>]*>/g, "").trim();
    if (text) {
      items.push({ id: slugify(text), text });
    }
  }
  return items;
}

export function addHeadingIds(html: string): string {
  return html.replace(/<h2([^>]*)>(.*?)<\/h2>/gi, (_match, attrs, inner) => {
    const text = inner.replace(/<[^>]*>/g, "").trim();
    const id = slugify(text);
    return `<h2${attrs} id="${id}">${inner}</h2>`;
  });
}

export default function TableOfContents({
  headings,
  lang,
}: {
  headings: TocItem[];
  lang: string;
}) {
  const label = useMemo(() => tocLabels[lang] || tocLabels.en, [lang]);

  if (headings.length < 2) return null;

  return (
    <nav className="mb-10 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
        {label}
      </h2>
      <ol className="space-y-2">
        {headings.map((h, i) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-start gap-3 text-sm text-white/60 hover:text-white transition-colors group"
            >
              <span className="text-white/30 font-mono text-xs mt-0.5 group-hover:text-purple-400 transition-colors">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{h.text}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
