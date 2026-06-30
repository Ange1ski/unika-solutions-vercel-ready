import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Условия использования услуг ИИ-автоматизации",
  description: "Условия использования услуг UNIKA: разбор процессов, пилоты, оплата, поддержка и права на результаты работ.",
  openGraph: {
    title: "Условия использования услуг ИИ-автоматизации | UNIKA",
    description: "Условия использования услуг UNIKA: разбор процессов, пилоты, оплата, поддержка и права на результаты работ.",
    url: "https://www.unika.solutions/terms",
    type: "website",
    siteName: "UNIKA",
    locale: "ru_RU",
    images: [{ url: "/api/og?title=Условия+использования&subtitle=Оплата+•+Гарантии+•+Интеллектуальная+собственность", width: 1200, height: 630, alt: "UNIKA — Условия использования" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/terms",
    languages: {
      "x-default": "https://www.unika.solutions/terms",
      ru: "https://www.unika.solutions/terms",
      en: "https://www.unika.solutions/en/terms",
      uz: "https://www.unika.solutions/uz/terms",
    },
  },
};

export default function TermsRu() {
  return (
    <>
      <Navbar lang="ru" />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold font-display mb-8">Условия использования</h1>
          <div className="prose prose-invert prose-sm max-w-none space-y-6 text-white/70">
            <p>Последнее обновление: 16 марта 2026</p>

            <h2 className="text-xl font-semibold text-white mt-8">1. Услуги</h2>
            <p>UNIKA предоставляет консультационные и внедренческие услуги по автоматизации бизнес-процессов. Объём услуг, результаты и сроки определяются в индивидуальных проектных соглашениях.</p>

            <h2 className="text-xl font-semibold text-white mt-8">2. Условия оплаты</h2>
            <p>Оплата, этапы и условия поддержки фиксируются в индивидуальном предложении. Для части проектов возможна оплата по этапам.</p>

            <h2 className="text-xl font-semibold text-white mt-8">3. Гарантии</h2>
            <ul>
              <li>Перед масштабированием может проводиться тестовый период или пилот.</li>
              <li>Критерии результата фиксируются до запуска: время ответа, количество ручных операций, скорость обработки или другая согласованная метрика.</li>
            </ul>

            <h2 className="text-xl font-semibold text-white mt-8">4. Интеллектуальная собственность</h2>
            <p>Процессы, настройки и материалы, разработанные для клиента, передаются клиенту после полной оплаты, если иное не указано в проектном соглашении. UNIKA сохраняет право использовать анонимизированные кейсы и методологии.</p>

            <h2 className="text-xl font-semibold text-white mt-8">5. Ограничение ответственности</h2>
            <p>Ответственность UNIKA ограничена суммой, уплаченной за услуги. Мы не несём ответственности за косвенные, случайные или последующие убытки.</p>

            <h2 className="text-xl font-semibold text-white mt-8">6. Техническая поддержка</h2>
            <p>Период поддержки определяется в проектном соглашении. После окончания поддержки можно согласовать дополнительное сопровождение.</p>

            <h2 className="text-xl font-semibold text-white mt-8">7. Контакты</h2>
            <p>По вопросам об условиях обращайтесь: contact@unika-digital.com</p>
          </div>
        </div>
      </main>
      <Footer lang="ru" />
    </>
  );
}
