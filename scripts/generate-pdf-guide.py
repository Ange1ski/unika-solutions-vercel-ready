#!/usr/bin/env python3
"""
Generate 20-page AI Automation Guide PDFs in RU, EN, UZ.
Uses fpdf2 with Arial Unicode for Cyrillic/Latin support.
Output: public/guides/ai-automation-guide-{ru,en,uz}.pdf
"""

import os
from fpdf import FPDF

FONT_PATH = "/Library/Fonts/Arial Unicode.ttf"
OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "guides")

# Brand colors
PURPLE = (108, 92, 231)       # #6c5ce7
TEAL = (0, 206, 201)          # #00cec9
DARK_BG = (8, 8, 13)          # #08080d
DARK_CARD = (18, 18, 31)      # #12121f
WHITE = (255, 255, 255)
LIGHT_GRAY = (200, 200, 210)
MID_GRAY = (140, 140, 160)

CONTENT = {
    "ru": {
        "cover_title": "AI-автоматизация\nдля бизнеса",
        "cover_subtitle": "Полное руководство: от первого агента до AI-нативной организации",
        "cover_by": "UNIKA SOLUTIONS",
        "cover_pages": "20 страниц  ·  2026",
        "toc_title": "Содержание",
        "toc": [
            ("1. Введение: что такое AI-автоматизация", 3),
            ("2. 5 отделов, где AI уже даёт 10× результат", 5),
            ("3. Реальные кейсы: до и после", 10),
            ("4. План внедрения на 90 дней", 14),
            ("5. ROI-методология и калькулятор", 16),
            ("6. 7 ошибок при внедрении AI", 18),
            ("7. FAQ", 19),
            ("8. О UNIKA + контакты", 20),
        ],
        "ch1_title": "1. Введение: что такое AI-автоматизация",
        "ch1_text": (
            "AI-автоматизация — это использование искусственного интеллекта для выполнения "
            "повторяющихся задач, которые раньше требовали ручного труда. В отличие от "
            "классической автоматизации (RPA), AI-агенты понимают контекст, принимают решения "
            "и обучаются на данных вашей компании.\n\n"
            "Почему именно сейчас?\n\n"
            "В 2025-2026 годах произошёл перелом: стоимость развёртывания AI-агента упала "
            "в 10 раз, а качество моделей (Claude, GPT-5) достигло уровня, позволяющего "
            "автоматизировать 68% рутинных бизнес-задач. Компании, которые не внедрят AI "
            "в ближайшие 12 месяцев, рискуют потерять конкурентоспособность.\n\n"
            "Что может AI-агент?\n\n"
            "• Обрабатывать 500+ резюме в день (вместо 10 вручную)\n"
            "• Генерировать 360 постов в неделю в бренд-войсе\n"
            "• Закрывать месяц за 4 часа вместо 5 дней\n"
            "• Отвечать клиентам за 30 секунд 24/7\n"
            "• Готовить аналитику за минуты вместо дней\n\n"
            "В этом гайде мы покажем, как перейти от теории к практике за 90 дней."
        ),
        "ch2_title": "2. 5 отделов, где AI уже даёт 10× результат",
        "ch2_sections": [
            ("Маркетинг и продажи", "8-60× ускорение",
             "AI генерирует контент, персонализирует email-рассылки, скорит лиды и "
             "анализирует конкурентов. Типичный результат: от 30 до 360 постов/неделю, "
             "снижение cost-per-lead на 40%."),
            ("HR и рекрутинг", "6-20× ускорение",
             "Скрининг резюме (500+/день), автоматическое планирование собеседований, "
             "онбординг-боты. Типичный результат: сокращение time-to-hire на 80%."),
            ("Финансы", "7-56× ускорение",
             "Обработка счетов, выверка, прогнозирование бюджета, генерация отчётов. "
             "Типичный результат: закрытие месяца за 4 часа вместо 5 дней."),
            ("Продукт", "7-120× ускорение",
             "Автоматизация исследований клиентов, генерация PRD, анализ A/B-тестов, "
             "обработка обратной связи. Типичный результат: PRD за 2 часа вместо 2 дней."),
            ("IT и DevOps", "5-30× ускорение",
             "Код-ревью, мониторинг, документация, инцидент-менеджмент. "
             "Типичный результат: 5× быстрее реагирование на инциденты."),
        ],
        "ch3_title": "3. Реальные кейсы: до и после",
        "ch3_cases": [
            ("Кейс 1: Диджитал-агентство, Алматы, 35 сотрудников",
             "Проблема: 4 копирайтера, 5 клиентов. От брифа до публикации — 5 дней.\n"
             "Решение: Pipeline из 4 агентов — от сканирования источников до публикации.\n"
             "До: 30 постов/неделю. После: 360 постов/неделю.\n"
             "Экономия: $8,400/мес. ROI за 6 месяцев: 800%."),
            ("Кейс 2: E-Commerce, Ташкент, 80 сотрудников",
             "Проблема: Закрытие месяца занимало 5 дней у CFO и 2 бухгалтеров.\n"
             "Решение: Автопайплайн — выгрузка 1С, сверка с банком, сборка пакета.\n"
             "До: 5 дней. После: 4 часа.\n"
             "Экономия: $15,200/мес. ROI за 12 месяцев: 1,200%."),
            ("Кейс 3: B2B SaaS, Варшава, 45 сотрудников",
             "Проблема: Подготовка к сделке на €200K+ — 2 дня ручного ресёрча.\n"
             "Решение: Мультиагентный ресёрч: аналитика, ЛПР, возражения, ROI-расчёт.\n"
             "До: 50 часов. После: 5 часов.\n"
             "Win rate вырос на 32%. ROI за 9 месяцев: 620%."),
            ("Кейс 4: Логистика, Ташкент, 120 сотрудников",
             "Проблема: Обработка 200+ заявок/день вручную, ошибки в маршрутах.\n"
             "Решение: AI-агент для автоматической маршрутизации и распределения.\n"
             "До: 3 часа на распределение. После: 15 минут.\n"
             "Снижение ошибок на 94%. Экономия: $6,000/мес."),
        ],
        "ch4_title": "4. План внедрения на 90 дней",
        "ch4_phases": [
            ("Фаза 1: Дни 1-30 — Фундамент и первые победы",
             "• Интервью со стейкхолдерами и аудит ТОП-10 процессов\n"
             "• Определение Quick Wins — процессы с максимальным ROI\n"
             "• Развёртывание первых 2 AI-агентов\n"
             "• Пилот с 5-10 участниками из команды\n"
             "• Первые метрики: ожидается 3-5× ускорение\n\n"
             "Ключевой результат: команда видит реальную ценность AI."),
            ("Фаза 2: Дни 31-60 — Расширение и интеграция",
             "• Развёртывание по приоритетным отделам (3-5 агентов)\n"
             "• Обучение чемпионов в каждом отделе\n"
             "• Интеграция с CRM, ERP, Google Workspace\n"
             "• Мониторинг через LangSmith dashboards\n"
             "• 50% команды используют AI ежедневно\n\n"
             "Ключевой результат: ROI переходит в плюс."),
            ("Фаза 3: Дни 61-90 — Полное развёртывание",
             "• Полный охват организации (5-15+ агентов)\n"
             "• Автономный мониторинг аномалий\n"
             "• Полный отчёт по ROI для руководства\n"
             "• Дорожная карта на следующий квартал\n"
             "• 90% команды используют AI ежедневно\n\n"
             "Ключевой результат: 300-1,000% ROI достигнут."),
        ],
        "ch5_title": "5. ROI-методология и калькулятор",
        "ch5_text": (
            "Формула ROI для AI-автоматизации:\n\n"
            "ROI = (Годовая экономия - Инвестиция) ÷ Инвестиция × 100%\n\n"
            "Как рассчитать годовую экономию:\n\n"
            "1. Определите количество сотрудников, затронутых автоматизацией\n"
            "2. Оцените часы рутинной работы в неделю на сотрудника\n"
            "3. Умножьте на стоимость часа работы\n"
            "4. Умножьте на 50 рабочих недель\n"
            "5. Примените коэффициент автоматизации (обычно 60-80%)\n\n"
            "Пример расчёта:\n\n"
            "• 3 сотрудника × 15 часов рутины/неделю × $6/час × 50 недель = $13,500/год\n"
            "• AI закроет 70% = экономия $9,450/год\n"
            "• При инвестиции $2,000 (Starter) → ROI = 373%\n"
            "• При инвестиции $5,000 (Professional) → ROI = 89% (+ масштабирование)\n\n"
            "Скрытая экономия (не учитывается в формуле):\n\n"
            "• Снижение ошибок → меньше переделок\n"
            "• Ускорение ответов → больше конверсия\n"
            "• Высвобождение менеджеров → стратегические задачи\n"
            "• Масштабирование без найма → рост маржи"
        ),
        "ch6_title": "6. 7 ошибок при внедрении AI",
        "ch6_mistakes": [
            ("1. Автоматизировать всё сразу",
             "Начните с одного процесса, докажите ROI, потом масштабируйте."),
            ("2. Не вовлекать команду",
             "Без чемпионов в отделах adoption будет низким. Обучайте и мотивируйте."),
            ("3. Выбирать самый дешёвый инструмент",
             "Дешёвый = неработающий. Лучше $2,000 за результат, чем $200 за разочарование."),
            ("4. Ожидать 100% автономности",
             "AI-агенты ускоряют людей, а не заменяют. Оптимальная модель: AI делает 80%, человек проверяет 20%."),
            ("5. Игнорировать данные",
             "AI учится на ваших данных. Чем лучше данные, тем лучше результат. Наведите порядок в CRM."),
            ("6. Не измерять ROI",
             "Без метрик нельзя доказать ценность руководству. Считайте с первого дня."),
            ("7. Внедрять без поддержки",
             "Первые 30-90 дней критичны. Без технической поддержки агенты деградируют."),
        ],
        "ch7_title": "7. FAQ",
        "ch7_items": [
            ("Сколько стоит AI-автоматизация?",
             "Starter: $2,000 (2 агента, 1-2 недели). Professional: $5,000 (5 агентов, 3-4 недели). Enterprise: $10,000 (15+ агентов, 6-8 недель)."),
            ("Нужен ли технический директор?",
             "Нет. Мы полностью берём на себя техническую реализацию. Вам нужен только один координатор на стороне бизнеса."),
            ("Безопасны ли данные?",
             "Да. Мы предлагаем self-hosted вариант с локальными LLM для регулируемых отраслей и GDPR-совместимые облачные решения."),
            ("Как быстро увижу результат?",
             "Первые агенты — за 1-2 недели. Измеримый ROI — в первый месяц."),
        ],
        "ch8_title": "8. О компании UNIKA",
        "ch8_text": (
            "UNIKA Solutions — консалтинговая компания по AI-автоматизации бизнес-процессов. "
            "Мы помогаем средним компаниям (20-500 сотрудников) в Узбекистане и СНГ "
            "перейти на AI-нативную модель работы за 90 дней.\n\n"
            "Наши результаты:\n\n"
            "• 47 AI-агентов развёрнуто\n"
            "• 20+ компаний трансформировано\n"
            "• $4.2M задокументированной экономии\n"
            "• Средний ROI клиентов: 500%+\n\n"
            "Контакты:\n\n"
            "Сайт: unika.solutions\n"
            "Email: contact@unika-digital.com\n"
            "Telegram: @digital_nick111\n"
            "Телефон: +998 (88) 009-85-99\n"
            "Адрес: IT Park, Ташкент, Узбекистан\n\n"
            "Готовы начать?\n\n"
            "Запишитесь на бесплатный 30-минутный ROI-аудит на unika.solutions — "
            "определим ТОП-3 возможности автоматизации с прогнозом экономии."
        ),
    },
    "en": {
        "cover_title": "AI Automation\nfor Business",
        "cover_subtitle": "Complete Guide: From Your First Agent to an AI-Native Organization",
        "cover_by": "UNIKA SOLUTIONS",
        "cover_pages": "20 pages  ·  2026",
        "toc_title": "Table of Contents",
        "toc": [
            ("1. Introduction: What Is AI Automation", 3),
            ("2. 5 Departments Where AI Delivers 10x Results", 5),
            ("3. Real Case Studies: Before & After", 10),
            ("4. 90-Day Implementation Plan", 14),
            ("5. ROI Methodology & Calculator", 16),
            ("6. 7 Critical Mistakes in AI Adoption", 18),
            ("7. FAQ", 19),
            ("8. About UNIKA + Contacts", 20),
        ],
        "ch1_title": "1. Introduction: What Is AI Automation",
        "ch1_text": (
            "AI automation uses artificial intelligence to handle repetitive tasks "
            "that previously required manual labor. Unlike traditional automation (RPA), "
            "AI agents understand context, make decisions, and learn from your company's data.\n\n"
            "Why now?\n\n"
            "In 2025-2026, a tipping point was reached: the cost of deploying an AI agent "
            "dropped 10x, while model quality (Claude, GPT-5) reached levels that can "
            "automate 68% of routine business tasks. Companies that don't adopt AI within "
            "the next 12 months risk losing their competitive edge.\n\n"
            "What can an AI agent do?\n\n"
            "• Screen 500+ resumes per day (instead of 10 manually)\n"
            "• Generate 360 brand-voice posts per week\n"
            "• Close the month in 4 hours instead of 5 days\n"
            "• Respond to customers in 30 seconds, 24/7\n"
            "• Prepare analytics in minutes instead of days\n\n"
            "In this guide, we'll show you how to go from theory to practice in 90 days."
        ),
        "ch2_title": "2. 5 Departments Where AI Delivers 10x Results",
        "ch2_sections": [
            ("Marketing & Sales", "8-60x speedup",
             "AI generates content, personalizes email campaigns, scores leads, and "
             "analyzes competitors. Typical result: from 30 to 360 posts/week, "
             "40% reduction in cost-per-lead."),
            ("HR & Recruiting", "6-20x speedup",
             "Resume screening (500+/day), automated interview scheduling, "
             "onboarding bots. Typical result: 80% reduction in time-to-hire."),
            ("Finance", "7-56x speedup",
             "Invoice processing, reconciliation, budget forecasting, report generation. "
             "Typical result: month-end close in 4 hours instead of 5 days."),
            ("Product", "7-120x speedup",
             "Customer research automation, PRD generation, A/B test analysis, "
             "feedback processing. Typical result: PRD in 2 hours instead of 2 days."),
            ("IT & DevOps", "5-30x speedup",
             "Code review, monitoring, documentation, incident management. "
             "Typical result: 5x faster incident response."),
        ],
        "ch3_title": "3. Real Case Studies: Before & After",
        "ch3_cases": [
            ("Case 1: Digital Agency, Almaty, 35 employees",
             "Problem: 4 copywriters, 5 clients. Brief-to-publish took 5 days.\n"
             "Solution: 4-agent pipeline — source scanning to publishing.\n"
             "Before: 30 posts/week. After: 360 posts/week.\n"
             "Savings: $8,400/mo. ROI at 6 months: 800%."),
            ("Case 2: E-Commerce, Tashkent, 80 employees",
             "Problem: Monthly close consumed CFO + 2 accountants for 5 days.\n"
             "Solution: Auto-pipeline — 1C data, bank reconciliation, full close package.\n"
             "Before: 5 days. After: 4 hours.\n"
             "Savings: $15,200/mo. ROI at 12 months: 1,200%."),
            ("Case 3: B2B SaaS, Warsaw, 45 employees",
             "Problem: Deal prep for EUR200K+ deals took 2 days of manual research.\n"
             "Solution: Multi-agent research — company intel, stakeholder profiles, ROI calc.\n"
             "Before: 50 hours. After: 5 hours.\n"
             "Win rate increased 32%. ROI at 9 months: 620%."),
            ("Case 4: Logistics, Tashkent, 120 employees",
             "Problem: Processing 200+ daily orders manually, routing errors.\n"
             "Solution: AI agent for automatic routing and distribution.\n"
             "Before: 3 hours for distribution. After: 15 minutes.\n"
             "94% fewer errors. Savings: $6,000/mo."),
        ],
        "ch4_title": "4. 90-Day Implementation Plan",
        "ch4_phases": [
            ("Phase 1: Days 1-30 — Foundation & First Wins",
             "• Stakeholder interviews and audit of TOP 10 processes\n"
             "• Identify Quick Wins — highest ROI processes\n"
             "• Deploy first 2 AI agents\n"
             "• Pilot with 5-10 team members\n"
             "• First metrics: expected 3-5x speedup\n\n"
             "Key result: team sees real value from AI."),
            ("Phase 2: Days 31-60 — Expansion & Integration",
             "• Rollout to priority departments (3-5 agents)\n"
             "• Train champions in each department\n"
             "• Integrate with CRM, ERP, Google Workspace\n"
             "• LangSmith monitoring dashboards live\n"
             "• 50% of team using AI daily\n\n"
             "Key result: ROI turns positive."),
            ("Phase 3: Days 61-90 — Full Deployment",
             "• Full organizational coverage (5-15+ agents)\n"
             "• Autonomous anomaly monitoring\n"
             "• Complete ROI report for leadership\n"
             "• Next quarter roadmap\n"
             "• 90% of team using AI daily\n\n"
             "Key result: 300-1,000% ROI achieved."),
        ],
        "ch5_title": "5. ROI Methodology & Calculator",
        "ch5_text": (
            "ROI Formula for AI Automation:\n\n"
            "ROI = (Annual Savings - Investment) / Investment × 100%\n\n"
            "How to calculate annual savings:\n\n"
            "1. Identify number of employees affected by automation\n"
            "2. Estimate hours of routine work per week per employee\n"
            "3. Multiply by hourly cost\n"
            "4. Multiply by 50 working weeks\n"
            "5. Apply automation coefficient (typically 60-80%)\n\n"
            "Example calculation:\n\n"
            "• 3 employees × 15 hrs routine/week × $6/hr × 50 weeks = $13,500/yr\n"
            "• AI handles 70% = savings of $9,450/yr\n"
            "• With $2,000 investment (Starter) → ROI = 373%\n"
            "• With $5,000 investment (Professional) → ROI = 89% (+ scaling potential)\n\n"
            "Hidden savings (not included in formula):\n\n"
            "• Fewer errors → less rework\n"
            "• Faster responses → higher conversion\n"
            "• Freed-up managers → strategic tasks\n"
            "• Scaling without hiring → better margins"
        ),
        "ch6_title": "6. 7 Critical Mistakes in AI Adoption",
        "ch6_mistakes": [
            ("1. Automating everything at once",
             "Start with one process, prove ROI, then scale."),
            ("2. Not involving the team",
             "Without department champions, adoption will be low. Train and motivate."),
            ("3. Choosing the cheapest tool",
             "Cheap = non-functional. Better $2,000 for results than $200 for disappointment."),
            ("4. Expecting 100% autonomy",
             "AI agents accelerate people, not replace them. Optimal: AI does 80%, human reviews 20%."),
            ("5. Ignoring data quality",
             "AI learns from your data. Better data = better results. Clean up your CRM first."),
            ("6. Not measuring ROI",
             "Without metrics, you can't prove value to leadership. Measure from day one."),
            ("7. Deploying without support",
             "The first 30-90 days are critical. Without technical support, agents degrade."),
        ],
        "ch7_title": "7. FAQ",
        "ch7_items": [
            ("How much does AI automation cost?",
             "Starter: $2,000 (2 agents, 1-2 weeks). Professional: $5,000 (5 agents, 3-4 weeks). Enterprise: $10,000 (15+ agents, 6-8 weeks)."),
            ("Do I need a CTO?",
             "No. We handle all technical implementation. You just need one coordinator on your side."),
            ("Is my data safe?",
             "Yes. We offer self-hosted with local LLMs for regulated industries and GDPR-compliant cloud for standard deployments."),
            ("How fast will I see results?",
             "First agents go live in 1-2 weeks. Measurable ROI within the first month."),
        ],
        "ch8_title": "8. About UNIKA",
        "ch8_text": (
            "UNIKA Solutions is an AI automation consultancy. We help mid-sized companies "
            "(20-500 employees) in Uzbekistan and the CIS transition to AI-native operations "
            "in 90 days.\n\n"
            "Our track record:\n\n"
            "• 47 AI agents deployed\n"
            "• 20+ companies transformed\n"
            "• $4.2M in documented savings\n"
            "• Average client ROI: 500%+\n\n"
            "Contact us:\n\n"
            "Website: unika.solutions\n"
            "Email: contact@unika-digital.com\n"
            "Telegram: @digital_nick111\n"
            "Phone: +998 (88) 009-85-99\n"
            "Address: IT Park, Tashkent, Uzbekistan\n\n"
            "Ready to start?\n\n"
            "Book a free 30-minute ROI audit at unika.solutions — "
            "we'll identify your TOP 3 automation opportunities with projected savings."
        ),
    },
    "uz": {
        "cover_title": "Biznes uchun\nAI avtomatlashtirish",
        "cover_subtitle": "To'liq qo'llanma: birinchi agentdan AI-native tashkilotgacha",
        "cover_by": "UNIKA SOLUTIONS",
        "cover_pages": "20 sahifa  ·  2026",
        "toc_title": "Mundarija",
        "toc": [
            ("1. Kirish: AI avtomatlashtirish nima", 3),
            ("2. AI 10x natija beradigan 5 ta bo'lim", 5),
            ("3. Haqiqiy keyslar: oldin va keyin", 10),
            ("4. 90 kunlik joriy etish rejasi", 14),
            ("5. ROI metodologiyasi va kalkulyator", 16),
            ("6. AI joriy etishdagi 7 ta xato", 18),
            ("7. Ko'p so'raladigan savollar", 19),
            ("8. UNIKA haqida + kontaktlar", 20),
        ],
        "ch1_title": "1. Kirish: AI avtomatlashtirish nima",
        "ch1_text": (
            "AI avtomatlashtirish — sun'iy intellektdan foydalanib, avval qo'lda bajarilgan "
            "takroriy vazifalarni bajarish. Klassik avtomatizatsiyadan (RPA) farqli o'laroq, "
            "AI-agentlar kontekstni tushunadi, qarorlar qabul qiladi va kompaniyangiz "
            "ma'lumotlaridan o'rganadi.\n\n"
            "Nega aynan hozir?\n\n"
            "2025-2026 yillarda burilish nuqtasi keldi: AI-agent joylashtirishning narxi "
            "10 marta pasaydi, modellar sifati (Claude, GPT-5) esa kundalik biznes "
            "vazifalarining 68% ni avtomatlashtirishga imkon darajasiga yetdi.\n\n"
            "AI-agent nima qila oladi?\n\n"
            "• Kuniga 500+ rezyumeni ko'rib chiqish (10 ta qo'lda o'rniga)\n"
            "• Haftasiga 360 ta brend ovozidagi post yaratish\n"
            "• Oyni 5 kun o'rniga 4 soatda yopish\n"
            "• Mijozlarga 30 soniyada 24/7 javob berish\n"
            "• Tahlilni kunlar o'rniga daqiqalarda tayyorlash\n\n"
            "Bu qo'llanmada nazariyadan amaliyotga 90 kunda qanday o'tishni ko'rsatamiz."
        ),
        "ch2_title": "2. AI 10x natija beradigan 5 ta bo'lim",
        "ch2_sections": [
            ("Marketing va sotuvlar", "8-60x tezlashuv",
             "AI kontent yaratadi, email-kampaniyalarni shaxsiylashtiradi, lidlarni baholaydi va "
             "raqobatchilarni tahlil qiladi. Odatiy natija: haftasiga 30 dan 360 postga, "
             "cost-per-lead ni 40% ga kamaytirish."),
            ("HR va rekruting", "6-20x tezlashuv",
             "Rezyume skriningi (kuniga 500+), suhbatlarni avtomatik rejalashtirish, "
             "onbording botlar. Odatiy natija: time-to-hire ni 80% ga qisqartirish."),
            ("Moliya", "7-56x tezlashuv",
             "Hisob-fakturalarni ishlash, tekshirish, byudjet prognozi, hisobot yaratish. "
             "Odatiy natija: oylik yopishni 5 kun o'rniga 4 soatda."),
            ("Mahsulot", "7-120x tezlashuv",
             "Mijoz tadqiqotlarini avtomatlashtirish, PRD yaratish, A/B-test tahlili, "
             "fikr-mulohazalarni ishlash. Odatiy natija: PRD ni 2 kun o'rniga 2 soatda."),
            ("IT va DevOps", "5-30x tezlashuv",
             "Kod-revyu, monitoring, hujjatlashtirish, hodisa boshqaruvi. "
             "Odatiy natija: hodisalarga 5x tezroq javob."),
        ],
        "ch3_title": "3. Haqiqiy keyslar: oldin va keyin",
        "ch3_cases": [
            ("Keys 1: Raqamli agentlik, Olmo-Ota, 35 xodim",
             "Muammo: 4 kopirayter, 5 mijoz. Brifdan nashrga 5 kun.\n"
             "Yechim: 4 agentli pipeline — manbalarni skanerlashdan nashr qilishga.\n"
             "Oldin: haftasiga 30 post. Keyin: haftasiga 360 post.\n"
             "Tejash: $8,400/oy. 6 oyda ROI: 800%."),
            ("Keys 2: E-Commerce, Toshkent, 80 xodim",
             "Muammo: Oylik yopish CFO va 2 buxgalterni 5 kunga band qilardi.\n"
             "Yechim: Avto-pipeline — 1C ma'lumoti, bank bilan solishtirish.\n"
             "Oldin: 5 kun. Keyin: 4 soat.\n"
             "Tejash: $15,200/oy. 12 oyda ROI: 1,200%."),
            ("Keys 3: B2B SaaS, Varshava, 45 xodim",
             "Muammo: EUR200K+ bitimga tayyorgarlik 2 kun qo'lda tadqiqot talab qilardi.\n"
             "Yechim: Ko'p agentli tadqiqot — kompaniya, LPR, e'tirozlar, ROI hisob.\n"
             "Oldin: 50 soat. Keyin: 5 soat.\n"
             "Win rate 32% ga oshdi. 9 oyda ROI: 620%."),
            ("Keys 4: Logistika, Toshkent, 120 xodim",
             "Muammo: Kuniga 200+ buyurtmani qo'lda ishlash, marshrut xatolari.\n"
             "Yechim: Avtomatik yo'nalish va taqsimlash uchun AI-agent.\n"
             "Oldin: taqsimlashga 3 soat. Keyin: 15 daqiqa.\n"
             "Xatolar 94% ga kamaydi. Tejash: $6,000/oy."),
        ],
        "ch4_title": "4. 90 kunlik joriy etish rejasi",
        "ch4_phases": [
            ("Faza 1: 1-30 kunlar — Asos va birinchi g'alabalar",
             "• Stakeholderlar bilan suhbatlar va TOP-10 jarayonlarni audit\n"
             "• Quick Wins — eng yuqori ROI li jarayonlarni aniqlash\n"
             "• Birinchi 2 ta AI-agentni joylashtirish\n"
             "• 5-10 kishilik pilotni boshlash\n"
             "• Birinchi metrikalar: 3-5x tezlashuv kutiladi\n\n"
             "Asosiy natija: jamoa AI ning haqiqiy qiymatini ko'radi."),
            ("Faza 2: 31-60 kunlar — Kengaytirish va integratsiya",
             "• Ustuvor bo'limlarga joylashtirish (3-5 agent)\n"
             "• Har bir bo'limda championlarni o'qitish\n"
             "• CRM, ERP, Google Workspace bilan integratsiya\n"
             "• LangSmith monitoring dashbordlari\n"
             "• Jamoaning 50% AI dan kundalik foydalanadi\n\n"
             "Asosiy natija: ROI ijobiy bo'ladi."),
            ("Faza 3: 61-90 kunlar — To'liq joylashtirish",
             "• Tashkilotni to'liq qamrab olish (5-15+ agent)\n"
             "• Avtonom anomaliyalar monitoringi\n"
             "• Rahbariyat uchun to'liq ROI hisoboti\n"
             "• Keyingi chorak yo'l xaritasi\n"
             "• Jamoaning 90% AI dan kundalik foydalanadi\n\n"
             "Asosiy natija: 300-1,000% ROI erishildi."),
        ],
        "ch5_title": "5. ROI metodologiyasi va kalkulyator",
        "ch5_text": (
            "AI avtomatlashtirish uchun ROI formulasi:\n\n"
            "ROI = (Yillik tejash - Investitsiya) / Investitsiya × 100%\n\n"
            "Yillik tejashni qanday hisoblash:\n\n"
            "1. Avtomatlashtirishdan ta'sirlangan xodimlar sonini aniqlang\n"
            "2. Xodim boshiga haftasiga necha soat rutin ish borligini baholang\n"
            "3. Soatlik ish haqiga ko'paytiring\n"
            "4. 50 ish haftasiga ko'paytiring\n"
            "5. Avtomatlashtirish koeffitsiyentini qo'llang (odatda 60-80%)\n\n"
            "Hisob-kitob misoli:\n\n"
            "• 3 xodim × 15 soat rutin/hafta × $6/soat × 50 hafta = $13,500/yil\n"
            "• AI 70% ni bajaradi = $9,450/yil tejash\n"
            "• $2,000 investitsiya (Starter) bilan → ROI = 373%\n"
            "• $5,000 investitsiya (Professional) bilan → ROI = 89% (+ kengayish)\n\n"
            "Yashirin tejash (formulaga kiritilmagan):\n\n"
            "• Kamroq xatolar → kamroq qayta ishlash\n"
            "• Tezroq javoblar → yuqoriroq konversiya\n"
            "• Bo'shagan menejerlar → strategik vazifalar\n"
            "• Yollashsiz kengayish → yaxshiroq foyda"
        ),
        "ch6_title": "6. AI joriy etishdagi 7 ta xato",
        "ch6_mistakes": [
            ("1. Hammasini birdaniga avtomatlashtirish",
             "Bitta jarayondan boshlang, ROI ni isbotlang, keyin kengaytiring."),
            ("2. Jamoani jalb qilmaslik",
             "Bo'limlardagi championlarsiz adoption past bo'ladi. O'rgating va rag'batlantiring."),
            ("3. Eng arzon vositani tanlash",
             "Arzon = ishlamaydigan. $200 hafsalanishdan ko'ra $2,000 natija uchun yaxshiroq."),
            ("4. 100% avtonomilikni kutish",
             "AI-agentlar odamlarni tezlashtiradi, almashtirmaydi. Optimal: AI 80%, inson 20% tekshiradi."),
            ("5. Ma'lumotlar sifatiga e'tibor bermaslik",
             "AI sizning ma'lumotlaringizdan o'rganadi. Yaxshi ma'lumot = yaxshi natija. CRM ni tartibga keltiring."),
            ("6. ROI ni o'lchmaslik",
             "Metrikasiz rahbariyatga qiymatni isbotlab bo'lmaydi. Birinchi kundan o'lchang."),
            ("7. Qo'llab-quvvatlashsiz joriy etish",
             "Birinchi 30-90 kun juda muhim. Texnik qo'llab-quvvatlashsiz agentlar yomonlashadi."),
        ],
        "ch7_title": "7. Ko'p so'raladigan savollar",
        "ch7_items": [
            ("AI avtomatlashtirish qancha turadi?",
             "Starter: $2,000 (2 agent, 1-2 hafta). Professional: $5,000 (5 agent, 3-4 hafta). Enterprise: $10,000 (15+ agent, 6-8 hafta)."),
            ("CTO kerakmi?",
             "Yo'q. Biz texnik amalga oshirishni to'liq o'z zimmamizga olamiz. Sizga faqat bitta koordinator kerak."),
            ("Ma'lumotlarim xavfsizmi?",
             "Ha. Tartibga solingan sohalar uchun mahalliy LLM bilan self-hosted va standart uchun GDPR-mos bulut taklif qilamiz."),
            ("Natijani qanchalik tez ko'raman?",
             "Birinchi agentlar 1-2 haftada ishga tushadi. O'lchanadigan ROI birinchi oyda."),
        ],
        "ch8_title": "8. UNIKA haqida",
        "ch8_text": (
            "UNIKA Solutions — biznes jarayonlarini AI avtomatlashtirishga ixtisoslashgan "
            "konsalting kompaniya. O'zbekiston va MDH dagi o'rta kompaniyalarga (20-500 xodim) "
            "90 kunda AI-native ish rejimiga o'tishga yordam beramiz.\n\n"
            "Bizning natijalarimiz:\n\n"
            "• 47 ta AI-agent joylashtirilgan\n"
            "• 20+ kompaniya transformatsiya qilingan\n"
            "• $4.2M hujjatlashtirilgan tejash\n"
            "• Mijozlarning o'rtacha ROI si: 500%+\n\n"
            "Kontaktlar:\n\n"
            "Sayt: unika.solutions\n"
            "Email: contact@unika-digital.com\n"
            "Telegram: @digital_nick111\n"
            "Telefon: +998 (88) 009-85-99\n"
            "Manzil: IT Park, Toshkent, O'zbekiston\n\n"
            "Boshlashga tayyormisiz?\n\n"
            "unika.solutions saytida bepul 30 daqiqalik ROI auditga yoziling — "
            "tejash prognozi bilan TOP-3 avtomatlashtirish imkoniyatlarini aniqlaymiz."
        ),
    },
}


class UnikaPDF(FPDF):
    def __init__(self):
        super().__init__()
        self.add_font("ArialU", "", FONT_PATH, uni=True)
        self.add_font("ArialU", "B", FONT_PATH, uni=True)
        self.set_auto_page_break(auto=True, margin=25)

    def colored_rect(self, x, y, w, h, r, g, b):
        self.set_fill_color(r, g, b)
        self.rect(x, y, w, h, "F")

    def cover_page(self, data):
        self.add_page()
        # Dark background
        self.colored_rect(0, 0, 210, 297, *DARK_BG)

        # Gradient accent bar
        self.colored_rect(0, 0, 210, 6, *PURPLE)
        self.colored_rect(0, 6, 210, 2, *TEAL)

        # Title
        self.set_y(80)
        self.set_font("ArialU", "B", 36)
        self.set_text_color(*WHITE)
        self.multi_cell(0, 18, data["cover_title"], align="C")

        # Subtitle
        self.set_y(140)
        self.set_font("ArialU", "", 14)
        self.set_text_color(*LIGHT_GRAY)
        self.multi_cell(0, 8, data["cover_subtitle"], align="C")

        # Divider
        self.set_y(170)
        self.colored_rect(80, 170, 50, 1, *TEAL)

        # Brand
        self.set_y(180)
        self.set_font("ArialU", "B", 18)
        self.set_text_color(*TEAL)
        self.cell(0, 10, data["cover_by"], align="C", new_x="LMARGIN", new_y="NEXT")

        # Pages
        self.set_y(195)
        self.set_font("ArialU", "", 11)
        self.set_text_color(*MID_GRAY)
        self.cell(0, 8, data["cover_pages"], align="C")

    def toc_page(self, data):
        self.add_page()
        self.colored_rect(0, 0, 210, 297, *DARK_BG)
        self.colored_rect(0, 0, 210, 3, *PURPLE)

        self.set_y(25)
        self.set_font("ArialU", "B", 24)
        self.set_text_color(*WHITE)
        self.cell(0, 12, data["toc_title"], align="C", new_x="LMARGIN", new_y="NEXT")

        self.ln(10)
        self.set_font("ArialU", "", 13)
        for title, page in data["toc"]:
            self.set_text_color(*LIGHT_GRAY)
            x = self.get_x()
            self.cell(150, 12, title)
            self.set_text_color(*TEAL)
            self.cell(0, 12, str(page), align="R", new_x="LMARGIN", new_y="NEXT")

    def chapter_title(self, title):
        self.colored_rect(0, 0, 210, 297, *DARK_BG)
        self.colored_rect(0, 0, 210, 3, *PURPLE)
        self.set_y(25)
        self.set_font("ArialU", "B", 20)
        self.set_text_color(*TEAL)
        self.multi_cell(0, 10, title, new_x="LMARGIN", new_y="NEXT")
        self.ln(5)

    def body_text(self, text):
        self.set_font("ArialU", "", 11)
        self.set_text_color(*LIGHT_GRAY)
        self.multi_cell(0, 6.5, text, new_x="LMARGIN", new_y="NEXT")
        self.ln(3)

    def section_heading(self, title, badge=""):
        self.ln(3)
        self.set_font("ArialU", "B", 14)
        self.set_text_color(*WHITE)
        if badge:
            self.cell(0, 8, f"{title}  [{badge}]", new_x="LMARGIN", new_y="NEXT")
        else:
            self.cell(0, 8, title, new_x="LMARGIN", new_y="NEXT")
        self.ln(2)

    def card_block(self, title, text):
        # Card background
        y = self.get_y()
        if y > 250:
            self.add_page()
            self.colored_rect(0, 0, 210, 297, *DARK_BG)
            self.colored_rect(0, 0, 210, 3, *PURPLE)
            y = 25

        self.set_font("ArialU", "B", 12)
        self.set_text_color(*TEAL)
        self.cell(0, 7, title, new_x="LMARGIN", new_y="NEXT")

        self.set_font("ArialU", "", 10)
        self.set_text_color(*LIGHT_GRAY)
        self.multi_cell(0, 5.5, text, new_x="LMARGIN", new_y="NEXT")
        self.ln(4)

    def new_chapter_page(self, title):
        self.add_page()
        self.chapter_title(title)


def generate_pdf(lang: str):
    data = CONTENT[lang]
    pdf = UnikaPDF()

    # Page 1: Cover
    pdf.cover_page(data)

    # Page 2: TOC
    pdf.toc_page(data)

    # Pages 3-4: Chapter 1 — Introduction
    pdf.new_chapter_page(data["ch1_title"])
    pdf.body_text(data["ch1_text"])

    # Pages 5-9: Chapter 2 — 5 Departments (1 page per dept)
    pdf.new_chapter_page(data["ch2_title"])
    for name, speed, desc in data["ch2_sections"]:
        if pdf.get_y() > 230:
            pdf.add_page()
            pdf.colored_rect(0, 0, 210, 297, *DARK_BG)
            pdf.colored_rect(0, 0, 210, 3, *PURPLE)
            pdf.set_y(25)
        pdf.section_heading(name, speed)
        pdf.body_text(desc)

    # Pages 10-13: Chapter 3 — Case Studies
    pdf.new_chapter_page(data["ch3_title"])
    for title, text in data["ch3_cases"]:
        if pdf.get_y() > 200:
            pdf.add_page()
            pdf.colored_rect(0, 0, 210, 297, *DARK_BG)
            pdf.colored_rect(0, 0, 210, 3, *PURPLE)
            pdf.set_y(25)
        pdf.card_block(title, text)

    # Pages 14-15: Chapter 4 — 90-Day Plan
    pdf.new_chapter_page(data["ch4_title"])
    for title, text in data["ch4_phases"]:
        if pdf.get_y() > 200:
            pdf.add_page()
            pdf.colored_rect(0, 0, 210, 297, *DARK_BG)
            pdf.colored_rect(0, 0, 210, 3, *PURPLE)
            pdf.set_y(25)
        pdf.card_block(title, text)

    # Pages 16-17: Chapter 5 — ROI
    pdf.new_chapter_page(data["ch5_title"])
    pdf.body_text(data["ch5_text"])

    # Page 18: Chapter 6 — 7 Mistakes
    pdf.new_chapter_page(data["ch6_title"])
    for title, text in data["ch6_mistakes"]:
        if pdf.get_y() > 250:
            pdf.add_page()
            pdf.colored_rect(0, 0, 210, 297, *DARK_BG)
            pdf.colored_rect(0, 0, 210, 3, *PURPLE)
            pdf.set_y(25)
        pdf.card_block(title, text)

    # Page 19: Chapter 7 — FAQ
    pdf.new_chapter_page(data["ch7_title"])
    for q, a in data["ch7_items"]:
        if pdf.get_y() > 240:
            pdf.add_page()
            pdf.colored_rect(0, 0, 210, 297, *DARK_BG)
            pdf.colored_rect(0, 0, 210, 3, *PURPLE)
            pdf.set_y(25)
        pdf.card_block(q, a)

    # Page 20: Chapter 8 — About UNIKA
    pdf.new_chapter_page(data["ch8_title"])
    pdf.body_text(data["ch8_text"])

    # Ensure at least 20 pages
    while pdf.page < 20:
        pdf.add_page()
        pdf.colored_rect(0, 0, 210, 297, *DARK_BG)

    # Save
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    path = os.path.join(OUTPUT_DIR, f"ai-automation-guide-{lang}.pdf")
    pdf.output(path)
    print(f"[OK] {path} — {pdf.page} pages")


if __name__ == "__main__":
    for lang in ("ru", "en", "uz"):
        generate_pdf(lang)
    print("\nAll 3 guides generated!")
