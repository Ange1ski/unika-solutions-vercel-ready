import type { Lang } from "./content";
import { ruCaseStudies } from "./ru-case-studies";

export interface CaseStudy {
  slug: string;
  label: string;
  title: string;
  problem: string;
  built: string;
  metrics: { value: string; label: string }[];
  quote: string;
  timeline: string;
  tools: string[];
  results: string[];
  content: string;
}

const cases: Record<Lang, CaseStudy[]> = {
  en: [
    {
      slug: "content-production",
      label: "Our own agency",
      title: "Content: 4 → 14 Posts/Week + LinkedIn + SEO Blog",
      problem: "The team could only produce 4 Instagram posts per week. No LinkedIn presence, no SEO blog. Content was the bottleneck for growth. Every post required manual research, writing, editing, and visual brief creation — all done by one person.",
      built: "We built an AI-powered content pipeline that handles the entire process from topic research to scheduling. The system generates drafts in our brand voice, creates visual briefs for designers, and schedules across 3 channels: Instagram (14/week), LinkedIn (5/week), and an SEO blog with keyword-optimized articles.",
      metrics: [
        { value: "3.5×", label: "Content output" },
        { value: "3+", label: "Channels covered" },
        { value: "10 hrs/wk", label: "Time saved" },
      ],
      quote: "We went from struggling with 4 posts to running 3 content channels on autopilot.",
      timeline: "2 weeks from start to full pipeline running",
      tools: ["Claude API", "n8n", "Google Sheets", "Telegram Bot"],
      results: [
        "Instagram grew from 4 to 14 posts/week with consistent quality",
        "LinkedIn launched from zero — 5 posts/week, growing follower base",
        "SEO blog launched with keyword-targeted articles driving organic traffic",
        "10+ hours per week freed up for strategy and client work",
      ],
      content: `<h2>The Starting Point: One Person, Four Posts, Zero Scale</h2>
<p>When we looked at our own content operation, the numbers were sobering. One team member was responsible for everything: researching topics, writing copy, creating visual briefs, editing, and scheduling. The result was 4 Instagram posts per week — and even those felt rushed.</p>
<p>We had no LinkedIn presence at all. No SEO blog. Our potential clients couldn't find us through organic search, and we were invisible on the platform where B2B decisions actually happen. Content wasn't just a weakness — it was the ceiling on our growth.</p>

<h2>Diagnosing the Bottleneck</h2>
<p>We mapped the content creation process step by step. Each Instagram post took approximately 2.5 hours from idea to publication:</p>
<div class="blog-key">
<strong>Per-post breakdown:</strong> 40 min topic research → 45 min writing → 30 min editing → 20 min visual brief → 15 min scheduling and hashtags
</div>
<p>That's 10 hours per week for just 4 posts. Adding LinkedIn and a blog would have required hiring 1-2 more people — or finding a fundamentally different approach.</p>

<h2>The Architecture: An AI Content Pipeline</h2>
<p>We designed a multi-stage automation pipeline using n8n as the orchestration layer and Claude API as the content engine. Here's how it works:</p>
<p><strong>Stage 1 — Topic Research.</strong> Every Monday, the system pulls trending topics from our industry, analyzes competitor content, and cross-references with our keyword strategy stored in Google Sheets. It generates 20+ topic suggestions ranked by relevance and SEO potential.</p>
<p><strong>Stage 2 — Draft Generation.</strong> For each approved topic, Claude API generates a draft in our brand voice. We spent significant time engineering the prompts — feeding it our best-performing posts, brand guidelines, and audience personas. The system produces different formats: carousels for Instagram, long-form for LinkedIn, and SEO-optimized articles for the blog.</p>
<p><strong>Stage 3 — Visual Briefs.</strong> For every post, the pipeline automatically generates a visual brief: color palette reference, text overlay suggestions, layout direction. This cut our designer's turnaround time in half.</p>
<p><strong>Stage 4 — Review & Schedule.</strong> Drafts arrive in a Telegram bot for review. One tap to approve, or quick inline editing. Approved content is automatically scheduled across all platforms.</p>

<h2>Week-by-Week Results</h2>
<table>
<thead><tr><th>Week</th><th>Instagram</th><th>LinkedIn</th><th>Blog</th><th>Total</th></tr></thead>
<tbody>
<tr><td>Before</td><td>4 posts</td><td>0</td><td>0</td><td>4</td></tr>
<tr><td>Week 1</td><td>8 posts</td><td>3 posts</td><td>1 article</td><td>12</td></tr>
<tr><td>Week 2</td><td>12 posts</td><td>5 posts</td><td>2 articles</td><td>19</td></tr>
<tr><td>Week 3+</td><td>14 posts</td><td>5 posts</td><td>2 articles</td><td>21</td></tr>
</tbody>
</table>

<h2>The Prompt Engineering That Made It Work</h2>
<p>The biggest challenge wasn't the automation — it was making the AI output indistinguishable from human-written content. We iterated through 30+ prompt versions before landing on a system that consistently produced on-brand copy. Key principles:</p>
<ul>
<li>Feed the model 20 examples of our highest-performing posts as reference</li>
<li>Include explicit brand voice guidelines: tone, banned words, preferred structures</li>
<li>Use a two-pass system — first draft for content, second pass for tone and CTA optimization</li>
<li>Different prompt templates for different platforms (Instagram carousel ≠ LinkedIn thought leadership)</li>
</ul>

<div class="blog-callout">
<strong>Lesson learned:</strong> AI content quality is 80% prompt engineering and 20% model capability. We spent more time on prompts than on the entire n8n workflow.
</div>

<h2>What Changed Beyond the Numbers</h2>
<p>The quantitative results speak for themselves: 3.5× content output, 3 channels instead of 1, 10+ hours per week freed up. But the qualitative shift was even more significant. Our content person went from being a "post factory" to a content strategist — reviewing, approving, and directing rather than writing every word from scratch.</p>
<p>Our SEO blog started ranking for target keywords within 6 weeks. LinkedIn became a genuine lead source, with inbound inquiries arriving weekly from posts that would never have existed without this pipeline.</p>`,
    },
    {
      slug: "real-estate-leads",
      label: "Real estate agency · 10 brokers",
      title: "Zero Lost Leads: AI Agent in Trello + CRM",
      problem: "Leads came from 5+ sources: website forms, Instagram DMs, WhatsApp, phone calls, and referrals. Brokers forgot to follow up, notes were scattered across notebooks and chats. The agency was losing deals due to organizational chaos, not competition. Management had zero visibility into the pipeline.",
      built: "We deployed an AI agent that captures leads from all channels into Trello, automatically assigns them to the right broker based on area and specialization, sends follow-up reminders, and syncs everything with the CRM. The agent also generates a daily summary for management showing pipeline health.",
      metrics: [
        { value: "0", label: "Lost leads" },
        { value: "100%", label: "Follow-up rate" },
        { value: "2×", label: "Response speed" },
      ],
      quote: "Before, we forgot half of our leads. Now every inquiry is tracked and assigned automatically.",
      timeline: "3 weeks from audit to full deployment",
      tools: ["n8n", "Trello API", "Bitrix24", "Telegram Bot", "WhatsApp API"],
      results: [
        "Zero leads lost — every inquiry captured and tracked automatically",
        "100% follow-up rate within 2 hours (vs 48-72 hours before)",
        "Management dashboard with real-time pipeline visibility",
        "Brokers freed from admin work — more time for showings and closings",
      ],
      content: `<h2>The Agency: 10 Brokers, 5 Channels, Zero System</h2>
<p>This real estate agency in Tashkent had 10 active brokers and a growing reputation. Business was good — leads were coming in from everywhere: website contact forms, Instagram DMs, WhatsApp messages, phone calls, and referrals from past clients. The problem wasn't lead generation. It was what happened after a lead arrived.</p>
<p>There was no central system. Each broker had their own notebook, WhatsApp chats, and memory. When a lead came in through the website, someone would copy it into a group chat. Instagram DMs sat unanswered for hours. Phone leads were written on sticky notes that got lost. The agency estimated they were losing 30-40% of all leads simply because nobody followed up in time.</p>

<h2>The Audit: Where Leads Were Dying</h2>
<p>During our initial audit, we tracked every lead source for one week. The results were worse than the agency expected:</p>
<div class="blog-key">
<strong>Lead leakage by channel:</strong> Website forms — 15% never contacted. Instagram DMs — 40% response time >24 hours. WhatsApp — 25% lost in group chat noise. Phone calls — 20% with no follow-up notes. Referrals — 35% assigned to wrong broker.
</div>
<p>The average first-response time was 48-72 hours. In real estate, the first agent to respond wins the client 78% of the time. This agency was consistently last to respond.</p>
<p>Management had no dashboard, no pipeline view, no way to know which deals were active and which had gone cold. Monthly meetings relied on brokers' verbal reports — inaccurate and incomplete.</p>

<h2>The Solution: AI-Powered Lead Orchestration</h2>
<p>We built a centralized system using n8n as the automation backbone, Trello as the visual pipeline, and Bitrix24 as the CRM. Here's the architecture:</p>
<p><strong>Lead Capture Layer.</strong> We connected all 5 lead sources to a single n8n workflow. Website forms trigger instantly via webhook. Instagram DMs are monitored via the Graph API. WhatsApp messages are captured through the WhatsApp Business API. Phone calls are logged by brokers through a simple Telegram bot command. Referrals get their own intake form.</p>
<p><strong>Smart Assignment.</strong> Every lead is automatically classified by: (a) property type interest (apartment, house, commercial), (b) location/district preference, and (c) budget range. The AI agent matches these criteria against broker specializations and current workload, then assigns to the optimal broker. If the primary broker doesn't respond within 30 minutes, the lead is escalated to a backup.</p>
<p><strong>Follow-up Engine.</strong> After assignment, the system sends automatic reminders: 30 minutes (Telegram ping), 2 hours (escalation warning), 4 hours (auto-reassignment). Every interaction is logged. The broker can update lead status directly from Telegram — no need to open Trello or CRM manually.</p>
<p><strong>Management Dashboard.</strong> Every morning at 9 AM, the agency director receives a Telegram summary: new leads overnight, pending follow-ups, pipeline health by stage, broker response times, and deals approaching close. Weekly reports are auto-generated in Google Sheets.</p>

<h2>Implementation Timeline</h2>
<table>
<thead><tr><th>Week</th><th>Phase</th><th>Deliverables</th></tr></thead>
<tbody>
<tr><td>Week 1</td><td>Audit & Setup</td><td>Process mapping, Trello board structure, n8n workflows for website + Instagram</td></tr>
<tr><td>Week 2</td><td>Integration</td><td>WhatsApp + phone + referral capture, smart assignment logic, Bitrix24 sync</td></tr>
<tr><td>Week 3</td><td>Launch & Training</td><td>Broker onboarding, Telegram bot commands, management dashboard, go-live</td></tr>
</tbody>
</table>

<h2>Results After 30 Days</h2>
<p>The transformation was immediate. In the first week alone, the system captured 12 leads that would have been lost under the old process. By day 30:</p>
<ul>
<li>Zero leads lost — every single inquiry from all 5 channels captured and tracked</li>
<li>Average first-response time dropped from 48-72 hours to under 2 hours</li>
<li>Follow-up rate went from an estimated 60% to a verified 100%</li>
<li>Brokers reported spending 40% less time on admin and more time on showings</li>
<li>Management could see the entire pipeline in real-time for the first time ever</li>
</ul>

<div class="blog-callout">
<strong>The key insight:</strong> This agency didn't need more leads — they needed to stop losing the ones they already had. The AI agent didn't replace brokers; it gave them superpowers by eliminating the admin overhead that was burying them.
</div>`,
    },
    {
      slug: "instagram-ai-consultant",
      label: "Online store · 3-person team",
      title: "Instagram AI Consultant: −3 Hours/Day of Routine",
      problem: "A 3-person team spent 3+ hours daily answering the same Instagram DM questions: product availability, sizing, shipping costs, return policy. No time left for actual order processing, inventory management, and shipping. Customer response time averaged 4-6 hours during business hours and zero response overnight.",
      built: "We built an AI consultant that lives in Instagram DMs. It handles product recommendations based on customer preferences, answers FAQ questions, provides order status updates, and routes complex issues to the human team. Different conversation funnels for new customers, returning customers, and post-purchase support.",
      metrics: [
        { value: "−3 hrs", label: "Daily routine saved" },
        { value: "80%", label: "Auto-handled inquiries" },
        { value: "24/7", label: "Response time" },
      ],
      quote: "Our Instagram now answers customers at 3 AM. We focus on what actually moves the business.",
      timeline: "2 weeks from concept to live AI consultant",
      tools: ["Claude API", "Instagram Graph API", "n8n", "Google Sheets"],
      results: [
        "80% of DM inquiries handled without human involvement",
        "24/7 instant response — including nights and weekends",
        "3+ hours per day freed for order processing and growth",
        "Customer satisfaction improved — faster, more consistent answers",
      ],
      content: `<h2>The Store: 3 People Drowning in DMs</h2>
<p>This online store sells fashion accessories through Instagram — their primary sales channel. With 15,000+ followers and growing, they were getting 40-60 DM inquiries per day. Three team members handled everything: DM responses, order processing, inventory management, packaging, and shipping.</p>
<p>The math was brutal. Each DM conversation took an average of 5-7 minutes (multiple back-and-forth messages). At 50 inquiries per day, that's over 4 hours consumed by DMs alone. And 80% of those conversations were the same questions repeated endlessly.</p>

<h2>The Message Audit: What Customers Actually Ask</h2>
<p>We analyzed 500 DM conversations over two weeks and categorized every inquiry:</p>
<div class="blog-key">
<strong>DM breakdown:</strong> Product availability/sizing — 35%. Shipping costs and delivery times — 20%. Return/exchange policy — 15%. Product recommendations ("What goes with X?") — 10%. Order status — 10%. Complex/custom requests — 10%.
</div>
<p>90% of inquiries could be answered with information already available — product catalog data, shipping tables, and store policies. The team was essentially acting as a human FAQ page for 3+ hours every day.</p>
<p>Worse, response times during business hours averaged 4-6 hours (because the team was busy with other tasks), and after-hours messages got zero response until the next morning. In e-commerce, a delayed response often means a lost sale.</p>

<h2>Building the AI Consultant</h2>
<p>We designed an AI consultant with three distinct conversation funnels, each optimized for a different customer type:</p>
<p><strong>Funnel 1: New Customer.</strong> When a new follower sends their first DM, the AI greets them, asks what they're looking for, and provides personalized product recommendations based on their stated preferences. It can share product photos, prices, available sizes, and direct links to order. If the customer is interested, it guides them through the purchase process.</p>
<p><strong>Funnel 2: Returning Customer.</strong> Recognized customers (matched by Instagram username against the order database in Google Sheets) get a different experience. The AI knows their purchase history and can suggest complementary items. It handles re-orders, size exchanges, and loyalty-based offers.</p>
<p><strong>Funnel 3: Post-Purchase Support.</strong> Customers who have active orders can ask about delivery status, tracking numbers, return procedures, and exchange policies. The AI pulls real-time data from the order management sheet.</p>

<h2>The Technical Setup</h2>
<p>The system runs on three components:</p>
<ul>
<li><strong>Claude API</strong> — powers the conversational AI with product knowledge, store policies, and brand voice</li>
<li><strong>n8n</strong> — orchestrates the workflow: receives Instagram webhook events, routes to appropriate funnel, calls Claude API, sends responses back through Instagram Graph API</li>
<li><strong>Google Sheets</strong> — serves as the product catalog and order database (the store was already using it), keeping the AI updated with real-time inventory and pricing</li>
</ul>
<p>We trained the AI on the full product catalog (200+ items), store policies, shipping tables for all regions, and 50 example conversations that showed the ideal tone and response style. A key design decision: the AI never pretends to be human. It introduces itself as an AI assistant and transparently escalates to the human team when it encounters questions it can't handle confidently.</p>

<h2>The Escalation Protocol</h2>
<p>Not everything should be automated. We built clear escalation rules:</p>
<ul>
<li>Custom orders or bulk inquiries → forwarded to the team with full conversation context</li>
<li>Complaints or negative sentiment → immediate team notification via Telegram</li>
<li>Customer explicitly asks to speak to a human → instant handoff with conversation summary</li>
<li>AI confidence below threshold → "Let me check with the team" response, forwarded for human review</li>
</ul>

<h2>Results: Before vs. After</h2>
<table>
<thead><tr><th>Metric</th><th>Before</th><th>After</th></tr></thead>
<tbody>
<tr><td>Daily time on DMs</td><td>3-4 hours</td><td>30-45 min (complex only)</td></tr>
<tr><td>Average response time</td><td>4-6 hours</td><td>Under 30 seconds</td></tr>
<tr><td>Night/weekend responses</td><td>None</td><td>24/7 instant</td></tr>
<tr><td>Inquiries auto-handled</td><td>0%</td><td>80%</td></tr>
<tr><td>Customer satisfaction</td><td>Mixed (slow replies)</td><td>Consistently positive</td></tr>
</tbody>
</table>

<div class="blog-callout">
<strong>The unexpected win:</strong> Sales from DMs increased by 25% in the first month — not because the AI "sold harder," but because it responded instantly to every inquiry. Customers who got answers at 11 PM placed orders at 11 PM. Previously, they would have moved on to a competitor by morning.
</div>`,
    },
  ],
  ru: [
    {
      slug: "content-production",
      label: "Наше агентство",
      title: "Конт��нт: 4 → 14 постов/нед + LinkedIn + SEO-блог",
      problem: "Команда выпускала только 4 поста в Instagram в неделю. Ни LinkedIn, ни блога. Контент был узким местом для роста. Каждый пост требовал ручного ресёрча, написания, редактуры и создания визуального брифа — всё делал один человек.",
      built: "Мы построили ИИ-пайплайн контента, который обрабатывает весь процесс от исследования тем до планирования. Система генерирует драфты в нашем бренд-войсе, создаёт визуальные брифы для дизайнеров и планирует публикации по 3 каналам: Instagram (14/нед), LinkedIn (5/нед) и SEO-блог с оптимизированными статьями.",
      metrics: [
        { value: "3,5×", label: "Объём контента" },
        { value: "3+", label: "Канала охвачено" },
        { value: "10 ч/нед", label: "Сэкономлено" },
      ],
      quote: "С трудом делали 4 поста — теперь ведём 3 канала на автопилоте.",
      timeline: "2 недели от старта до полного запуска пайплайна",
      tools: ["Claude API", "n8n", "Google Sheets", "Telegram Bot"],
      results: [
        "Instagram вырос с 4 до 14 постов/нед с постоянным качеством",
        "LinkedIn запущен с нуля — 5 постов/нед, растущая база подписчиков",
        "SEO-блог запущен с оптимизированными статьями для органического трафика",
        "10+ часов в неделю высвобождено для стратегии и работы с клиентами",
      ],
      content: `<h2>Отправная точка: один человек, четыре поста, ноль масштаба</h2>
<p>Когда мы проанализировали собственный контент-процесс, цифры отрезвляли. Один член команды отвечал за всё: исследование тем, написание текстов, создание визуальных брифов, редактуру и планирование публикаций. Результат — 4 поста в Instagram в неделю, и даже они делались впопыхах.</p>
<p>LinkedIn-присутствия не было вообще. SEO-блога тоже. Потенциальные клиенты не могли найти нас через органический поиск, и мы были невидимы на платформе, где принимаются B2B-решения. Контент был не просто слабым местом — он был потолком нашего роста.</p>

<h2>Диагностика узкого места</h2>
<p>Мы расписали процесс создания контента по шагам. На каждый пост в Instagram уходило примерно 2,5 часа от идеи до публикации:</p>
<div class="blog-key">
<strong>Разбивка на один пост:</strong> 40 мин ресёрч → 45 мин написание → 30 мин редактура → 20 мин визуальный бриф → 15 мин планирование и хештеги
</div>
<p>Это 10 часов в неделю на 4 поста. Добавить LinkedIn и блог означало бы нанять 1-2 человек — или найти принципиально другой подход.</p>

<h2>Архитектура: ИИ-пайплайн контента</h2>
<p>Мы спроектировали многоступенчатый пайплайн автоматизации на n8n в качестве оркестратора и Claude API как контент-движка. Вот как он работае��:</p>
<p><strong>Этап 1 — Исследование тем.</strong> Каждый понедельник система подтягивает трендовые темы из индустрии, анализирует контент конкурентов и сверяет с нашей ключевой стратегией в Google Sheets. Генерирует 20+ предложений тем, ранжированных по релевантности и SEO-потенциалу.</p>
<p><strong>Этап 2 — Генерация драфтов.</strong> Для каждой одобренной темы Claude API генерирует черновик в нашем бренд-войсе. Мы потратили значительное время на инжиниринг промптов — загружали лучшие публикации, гайдлайны бренда и аудиторные персоны. Система создаёт разные форматы: карусели для Instagram, лонгриды для LinkedIn и SEO-оптимизированные статьи для блога.</p>
<p><strong>Этап 3 — Визуальные брифы.</strong> Для каждого поста пайплайн автоматически генерирует визуальный бриф: референс цветовой палитры, варианты текстовых наложений, направление макета. Это вдвое сократило время работы дизайнера.</p>
<p><strong>Этап 4 — Ревью и планирование.</strong> Черновики приходят в Telegram-бот на утверждение. Одно нажатие для одобрения или быстрое редактирование прямо в чате. Одобренный контент автоматически планируется по всем платформам.</p>

<h2>Результаты по неделям</h2>
<table>
<thead><tr><th>Нед��ля</th><th>Instagram</th><th>LinkedIn</th><th>Блог</th><th>Итого</th></tr></thead>
<tbody>
<tr><td>До</td><td>4 поста</td><td>0</td><td>0</td><td>4</td></tr>
<tr><td>Неделя 1</td><td>8 постов</td><td>3 поста</td><td>1 статья</td><td>12</td></tr>
<tr><td>Неделя 2</td><td>12 постов</td><td>5 постов</td><td>2 статьи</td><td>19</td></tr>
<tr><td>Неде��я 3+</td><td>14 постов</td><td>5 постов</td><td>2 статьи</td><td>21</td></tr>
</tbody>
</table>

<h2>Промпт-инжиниринг, который решил всё</h2>
<p>Главный вызов был не в автоматизации — а в том, чтобы выход ИИ был неотличим от написанного человеком. Мы перебрали 30+ версий промптов, прежде чем нашли систему, которая стабильно выдаёт контент в нашем стиле. Ключевые принципы:</p>
<ul>
<li>Загружать модели 20 примеров наших лучших публикаций как референс</li>
<li>Включать явные гайдлайны бренд-войса: тон, запрещённые слова, предпочтительные структуры</li>
<li>Использова��ь двухпроходную систему — первый драфт для содержания, второй — для тона и оптимизации CTA</li>
<li>Разные шаблоны промптов для разных платформ (карусель Instagram ≠ мнение лидера на LinkedIn)</li>
</ul>

<div class="blog-callout">
<strong>Важный урок:</strong> Качество ИИ-контента на 80% зависит от промпт-инжиниринга и на 20% от модели. Мы потратили на промпты больше времени, чем на весь n8n-воркфлоу.
</div>

<h2>Что изменилось помимо цифр</h2>
<p>Количественные результаты говорят сами за себя: 3,5× объём контента, 3 канала вместо одного, 10+ часов в неделю высвобождено. Но качественный сдвиг был ещё значительнее. Наш контент-менеджер из «фабрики постов» превратился в контент-стратега — ревьюит, одобряет и направляет вместо того, чтобы писать каждое слово с нуля.</p>
<p>SEO-блог начал ранжироваться по целевым ключевым словам в течение 6 недель. LinkedIn стал настоящим источником лидов — входящие запросы начали приходить еженедельно из постов, которые без пайплайна никогда бы не появились.</p>`,
    },
    {
      slug: "real-estate-leads",
      label: "Агентство недвижимости · 10 брокеров",
      title: "Ноль потерянных лидов: ИИ-агент в Trello + CRM",
      problem: "Лиды приходили из 5+ источников: формы на сайте, Instagram DM, WhatsApp, звонки и рекомендации. Брокеры забывали перезвонить, заметки были разбросаны по блокнотам и чатам. Агентство теряло сделки из-за организационного хаоса, а не конкурентов. У руководства не было видимости пайплайна.",
      built: "Мы развернули ИИ-агента, который захватывает лиды из всех каналов в Trello, автоматически назначает нужному брокеру по району и специализации, отправляет напоминания о follow-up и синхронизирует всё с CRM. Агент также генерирует ежедневную сводку для руководства по здоровью пайплайна.",
      metrics: [
        { value: "0", label: "Потеря��ных лидов" },
        { value: "100%", label: "Follow-up rate" },
        { value: "2×", label: "Скорость ответа" },
      ],
      quote: "Раньше забывали половину заявок. Теперь каждый запрос отслеживается и назначается автоматически.",
      timeline: "3 недели от аудита до полного развёртывания",
      tools: ["n8n", "Trello API", "Bitrix24", "Telegram Bot", "WhatsApp API"],
      results: [
        "Ноль потерянных лидов — каждая заявка захватывается и отслеживается автоматически",
        "100% follow-up за 2 часа (вместо 48–72 часов раньше)",
        "Дашборд для руководства с видимостью пайплайна в реальном времени",
        "Брокеры освобождены от админ-работы — больше времени на показы и закрытия",
      ],
      content: `<h2>Агентство: 10 брокеров, 5 каналов, ноль системы</h2>
<p>Это агентство недвижимости в Ташкенте с 10 активными брокерами и растущей репутацией. Бизнес шёл хорошо — лиды приходили отовсюду: формы на сайте, Instagram DM, WhatsApp-сообщения, телефонные звонки и рекомендации от прошлых клиентов. Проблема была не в генерации лидов. Проблема была в том, что происходило после.</p>
<p>Центральной системы не было. У каждого брокера свой блокнот, свои чаты в WhatsApp, своя память. Когда приходил лид через сайт, кто-то копировал его в групповой чат. DM в Instagram оставались без ответа часами. Заявки по телефону записывались на стикерах, которые терялись. По оценке агентства, они теряли 30-40% всех лидов просто потому, что никто не успевал перезвонить вовремя.</p>

<h2>Аудит: где умирали ли��ы</h2>
<p>На первичном аудите мы отследили каждый источник лидов в течение недели. Результаты оказались хуже ожиданий агентства:</p>
<div class="blog-key">
<strong>Утечка лидов по каналам:</strong> Формы на сайте — 15% без контакта. Instagram DM — 40% время ответа >24 часа. WhatsApp — 25% потеряны в шуме группового чата. Телефон — 20% без follow-up записей. Рекомендации — 35% назначены не тому брокеру.
</div>
<p>Среднее время первого ответа — 48-72 часа. В недвижимости первый агент, который ответил, получает клиента в 78% случаев. Это агентство стабильно отвечало последним.</p>
<p>У руководства не было дашборда, видимости пайплайна, способа узнать, какие сделки активны, а какие остыли. Ежемесячные планёрки строились на устных отчётах брокеров — неточных и неполных.</p>

<h2>Решение: ИИ-оркестрация лидов</h2>
<p>Мы построили централизованную систему на n8n как бэкенд автоматизации, Trello как визуальный пайплайн и Bitrix24 как CRM. Вот архитектура:</p>
<p><strong>Слой захвата лидов.</strong> Все 5 источников подключены к единому n8n-воркфлоу. Формы на сайте срабатывают мгновенно через вебхук. Instagram DM мониторятся через Graph API. WhatsApp-сообщения захватываются через WhatsApp Business API. Телефонные звонки логируются брокерами через простую команду в Telegram-боте. Для рекомендаций — отдельная форма приёма.</p>
<p><strong>Умное назначение.</strong> Каждый лид автоматически классифицируется по: (а) типу недвижимости (квартира, дом, коммерция), (б) предпочтению района, (в) бюджету. ИИ-агент сопоставляет критерии со специализациями брокеров и текущей нагрузкой, назначая оптимального. Если основной брокер не отвечает 30 минут — лид эскалируется на запасного.</p>
<p><strong>Follow-up движок.</strong> После назначения система отправляет автоматические напоминания: 30 минут (пинг в Telegram), 2 часа (предупреждение об э��калации), 4 часа (авто-переназначение). Каждое взаимодействие логируется. Брокер может обновить статус лида прямо из Telegram — без открытия Trello или CRM вручную.</p>
<p><strong>Дашборд руководства.</strong> Каждое утро в 9:00 директор агентства получает сводку в Telegram: новые лиды за ночь, ожидающие follow-up, здоровье пайплайна по стадиям, время ответа брокеров и сделки близкие к закрытию. Еженедельные отчёты автоматически формируются в Google Sheets.</p>

<h2>Хронология внедрения</h2>
<table>
<thead><tr><th>Неделя</th><th>Фаза</th><th>Результат</th></tr></thead>
<tbody>
<tr><td>Неделя 1</td><td>Аудит и настро��ка</td><td>Картирование процессов, структура Trello-доски, n8n-воркфлоу для сайта + Instagram</td></tr>
<tr><td>Неделя 2</td><td>Интеграция</td><td>Захват WhatsApp + телефон + рекомендации, логика назначения, синхронизация Bitrix24</td></tr>
<tr><td>Неделя 3</td><td>Запуск и обучение</td><td>Онбординг брокеров, команды Telegram-бота, дашборд руководства, запуск</td></tr>
</tbody>
</table>

<h2>Результаты за 30 дней</h2>
<p>Трансформация была мгновенной. За первую неделю система захватила 12 лидов, которые были бы потеряны при старом процессе. К 30-му дню:</p>
<ul>
<li>Ноль потерянных лидов — каждая заявка из всех 5 каналов захвачена и отслежена</li>
<li>Среднее время первого ответа упало с 48-72 часов до менее 2 часов</li>
<li>Follow-up rate вырос с примерно 60% до верифицированных 100%</li>
<li>Брокеры сообщили, что тратят на 40% меньше времени на админ-работу</li>
<li>Руководство впервые видит весь пайплайн в реальном времени</li>
</ul>

<div class="blog-callout">
<strong>Ключевой инсайт:</strong> Этому агентству не нужно было больше лидов — нужно было перестать терять уже имеющиеся. ИИ-агент не заменил брокеров; он дал им суперсилы, убрав административную нагрузку, которая их похоронила.
</div>`,
    },
    {
      slug: "instagram-ai-consultant",
      label: "Интернет-магазин · 3 человека",
      title: "ИИ-консультант в Instagram: −3 ч/день рутины",
      problem: "Команда из 3 человек тратила 3+ часа в день на одни и те же вопросы в Instagram Direct: наличие товара, размеры, стоимость доставки, политика возврата. На обработку заказов, управление складом и доставку времени не оставалось. Среднее время ответа — 4–6 часов днём и ноль ответов ночью.",
      built: "Мы построили ИИ-консультанта, который живёт в Instagram DM. Он рекомендует товары на основе предпочтений клиента, отвечает на FAQ, предоставляет статус заказа и направляет сложные вопросы команде. Разные воронки общения для новых клиентов, постоянных и post-purchase поддержки.",
      metrics: [
        { value: "−3 ч", label: "Рутины в день" },
        { value: "80%", label: "Авто-обработка" },
        { value: "24/7", label: "Время ответа" },
      ],
      quote: "Instagram теперь отвечает клиентам в 3 ночи. Мы занимаемся тем, что реально двигает бизнес.",
      timeline: "2 недели от концепта до запуска ИИ-консультант��",
      tools: ["Claude API", "Instagram Graph API", "n8n", "Google Sheets"],
      results: [
        "80% обращений в DM обрабатываются без участия человека",
        "Мгновенный ответ 24/7 — включая ночь и выходные",
        "3+ часа в день высвобождено для обработки заказов и роста",
        "Удовлетворённ��сть клиентов выросла — быстрее и более единообразные ответы",
      ],
      content: `<h2>Магазин: 3 человека тонут в DM</h2>
<p>Этот интернет-магазин продаёт модные аксессуары через Instagram — основной канал продаж. С 15 000+ подписчиками и ростом к ним приходило 40-60 DM-запросов в день. Три члена команды делали всё: отвечали на DM, обр��батывали заказы, управляли складом, упаковывали и отправляли.</p>
<p>Математика была жёсткой. Каждый диалог в DM занимал в среднем 5-7 минут (несколько сообщений туда-сюда). При 50 запросах в день это 4+ часа только на переписку. И 80% этих диалогов — одни и те же вопросы, повторяющиеся бесконечно.</p>

<h2>Аудит сообщений: что реально спрашивают клиенты</h2>
<p>Мы проанализировали 500 DM-диалогов за две недели и категоризировали каждый запрос:</p>
<div class="blog-key">
<strong>Разбивка DM:</strong> Наличие/размеры — 35%. Стоимость и сроки доставки — 20%. Политика возврата/обмена — 15%. Рекомендации товаров («Что подойдёт к X?») — 10%. Статус заказа — 10%. Сложные/кастомные запросы — 10%.
</div>
<p>90% запросов можно было ответить информацией, которая уже была — каталог товаров, таблицы доставки и правила магазина. Команда по сути выполняла роль живой FAQ-страницы 3+ часа каждый день.</p>
<p>Хуже того, время ответа в рабочие часы составляло 4-6 часов (потому что команда была занята другими задачами), а ночные сообщения не получали ответа до утра. В e-commerce задержка ответа — это часто потерянная продажа.</p>

<h2>Создание ИИ-консультанта</h2>
<p>Мы спроектировали ИИ-консультанта с тремя разными воронками диалогов, каждая оптимизирована под свой тип клиента:</p>
<p><strong>Воронка 1: Новый клиент.</strong> Когда новый подписчик отправляет первый DM, ИИ приветствует, спрашивает что ищет и предоставляет персонализированные рекомендации на основе заявленных предпочтений. Может поделиться фото товаров, ценами, доступными размерами и прямыми ссылками на заказ. Если клиент заинтересован — проводит через процесс покупки.</p>
<p><strong>Воронка 2: Постоянный клиент.</strong> Распознанные клиенты (по имени пользователя Instagram через базу заказов в Google Sheets) получают другой опыт. ИИ знает историю покупок и может предложить дополняющие товары. Обрабатывает повторные заказы, обмены размеров и предложения для лояльных клиентов.</p>
<p><strong>Ворон��а 3: Post-purchase поддержка.</strong> Клиенты с активными заказами могут спросить о статусе доставки, трек-номерах, процедуре возврата и политике обмена. ИИ подтягивает данные в реальном времени из таблицы управления заказами.</p>

<h2>Техническая реализация</h2>
<p>Система работает на трёх компонентах:</p>
<ul>
<li><strong>Claude API</strong> — движок диалогового ИИ со знанием продуктов, политик магазина и бренд-войса</li>
<li><strong>n8n</strong> — оркестрирует воркфлоу: получает Instagram вебхук-события, маршрутизирует в нужную воронку, вызывает Claude API, отправляет ответы через Instagram Graph API</li>
<li><strong>Google Sheets</strong> — каталог товаров и база заказов (магазин уже использовал), ИИ получает актуальные остатки и цены</li>
</ul>
<p>Мы обучили ИИ на полном каталоге товаров (200+ позиций), политиках магазина, таблицах доставки по всем регионам и 50 примерах диалогов, показывающих идеальный тон и стиль ответа. Ключевое решение: ИИ никогда не притворяется человеком. Он представляется как ИИ-ассистент и прозрачно эскалирует на команду, когда встречает вопросы, на которые не может ответить уверенно.</p>

<h2>Протокол эскалаци��</h2>
<p>Не всё должно быть автоматизировано. Мы прописали чёткие правила эскалации:</p>
<ul>
<li>Кастомные заказы или оптовые запросы → пересылка команде с полным контекстом диалог��</li>
<li>Жалобы или негативный настрой → мгновенное уведомление команде через Telegram</li>
<li>Клиент явно просит поговорить с человеком → моментальный переход с резюме диалога</li>
<li>Уверенность ИИ ниже порога → ответ «Уточню у команды», пересылка на проверку человеку</li>
</ul>

<h2>Результаты: до и по��ле</h2>
<table>
<thead><tr><th>Метрика</th><th>До</th><th>После</th></tr></thead>
<tbody>
<tr><td>Время на DM в день</td><td>3-4 часа</td><td>30-45 мин (только сложные)</td></tr>
<tr><td>Среднее время ответа</td><td>4-6 часов</td><td>Менее 30 секунд</td></tr>
<tr><td>Ответы ночью/выходные</td><td>Нет</td><td>24/7 мгновенно</td></tr>
<tr><td>Авто-обработка запросов</td><td>0%</td><td>80%</td></tr>
<tr><td>Удовлетворённость клиентов</td><td>Средняя (медленно)</td><td>Стабильно высокая</td></tr>
</tbody>
</table>

<div class="blog-callout">
<strong>Неожиданный результат:</strong> Продажи из DM выросли на 25% в первый месяц — ��е потому что ИИ «продавал жёстче», а потому что мгновенно отвечал на каждый запрос. Клиенты, получившие ответ в 23:00, оформляли заказ в 23:00. Раньше к утру они уже уходили к конкурентам.
</div>`,
    },
  ],
  uz: [
    {
      slug: "content-production",
      label: "Bizning agentligimiz",
      title: "Kontent: 4 → 14 post/hafta + LinkedIn + SEO blog",
      problem: "Jamoa haftasiga faqat 4 ta Instagram post chiqara olardi. Na LinkedIn, na blog. Kontent o'sish uchun to'siq edi. Har bir post qo'lda tadqiqot, yozish, tahrirlash va vizual brif yaratishni talab qilardi — hammasini bir kishi bajarardi.",
      built: "Mavzu tadqiqotidan rejalashtrishgacha butun jarayonni boshqaradigan SI-kontent pipeline qurdik. Tizim brend ovozimizda qoralamalar yaratadi, dizaynerlar uchun vizual briflar tayyorlaydi va 3 kanalda rejalashtiradi: Instagram (14/hafta), LinkedIn (5/hafta) va kalit so'zlarga optimallashtirilgan SEO blog.",
      metrics: [
        { value: "3,5×", label: "Kontent hajmi" },
        { value: "3+", label: "Kanal qamrovi" },
        { value: "10 soat/hafta", label: "Tejash" },
      ],
      quote: "4 ta post bilan qiynalardik — endi 3 ta kanalni avtopilotda yuritamiz.",
      timeline: "Boshlanishdan to'liq pipeline ishga tushguncha 2 hafta",
      tools: ["Claude API", "n8n", "Google Sheets", "Telegram Bot"],
      results: [
        "Instagram 4 dan 14 post/haftaga o'sdi, sifat doimiy",
        "LinkedIn noldan boshlandi — 5 post/hafta, obunachilar bazasi o'sib bormoqda",
        "SEO blog organik trafik uchun optimallashtirilgan maqolalar bilan ishga tushdi",
        "Haftasiga 10+ soat strategiya va mijozlar ishi uchun bo'shatildi",
      ],
      content: `<h2>Boshlang'ich nuqta: bir kishi, to'rt post, nol masshtab</h2>
<p>O'z kontent jarayonimizni tahlil qilganimizda raqamlar hushyorlikka chaqirdi. Bir jamoa a'zosi hamma narsa uchun javobgar edi: mavzularni tadqiq qilish, matn yozish, vizual briflar yaratish, tahrirlash va rejalashtirish. Natija — haftasiga 4 ta Instagram post, va ular ham shoshilinch tayyorlanardi.</p>
<p>LinkedIn ishtirokimiz umuman yo'q edi. SEO blog ham yo'q. Potentsial mijozlar bizni organik qidiruv orqali topa olmasdi va biz B2B qarorlar qabul qilinadigan platformada ko'rinmas edik. Kontent nafaqat zaif nuqta edi — u bizning o'sishimizning shifti edi.</p>

<h2>Muammoni tashxislash</h2>
<p>Kontent yaratish jarayonini qadam-baqadam yozdik. Har bir Instagram post g'oyadan e'longacha taxminan 2,5 soat talab qilardi:</p>
<div class="blog-key">
<strong>Har bir post uchun:</strong> 40 daq tadqiqot → 45 daq yozish → 30 daq tahrirlash → 20 daq vizual brif �� 15 daq rejalashtirish va heshteglar
</div>
<p>Bu 4 ta post uchun haftasiga 10 soat. LinkedIn va blog qo'shish 1-2 yangi xodim yollashni talab qilardi — yoki tubdan boshqacha yondashuvni topish kerak edi.</p>

<h2>Arxitektura: SI-kontent pipeline</h2>
<p>n8n ni orkestratsiya qatlami va Claude API ni kontent dvigateli sifatida ishlatib ko'p bosqichli avtomatizatsiya pipeline loyihaladik:</p>
<p><strong>Bosqich 1 — Mavzu tadqiqoti.</strong> Har dushanba tizim sohadan trendli mavzularni tortadi, raqobatchilar kontentini tahlil qiladi va Google Sheets dagi kalit so'z strategiyamiz bilan solishtiradi. Dolzarblik va SEO potentsiali bo'yicha tartiblangan 20+ mavzu taklifi yaratadi.</p>
<p><strong>Bosqich 2 — Qoralama yaratish.</strong> Har bir tasdiqlangan mavzu uchun Claude API brend ovozimizdagi qoralama yaratadi. Promptlarni loyihalashga sezilarli vaqt sarfladik — eng yaxshi postlarimiz, brend qo'llanmalari va auditoriya personalarini yukladik. Tizim turli formatlar yaratadi: Instagram uchun karusellar, LinkedIn uchun uzun postlar va blog uchun SEO-optimallashtirilgan maqolalar.</p>
<p><strong>Bosqich 3 — Vizual briflar.</strong> Har bir post uchun pipeline avtomatik vizual brif yaratadi: rang palitrasi havolasi, matn qoplama variantlari, tartib yo'nalishi. Bu dizaynerimizning ishlash vaqtini ikki barobar qisqartirdi.</p>
<p><strong>Bosqich 4 — Ko'rib chiqish va rejalashtirish.</strong> Qoralamalar Telegram botga tasdiqlash uchun keladi. Tasdiqlash uchun bitta bosish yoki tezkor inline tahrirlash. Tasdiqlangan kontent barcha platformalarda avtomatik rejalantiriladi.</p>

<h2>Haftalik natijalar</h2>
<table>
<thead><tr><th>Hafta</th><th>Instagram</th><th>LinkedIn</th><th>Blog</th><th>Jami</th></tr></thead>
<tbody>
<tr><td>Oldin</td><td>4 post</td><td>0</td><td>0</td><td>4</td></tr>
<tr><td>1-hafta</td><td>8 post</td><td>3 post</td><td>1 maqola</td><td>12</td></tr>
<tr><td>2-hafta</td><td>12 post</td><td>5 post</td><td>2 maqola</td><td>19</td></tr>
<tr><td>3-hafta+</td><td>14 post</td><td>5 post</td><td>2 maqola</td><td>21</td></tr>
</tbody>
</table>

<div class="blog-callout">
<strong>Muhim dars:</strong> SI kontent sifati 80% prompt injiniringga va 20% model imkoniyatlariga bog'liq. Promptlarga butun n8n ishchi oqimidan ko'proq vaqt sarfladik.
</div>

<h2>Raqamlardan tashqari nima o'zgardi</h2>
<p>Miqdoriy natijalar o'zlari gapiradi: 3,5× kontent hajmi, 1 emas 3 kanal, haftasiga 10+ soat bo'shatildi. Ammo sifat o'zgarishi yanada muhimroq edi. Kontent menejerimiz «post fabrikasi»dan kontent strategga aylandi — har bir so'zni noldan yozish o'rniga ko'rib chiqadi, tasdiqlaydi va yo'naltiradi.</p>
<p>SEO blog 6 hafta ichida maqsadli kalit so'zlar bo'yicha reytingga chiqdi. LinkedIn haqiqiy lid manbaisiga aylandi — bu pipelinesiz hech qachon paydo bo'lmaydigan postlardan har hafta so'rovlar kela boshladi.</p>`,
    },
    {
      slug: "real-estate-leads",
      label: "Ko'chmas mulk agentligi · 10 broker",
      title: "Nol yo'qotilgan lid: Trello + CRM da SI-agent",
      problem: "Lidlar 5+ manbadan kelardi: sayt formalari, Instagram DM, WhatsApp, qo'ng'iroqlar va tavsiyalar. Brokerlar qayta qo'ng'iroq qilishni unutardi, yozuvlar daftarlar va chatlarda tarqalib ketgan edi. Agentlik raqobat emas, tartibsizlik tufayli bitimlarni yo'qotardi. Rahbariyatda pipeline ko'rinishi yo'q edi.",
      built: "Barcha kanallardan lidlarni Trello ga oladigan, hudud va ixtisoslik bo'yicha to'g'ri brokerga avtomatik tayinlaydigan, follow-up eslatmalar yuboradigan va hammasini CRM bilan sinxronlaydigan SI-agent joylashtirdik. Agent shuningdek rahbariyat uchun pipeline salomatligi bo'yicha kundalik xulosa yaratadi.",
      metrics: [
        { value: "0", label: "Yo'qotilgan lidlar" },
        { value: "100%", label: "Follow-up darajasi" },
        { value: "2×", label: "Javob tezligi" },
      ],
      quote: "Oldin arizalarning yarmini unutardik. Endi har bir so'rov avtomatik kuzatiladi va tayinlanadi.",
      timeline: "Auditdan to'liq joylashtirishgacha 3 hafta",
      tools: ["n8n", "Trello API", "Bitrix24", "Telegram Bot", "WhatsApp API"],
      results: [
        "Nol yo'qotilgan lid — har bir ariza avtomatik olinadi va kuzatiladi",
        "2 soat ichida 100% follow-up (avval 48-72 soat edi)",
        "Rahbariyat dashbordi real vaqtda pipeline ko'rinishi bilan",
        "Brokerlar admin ishdan bo'shatildi — ko'rsatuvlar va yopishlar uchun ko'proq vaqt",
      ],
      content: `<h2>Agentlik: 10 broker, 5 kanal, nol tizim</h2>
<p>Toshkentdagi bu ko'chmas mulk agentligi 10 faol broker va o'sib borayotgan obro'ga ega edi. Biznes yaxshi ketardi — lidlar hamma joydan kelardi: sayt formalari, Instagram DM, WhatsApp xabarlar, telefon qo'ng'iroqlar va o'tgan mijozlarning tavsiyalari. Muammo lid yaratishda emas edi. Muammo lid kelganidan keyin nima bo'lishida edi.</p>
<p>Markaziy tizim yo'q edi. Har bir brokerning o'z daftarchasi, WhatsApp chatlari va xotirasi bor edi. Sayt orqali lid kelganda kimdir uni guruhli chatga nusxalardi. Instagram DM soatlab javobsiz qolardi. Telefon lidlari yo'qoladigan stikerlarga yozilardi. Agentlik barcha lidlarning 30-40% ini shunchaki vaqtida qayta qo'ng'iroq qilmagani uchun yo'qotayotgan edi.</p>

<h2>Audit: lidlar qayerda nobud bo'lardi</h2>
<p>Dastlabki auditda bir hafta davomida har bir lid manbasini kuzatdik. Natijalar agentlikning kutganidan ham yomon edi:</p>
<div class="blog-key">
<strong>Kanallar bo'yicha lid sizishi:</strong> Sayt formalari — 15% hech qachon bog'lanilmagan. Instagram DM — 40% javob vaqti >24 soat. WhatsApp — 25% guruhli chat shovqinida yo'qolgan. Telefon — 20% follow-up yozuvsiz. Tavsiyalar — 35% noto'g'ri brokerga tayinlangan.
</div>
<p>O'rtacha birinchi javob vaqti — 48-72 soat. Ko'chmas mulkda birinchi javob bergan agent mijozni 78% hollarda oladi. Bu agentlik doimiy ravishda oxirgi bo'lib javob berardi.</p>

<h2>Yechim: SI bilan lid orkestratsiyasi</h2>
<p>n8n ni avtomatizatsiya asosi, Trello ni vizual pipeline va Bitrix24 ni CRM sifatida ishlatib markazlashtirilgan tizim qurdik:</p>
<p><strong>Lid olish qatlami.</strong> Barcha 5 manba yagona n8n ish oqimiga ulangan. Sayt formalari webhook orqali darhol ishga tushadi. Instagram DM Graph API orqali kuzatiladi. WhatsApp xabarlar WhatsApp Business API orqali olinadi. Telefon qo'ng'iroqlar brokerlar tomonidan oddiy Telegram bot buyrug'i orqali qayd etiladi. Tavsiyalar uchun alohida qabul formasi.</p>
<p><strong>Aqlli tayinlash.</strong> Har bir lid avtomatik ravishda tasniflanadi: (a) ko'chmas mulk turi (kvartira, uy, tijoriy), (b) tuman afzalligi, (v) byudjet diapazoni. SI-agent bu mezonlarni broker ixtisosliklari va joriy ish yuki bilan solishtiradi va optimal brokerni tayinlaydi. Asosiy broker 30 daqiqada javob bermasa — lid zaxiraga eskalatsiya qilinadi.</p>
<p><strong>Follow-up dvigateli.</strong> Tayinlashdan keyin tizim avtomatik eslatmalar yuboradi: 30 daqiqa (Telegram ping), 2 soat (eskalatsiya ogohlantirishi), 4 soat (avtomatik qayta tayinlash). Har bir muloqot qayd etiladi. Broker lid holatini to'g'ridan-to'g'ri Telegramdan yangilay oladi.</p>

<h2>Joriy etish jadvali</h2>
<table>
<thead><tr><th>Hafta</th><th>Bosqich</th><th>Natija</th></tr></thead>
<tbody>
<tr><td>1-hafta</td><td>Audit va sozlash</td><td>Jarayonlarni xaritalash, Trello doska tuzilishi, sayt + Instagram uchun n8n ish oqimlari</td></tr>
<tr><td>2-hafta</td><td>Integratsiya</td><td>WhatsApp + telefon + tavsiya olish, tayinlash mantig'i, Bitrix24 sinxronizatsiyasi</td></tr>
<tr><td>3-hafta</td><td>Ishga tushirish va o'qitish</td><td>Brokerlar onbordingi, Telegram bot buyruqlari, rahbariyat dashbordi, ishga tushirish</td></tr>
</tbody>
</table>

<h2>30 kundan keyingi natijalar</h2>
<ul>
<li>Nol yo'qotilgan lid — barcha 5 kanaldan har bir so'rov olingan va kuzatilgan</li>
<li>O'rtacha birinchi javob vaqti 48-72 soatdan 2 soatdan kamga tushdi</li>
<li>Follow-up darajasi taxminiy 60% dan tasdiqlangan 100% ga o'sdi</li>
<li>Brokerlar admin ishga 40% kam vaqt sarflayotganini xabar qildi</li>
<li>Rahbariyat birinchi marta butun pipelineni real vaqtda ko'ra oldi</li>
</ul>

<div class="blog-callout">
<strong>Asosiy tushuncha:</strong> Bu agentlikka ko'proq lid kerak emas edi — allaqachon mavjud bo'lganlarni yo'qotishni to'xtatish kerak edi. SI-agent brokerlarni almashtirmadi; administrativ yukni yo'q qilib ularga kuch berdi.
</div>`,
    },
    {
      slug: "instagram-ai-consultant",
      label: "Internet do'kon · 3 kishilik jamoa",
      title: "Instagram SI-maslahatchi: kuniga −3 soat rutin",
      problem: "3 kishilik jamoa kuniga 3+ soat bir xil Instagram DM savollariga javob berardi: tovar mavjudligi, o'lchamlar, yetkazib berish narxi, qaytarish siyosati. Buyurtmalarni qayta ishlash, ombor boshqarish va yetkazib berishga vaqt qolmasdi. O'rtacha javob vaqti ish vaqtida 4-6 soat va tungi vaqtda nol javob edi.",
      built: "Instagram DM da yashaydigan SI-maslahatchi qurdik. U mijoz afzalliklari asosida mahsulot tavsiya qiladi, FAQ savollariga javob beradi, buyurtma holatini taqdim etadi va murakkab masalalarni jamoaga yo'naltiradi. Yangi mijozlar, doimiy mijozlar va sotuvdan keyingi qo'llab-quvvatlash uchun turli suhbat voronkalari.",
      metrics: [
        { value: "−3 soat", label: "Kundalik rutin tejash" },
        { value: "80%", label: "Avto-javob" },
        { value: "24/7", label: "Javob vaqti" },
      ],
      quote: "Instagramimiz endi mijozlarga tunda soat 3 da javob beradi. Biz biznesni haqiqatda harakatlantiradigan narsaga e'tibor qaratamiz.",
      timeline: "Konseptdan jonli SI-maslahatchigacha 2 hafta",
      tools: ["Claude API", "Instagram Graph API", "n8n", "Google Sheets"],
      results: [
        "DM so'rovlarning 80% inson ishtirokisiz boshqariladi",
        "24/7 tezkor javob — tunlari va dam olish kunlari ham",
        "Kuniga 3+ soat buyurtmalarni qayta ishlash va o'sish uchun bo'shatildi",
        "Mijozlar mamnunligi oshdi — tezroq va bir xil javoblar",
      ],
      content: `<h2>Do'kon: 3 kishi DM da cho'kmoqda</h2>
<p>Bu internet-do'kon Instagram orqali moda aksessuarlarini sotadi — asosiy sotuv kanali. 15 000+ obunachilar va o'sish bilan ularga kuniga 40-60 DM so'rov kelardi. Uch kishi hammani bajarardi: DM javoblari, buyurtmalarni qayta ishlash, ombor boshqarish, qadoqlash va jo'natish.</p>
<p>Matematika qattiq edi. Har bir DM suhbat o'rtacha 5-7 daqiqa olardi (bir nechta xabar oldinga-orqaga). Kuniga 50 so'rovda bu faqat yozishmaga 4+ soat. Va bu suhbatlarning 80% — cheksiz takrorlanadigan bir xil savollar edi.</p>

<h2>Xabar auditi: mijozlar aslida nima so'raydi</h2>
<p>Ikki hafta davomida 500 DM suhbatini tahlil qilib har bir so'rovni turkumladik:</p>
<div class="blog-key">
<strong>DM taqsimoti:</strong> Tovar mavjudligi/o'lchamlar — 35%. Yetkazib berish narxi va muddati — 20%. Qaytarish/almashtirish siyosati — 15%. Mahsulot tavsiyalari — 10%. Buyurtma holati — 10%. Murakkab/maxsus so'rovlar — 10%.
</div>
<p>So'rovlarning 90% ga allaqachon mavjud ma'lumotlar bilan javob berish mumkin edi — mahsulot katalogi, yetkazib berish jadvallari va do'kon qoidalari. Jamoa mohiyatan har kuni 3+ soat jonli FAQ sahifa vazifasini bajarardi.</p>

<h2>SI-maslahatchi yaratish</h2>
<p>Har biri o'z mijoz turiga optimallashtirilgan uchta alohida suhbat voronkali SI-maslahatchi loyihaladik:</p>
<p><strong>Voronka 1: Yangi mijoz.</strong> Yangi obunachi birinchi DM yuborganida SI salomlashadi, nima izlayotganini so'raydi va aytilgan afzalliklar asosida shaxsiylashtirilgan mahsulot tavsiyalari beradi. Mahsulot suratlarini, narxlarini, mavjud o'lchamlarni va buyurtma uchun to'g'ridan-to'g'ri havolalarni ulasha oladi.</p>
<p><strong>Voronka 2: Doimiy mijoz.</strong> Tanilgan mijozlar (Google Sheets dagi buyurtma bazasi orqali Instagram foydalanuvchi nomi bo'yicha mos keltirilgan) boshqacha tajriba oladi. SI xarid tarixini biladi va to'ldiruvchi tovarlarni taklif qila oladi.</p>
<p><strong>Voronka 3: Sotuvdan keyingi qo'llab-quvvatlash.</strong> Faol buyurtmalari bo'lgan mijozlar yetkazib berish holati, trek raqamlari, qaytarish tartiblari haqida so'rashi mumkin. SI buyurtmalarni boshqarish jadvalidan real vaqt ma'lumotlarini tortadi.</p>

<h2>Texnik sozlash</h2>
<ul>
<li><strong>Claude API</strong> — mahsulot bilimi, do'kon siyosatlari va brend ovozi bilan suhbat SI ni quvvatlaydi</li>
<li><strong>n8n</strong> — ish oqimini orkestratsiya qiladi: Instagram webhook hodisalarini qabul qiladi, tegishli voronkaga yo'naltiradi, Claude API ni chaqiradi, Instagram Graph API orqali javoblarni yuboradi</li>
<li><strong>Google Sheets</strong> — mahsulot katalogi va buyurtma bazasi (do'kon allaqachon ishlatardi), SI yangilangan zaxira va narxlarni oladi</li>
</ul>
<p>SI ni to'liq mahsulot katalogi (200+ mahsulot), do'kon siyosatlari, barcha hududlar uchun yetkazib berish jadvallari va ideal ohang va javob uslubini ko'rsatuvchi 50 ta namuna suhbatlarda o'rgatdik. Asosiy dizayn qarori: SI hech qachon inson bo'lib ko'rinmaydi. U o'zini SI yordamchi sifatida tanishtiradi va ishonchli javob bera olmagan savollarga jamoa oldiga shaffof ravishda eskalatsiya qiladi.</p>

<h2>Natijalar: oldin va keyin</h2>
<table>
<thead><tr><th>Metrika</th><th>Oldin</th><th>Keyin</th></tr></thead>
<tbody>
<tr><td>Kundalik DM vaqti</td><td>3-4 soat</td><td>30-45 daq (faqat murakkab)</td></tr>
<tr><td>O'rtacha javob vaqti</td><td>4-6 soat</td><td>30 soniyadan kam</td></tr>
<tr><td>Tun/dam olish javoblari</td><td>Yo'q</td><td>24/7 tezkor</td></tr>
<tr><td>Avto-boshqariladigan so'rovlar</td><td>0%</td><td>80%</td></tr>
<tr><td>Mijoz mamnunligi</td><td>O'rtacha (sekin)</td><td>Barqaror yuqori</td></tr>
</tbody>
</table>

<div class="blog-callout">
<strong>Kutilmagan natija:</strong> DM dan sotuvlar birinchi oyda 25% ga oshdi — SI "qattiqroq sotgani" uchun emas, balki har bir so'rovga darhol javob bergani uchun. Kechqurun 23:00 da javob olgan mijozlar 23:00 da buyurtma berdi. Oldin ular ertalabgacha raqobatchilarga ketib bo'lardi.
</div>`,
    },
  ],
};

export function getCaseStudy(slug: string, lang: Lang): CaseStudy | undefined {
  if (lang === "ru") return ruCaseStudies.find((c) => c.slug === slug);
  return cases[lang]?.find((c) => c.slug === slug);
}

export function getAllCaseSlugs(): string[] {
  return cases.en.map((c) => c.slug);
}

export function getAllCaseStudies(lang: Lang): CaseStudy[] {
  if (lang === "ru") return ruCaseStudies;
  return cases[lang] || cases.en;
}
