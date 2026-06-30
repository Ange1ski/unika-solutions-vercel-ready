import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Политика конфиденциальности — защита данных",
  description: "Политика конфиденциальности UNIKA. Как мы собираем, используем и защищаем данные заявок и переписок с сайта.",
  openGraph: {
    title: "Политика конфиденциальности — защита данных | UNIKA",
    description: "Политика конфиденциальности UNIKA. Как мы собираем, используем и защищаем данные заявок и переписок с сайта.",
    url: "https://www.unika.solutions/privacy",
    type: "website",
    siteName: "UNIKA",
    locale: "ru_RU",
    images: [{ url: "/api/og?title=Политика+конфиденциальности&subtitle=Защита+ваших+данных", width: 1200, height: 630, alt: "UNIKA — Политика конфиденциальности" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/privacy",
    languages: {
      "x-default": "https://www.unika.solutions/privacy",
      ru: "https://www.unika.solutions/privacy",
      en: "https://www.unika.solutions/en/privacy",
      uz: "https://www.unika.solutions/uz/privacy",
    },
  },
};

export default function PrivacyRu() {
  return (
    <>
      <Navbar lang="ru" />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold font-display mb-8">Политика конфиденциальности</h1>
          <div className="prose prose-invert prose-sm max-w-none space-y-6 text-white/70">
            <p>Последнее обновление: 16 марта 2026</p>

            <h2 className="text-xl font-semibold text-white mt-8">1. Какие данные мы собираем</h2>
            <p>Мы собираем информацию, которую вы предоставляете напрямую: имя, удобный контакт, название компании при наличии и текст сообщения при заполнении формы или общении с помощником сайта.</p>

            <h2 className="text-xl font-semibold text-white mt-8">2. Как мы используем данные</h2>
            <p>Мы используем информацию для ответа на ваши запросы, предоставления услуг ИИ-автоматизации и отправки релевантных деловых сообщений. Мы не продаём и не передаём ваши данные третьим лицам.</p>

            <h2 className="text-xl font-semibold text-white mt-8">3. Безопасность данных</h2>
            <p>Мы применяем разумные меры безопасности для защиты персональной информации, ограничиваем доступ к данным и используем защищённое соединение сайта.</p>

            <h2 className="text-xl font-semibold text-white mt-8">4. Аналитика</h2>
            <p>Мы используем аналитические системы с режимом согласия для понимания того, как посетители взаимодействуют с сайтом. Вы можете отказаться от аналитического отслеживания через баннер файлов cookie.</p>

            <h2 className="text-xl font-semibold text-white mt-8">5. Файлы cookie</h2>
            <p>Наш сайт использует технические файлы cookie для работы сайта и аналитические файлы cookie с вашего согласия. Вы можете управлять настройками через баннер при первом посещении.</p>

            <h2 className="text-xl font-semibold text-white mt-8">6. Ваши права</h2>
            <p>Вы имеете право запросить доступ к вашим данным, их исправление или удаление. Для этого свяжитесь с нами по почте.</p>

            <h2 className="text-xl font-semibold text-white mt-8">7. Контакты</h2>
            <p>По вопросам конфиденциальности обращайтесь: contact@unika-digital.com</p>
          </div>
        </div>
      </main>
      <Footer lang="ru" />
    </>
  );
}
