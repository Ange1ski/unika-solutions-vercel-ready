import type { BlogPost } from "@/data/blog-posts";

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.unika.solutions/#business",
    name: "UNIKA",
    description:
      "AI automation agency in Tashkent. Custom AI agents for Marketing, HR, Finance, Product & IT departments. Serving businesses in Uzbekistan, Kazakhstan, Kyrgyzstan, and Tajikistan.",
    url: "https://www.unika.solutions",
    telephone: "+998880098599",
    email: "contact@unika-digital.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "IT Park",
      addressLocality: "Tashkent",
      addressCountry: "UZ",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.2995,
      longitude: 69.2401,
    },
    areaServed: [
      { "@type": "Country", name: "Uzbekistan" },
      { "@type": "Country", name: "Kazakhstan" },
      { "@type": "Country", name: "Kyrgyzstan" },
      { "@type": "Country", name: "Tajikistan" },
    ],
    priceRange: "$$",
    openingHours: "Mo-Fr 09:00-18:00",
    foundingDate: "2025",
    sameAs: ["https://t.me/digital_nick111"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function PersonSchema({ lang }: { lang: string }) {
  const ceoTitle: Record<string, string> = {
    en: "Co-Founder & CEO",
    ru: "Сооснователь, продукт и техническая часть",
    uz: "Hammuassis va CEO",
  };
  const cooTitle: Record<string, string> = {
    en: "Co-Founder & COO",
    ru: "Сооснователь, клиенты и внедрение",
    uz: "Hammuassis va COO",
  };

  const founders = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Nikita Zamakhin",
      jobTitle: ceoTitle[lang] || ceoTitle.en,
      worksFor: {
        "@type": "Organization",
        name: "UNIKA",
        url: "https://www.unika.solutions",
      },
      knowsAbout: [
        "Artificial Intelligence",
        "Business Automation",
        "Multi-Agent Systems",
        "AI Architecture",
        "n8n Automation",
      ],
      url: "https://www.unika.solutions",
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Sergey Gorbachev",
      jobTitle: cooTitle[lang] || cooTitle.en,
      worksFor: {
        "@type": "Organization",
        name: "UNIKA",
        url: "https://www.unika.solutions",
      },
      knowsAbout: [
        "Business Development",
        "Operations Management",
        "Client Success",
        "Business Growth",
      ],
      url: "https://www.unika.solutions",
    },
  ];

  return (
    <>
      {founders.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

export function FAQSchema({
  faqs,
}: {
  faqs: { q: string; a: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema({ lang }: { lang: string }) {
  const isRu = lang === "ru";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType:
      ({ en: "AI Business Process Automation", ru: "Автоматизация бизнес-процессов", uz: "Biznes jarayonlarini SI-avtomatizatsiyalash" })[lang] || "AI Business Process Automation",
    provider: {
      "@type": "Organization",
      name: "UNIKA",
      url: "https://www.unika.solutions",
    },
    areaServed: {
      "@type": "Country",
      name: "Uzbekistan",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: isRu
        ? "Этапы работы"
        : ({ en: "Automation Packages", uz: "Avtomatizatsiya paketlari" })[lang] || "Automation Packages",
      itemListElement: isRu
        ? [
            {
              "@type": "Offer",
              name: "Разбор процессов",
              description: "Поиск ручной работы, потерь времени и первого сценария для пилота",
            },
            {
              "@type": "Offer",
              name: "Пилот",
              description: "Запуск одного измеримого сценария на реальных задачах",
            },
            {
              "@type": "Offer",
              name: "Поддержка",
              description: "Обучение команды, контроль качества и доработка после запуска",
            },
          ]
        : [
            {
              "@type": "Offer",
              name: "Starter",
              price: "2000",
              priceCurrency: "USD",
              description: "2 custom AI agents, n8n automation, 3 system integrations, 2 weeks support",
            },
            {
              "@type": "Offer",
              name: "Professional",
              price: "5000",
              priceCurrency: "USD",
              description: "5 AI agents, multi-agent orchestration, 5+ integrations, 1 month support",
            },
            {
              "@type": "Offer",
              name: "Enterprise",
              price: "10000",
              priceCurrency: "USD",
              description: "15+ agents, self-hosted infrastructure, enterprise integrations, 2 months support",
            },
          ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleSchema({ post, lang }: { post: BlogPost; lang: string }) {
  const ogImage = `https://www.unika.solutions/api/og?title=${encodeURIComponent(post.title)}`;
  const langMap: Record<string, string> = { ru: "ru-RU", en: "en-US", uz: "uz-UZ" };
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.dateISO,
    dateModified: post.dateISO,
    image: ogImage,
    inLanguage: langMap[lang] || "ru-RU",
    author: {
      "@type": "Person",
      name: "Nikita Zamakhin",
      url: "https://www.unika.solutions",
    },
    publisher: {
      "@type": "Organization",
      name: "UNIKA",
      url: "https://www.unika.solutions",
      logo: {
        "@type": "ImageObject",
        url: "https://www.unika.solutions/logo.png",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
