# 🎯 UNIKA Solutions — CRM System
## Техническая спецификация

**Дата создания:** 21 мая 2026
**Срок разработки:** 7 дней
**Команда:** Никита + Сергей + будущие менеджеры

---

## 📋 Обзор проекта

Многопользовательская CRM-система для управления лидами и сделками UNIKA Solutions с канбан-доской, автоматизацией и интеграциями.

**Маршрут:** `unika.solutions/crm`
**Доступ:** Только авторизованные пользователи

---

## 🎨 UI/UX Референс

**Основа:** Скриншот мини-CRM с канбаном
**Стиль:** Современный, минималистичный, в стиле unika.solutions
**Цветовая схема:** Тёмная тема (dark mode) как на основном сайте

---

## ⚙️ Технический стек

### Frontend
- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19 + Tailwind CSS 4
- **Components:** Radix UI (shadcn/ui)
- **Drag & Drop:** @dnd-kit/core
- **State Management:** React Context / Zustand
- **Forms:** React Hook Form + Zod validation

### Backend & Database
- **Primary DB:** Supabase (PostgreSQL)
  - Real-time subscriptions
  - Row Level Security (RLS)
  - Auth из коробки

- **Secondary:** Google Sheets API
  - Синхронизация для совместимости с LinkedIn CRM
  - Бэкап данных
  - Экспорт отчётов

### Auth & Users
- **Supabase Auth**
- Роли: Admin, Manager, Viewer
- Email + Password (можно добавить Google OAuth)

### Integrations
- ✅ **Telegram Bot** (уже готов)
- 🟡 **WhatsApp Business API** (Twilio / official API)
- 🟡 **Email** (Resend API - уже используется)
- 🟢 **Google Sheets** (синхронизация)

---

## 📊 Структура данных

### База Supabase

#### Таблица: `leads`
```sql
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  -- Основная информация
  name VARCHAR(200) NOT NULL,
  email VARCHAR(200),
  phone VARCHAR(50),
  company VARCHAR(200),

  -- Детали заявки
  message TEXT,
  service VARCHAR(100), -- e.g., "Starter", "Professional", "Enterprise"
  industry VARCHAR(100), -- e.g., "E-Commerce", "Real Estate"
  company_size VARCHAR(50), -- e.g., "1-10", "11-50"

  -- Воронка и статус
  status VARCHAR(50) NOT NULL DEFAULT 'new', -- new, contacted, qualified, proposal, paid, in_progress, won, lost
  priority VARCHAR(20) DEFAULT 'medium', -- low, medium, high

  -- Источник и атрибуция
  source VARCHAR(50) DEFAULT 'website', -- website, telegram, whatsapp, referral, ads
  utm_source VARCHAR(100),
  utm_medium VARCHAR(100),
  utm_campaign VARCHAR(100),

  -- Ответственный и теги
  assigned_to UUID REFERENCES auth.users(id),
  tags TEXT[], -- array of tags: ['hot_lead', 'enterprise', 'follow_up']

  -- Финансы
  estimated_value DECIMAL(10,2),
  actual_value DECIMAL(10,2),

  -- Дополнительно
  notes TEXT,
  next_action VARCHAR(200), -- e.g., "Позвонить завтра в 15:00"
  next_action_date TIMESTAMPTZ,

  -- Мета
  archived BOOLEAN DEFAULT FALSE,
  google_sheet_synced BOOLEAN DEFAULT FALSE,
  google_sheet_row_id INTEGER
);

-- Индексы для производительности
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_assigned_to ON leads(assigned_to);
CREATE INDEX idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX idx_leads_source ON leads(source);
```

#### Таблица: `activities`
История взаимодействий с лидом
```sql
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  lead_id UUID REFERENCES leads(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id),

  type VARCHAR(50) NOT NULL, -- call, email, telegram, whatsapp, note, status_change
  content TEXT,

  -- Для email/telegram/whatsapp
  direction VARCHAR(20), -- inbound, outbound
  external_id VARCHAR(200), -- ID сообщения в Telegram/WhatsApp

  -- Мета
  metadata JSONB -- любые дополнительные данные
);

CREATE INDEX idx_activities_lead_id ON activities(lead_id);
CREATE INDEX idx_activities_created_at ON activities(created_at DESC);
```

#### Таблица: `users` (расширение auth.users)
```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  full_name VARCHAR(200),
  avatar_url VARCHAR(500),
  role VARCHAR(20) DEFAULT 'manager', -- admin, manager, viewer

  -- Уведомления
  telegram_chat_id VARCHAR(50),
  whatsapp_number VARCHAR(50),
  notification_preferences JSONB,

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 🎯 Функциональные требования

### MVP (Неделя 1) — Основное

#### 1. Канбан-доска ✅
**Колонки воронки:**
1. 🆕 Новый лид
2. 📞 Первый контакт
3. 🎯 Квалификация
4. 📄 КП отправлено
5. 💰 Ждём оплату
6. ✅ Оплачено
7. 🚀 В работе

**Функции:**
- Drag & Drop между колонками
- Автоматическое обновление статуса при перетаскивании
- Real-time синхронизация (если кто-то ещё работает)
- Счётчики по колонкам

#### 2. Карточка лида ✅
**Отображение:**
- Имя клиента (крупно)
- Компания
- Email (кликабельный `mailto:`)
- Телефон (кликабельный `tel:`)
- Приоритет (цветная метка)
- Теги (чипсы)
- Источник (иконка)
- Дата создания

**При клике → Модальное окно:**
- Полная информация
- История активностей (таймлайн)
- Быстрые действия:
  - 📞 Позвонить
  - 📧 Написать email
  - 💬 Telegram
  - 📱 WhatsApp
- Форма добавления заметки
- Смена ответственного
- Редактирование полей

#### 3. Автоматическое создание лидов ✅
**Источники:**
- Форма на сайте → автоматом в CRM
- Telegram-бот → парсинг и создание
- WhatsApp → создание из входящих (если настроен)
- Email → парсинг входящих на contact@unika-digital.com

#### 4. Фильтры и поиск ✅
**Панель фильтров:**
- Поиск по имени/email/компании
- Фильтр по статусу
- Фильтр по источнику
- Фильтр по приоритету
- Фильтр по ответственному
- Фильтр по тегам
- Фильтр по дате создания

**Быстрые фильтры (чипсы):**
- Мои лиды
- Горячие (high priority)
- Нужно действие сегодня
- Без ответственного

#### 5. Переключение Канбан ↔ Список ✅
Два режима просмотра:
- **Канбан** (по умолчанию) — визуальная воронка
- **Список** (таблица) — все поля, сортировка, массовые действия

#### 6. Экспорт ✅
- CSV экспорт с фильтрами
- Google Sheets синхронизация
- PDF отчёт по выбранным лидам

---

### Интеграции

#### Telegram-бот ✅
**Что делает:**
1. **Входящие заявки** → создаёт лида в CRM
2. **Уведомления менеджерам:**
   - Новый лид (если ответственный назначен)
   - Лид изменил статус
   - Напоминание о действии
3. **Команды для менеджера:**
   - `/leads` — мои лиды на сегодня
   - `/lead <id>` — детали по лиду
   - `/note <id> <текст>` — добавить заметку

#### WhatsApp Business API 🟡
**Опции:**
1. **Twilio API** (простое, платное $0.005/сообщение)
2. **Meta WhatsApp Business API** (официальное, бесплатно, но сложнее)

**Функции:**
- Входящие сообщения → создание/обновление лида
- Отправка КП через WhatsApp
- Шаблонные сообщения (по правилам WhatsApp)

#### Email (Resend API) ✅
**Что делает:**
1. Автоответ клиенту при заявке
2. Уведомления менеджерам о новых лидах
3. Отправка КП на email
4. Логирование всех email в activities

---

### Роли и доступы

#### Admin (Никита)
- Полный доступ ко всему
- Управление пользователями
- Настройки интеграций
- Просмотр всех лидов
- Экспорт данных

#### Manager (Сергей, будущие менеджеры)
- Просмотр всех лидов
- Редактирование своих лидов
- Создание заметок и активностей
- Изменение статусов
- Назначение себе лидов

#### Viewer (аналитики, стажёры)
- Только просмотр
- Без редактирования
- Доступ к статистике

---

## 📈 Аналитика и дашборд

### Верхняя панель статистики
```
┌─────────────┬─────────────┬─────────────┬─────────────┬─────────────┐
│ Всего лидов │ Новые       │ В работе    │ Оплачено    │ Конверсия   │
│     47      │     12      │     18      │      8      │    17%      │
└─────────────┴─────────────┴─────────────┴─────────────┴─────────────┘
```

### Графики (опционально, фаза 2)
- Лиды по дням (линейный график)
- Конверсия воронки (funnel chart)
- Источники лидов (pie chart)
- Лиды по менеджерам (bar chart)

---

## 🛠️ План разработки (7 дней)

### День 1-2: Инфраструктура
- [x] Создать проект Supabase
- [ ] Настроить таблицы БД (leads, activities, user_profiles)
- [ ] Настроить Row Level Security (RLS)
- [ ] Создать Supabase Auth (email + password)
- [ ] Настроить `/crm` маршрут в Next.js
- [ ] Создать layout с авторизацией

### День 3-4: Канбан + Карточки
- [ ] Компонент Kanban Board (@dnd-kit)
- [ ] Компонент Lead Card
- [ ] Модальное окно детального просмотра
- [ ] Drag & Drop логика
- [ ] Real-time updates (Supabase subscriptions)
- [ ] CRUD операции для лидов

### День 5: Интеграции
- [ ] Обновить `/api/contact` → создание лида в Supabase
- [ ] Telegram бот → создание лида в CRM
- [ ] Email интеграция (Resend)
- [ ] Google Sheets синхронизация (опционально)

### День 6: Фильтры + UX
- [ ] Панель фильтров
- [ ] Поиск в реальном времени
- [ ] Переключение Канбан ↔ Список
- [ ] Экспорт в CSV
- [ ] Добавление заметок и активностей
- [ ] Назначение ответственных

### День 7: Полировка + Деплой
- [ ] Тестирование всех функций
- [ ] Мобильная адаптация
- [ ] Добавить первых пользователей (Никита, Сергей)
- [ ] Миграция существующих лидов из Google Sheets
- [ ] Деплой на Vercel
- [ ] Документация для команды

---

## 🎨 Дизайн-макет

### Структура страницы `/crm`

```
┌────────────────────────────────────────────────────────────────┐
│  UNIKA CRM        [+ Новый лид] [↓ CSV] [@Никита] [⚙️]        │
├────────────────────────────────────────────────────────────────┤
│  📊 Всего: 47  |  🆕 Новые: 12  |  💰 В работе: 18  |  ✅ 8   │
├────────────────────────────────────────────────────────────────┤
│  🔍 Поиск...   [Канбан▼] [Список]  Фильтры: [Все] [Мои] [...] │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐           │
│  │ Новый   │  │ Контакт │  │ КП      │  │ Оплачено│           │
│  │  (12)   │  │  (8)    │  │  (5)    │  │  (3)    │           │
│  ├─────────┤  ├─────────┤  ├─────────┤  ├─────────┤           │
│  │ [Card]  │  │ [Card]  │  │ [Card]  │  │ [Card]  │           │
│  │ [Card]  │  │ [Card]  │  │ [Card]  │  │         │           │
│  │ [Card]  │  │         │  │         │  │         │           │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘           │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

### Карточка лида (компонент)

```
┌────────────────────────────────────┐
│ 🔴 Игорь Иванов               [🏢] │ ← приоритет + имя
├────────────────────────────────────┤
│ TechCorp Solutions                 │ ← компания
│ igor@techcorp.uz                   │ ← email (кликабельный)
│ +998 90 123 45 67                  │ ← телефон (кликабельный)
├────────────────────────────────────┤
│ [Enterprise] [Telegram] [Горячий]  │ ← теги
│ 💰 $10,000                         │ ← потенциал
│ 📅 2 дня назад                     │ ← дата
└────────────────────────────────────┘
```

---

## 🔐 Безопасность

### Row Level Security (RLS) в Supabase

```sql
-- Managers can see all leads
CREATE POLICY "Managers can view all leads"
  ON leads FOR SELECT
  USING (
    auth.uid() IN (
      SELECT id FROM user_profiles
      WHERE role IN ('admin', 'manager')
    )
  );

-- Managers can update their assigned leads
CREATE POLICY "Managers can update assigned leads"
  ON leads FOR UPDATE
  USING (
    assigned_to = auth.uid()
    OR
    auth.uid() IN (SELECT id FROM user_profiles WHERE role = 'admin')
  );

-- Only admins can delete
CREATE POLICY "Only admins can delete leads"
  ON leads FOR DELETE
  USING (
    auth.uid() IN (SELECT id FROM user_profiles WHERE role = 'admin')
  );
```

---

## 📊 Метрики успеха

После запуска отслеживаем:

### Эффективность
- ⏱️ Среднее время первого ответа (цель: < 5 минут)
- 📈 Конверсия лид → квалификация (цель: > 30%)
- 💰 Конверсия квалификация → оплата (цель: > 40%)
- 🚀 Среднее время сделки (цель: < 14 дней)

### Использование
- 👥 Активных пользователей/день
- 🔄 Обновлений статусов/день
- 📝 Заметок добавлено/день
- 📊 Просмотров CRM/день

---

## 🚀 Roadmap (после MVP)

### Фаза 2 (недели 2-3)
- [ ] WhatsApp интеграция
- [ ] Автоматические напоминания (если лид долго в одном статусе)
- [ ] Шаблоны сообщений (email, Telegram)
- [ ] Массовые действия (назначить, изменить статус)
- [ ] Импорт лидов из CSV

### Фаза 3 (месяц 2)
- [ ] Мобильное приложение (PWA)
- [ ] Голосовые заметки
- [ ] AI-ассистент (краткое содержание лида, рекомендации)
- [ ] Интеграция с календарём (встречи, звонки)
- [ ] Двусторонний sync с Google Sheets

### Фаза 4 (месяц 3+)
- [ ] Финансовый учёт (счета, оплаты)
- [ ] Проектный менеджмент (после оплаты)
- [ ] Клиентский портал (доступ для клиентов)
- [ ] Расширенная аналитика и отчёты
- [ ] API для сторонних интеграций

---

## 💰 Стоимость инфраструктуры

### Месячные расходы (оценка)
- **Supabase:** Free tier (до 500MB DB, 50K monthly active users)
  - При росте: $25/мес (Pro)
- **Vercel:** Free (уже используется)
- **Resend Email:** Free tier (100 emails/day)
  - При росте: $20/мес (1,000 emails/day)
- **WhatsApp (Twilio):** ~$0.005/сообщение
  - 1000 сообщений = $5/мес
- **Google Sheets API:** Free

**Итого:** $0-50/мес в зависимости от нагрузки

---

## 📚 Документация для команды

После разработки создам:
- [ ] USER_GUIDE.md — гайд для менеджеров
- [ ] ADMIN_GUIDE.md — настройки для админов
- [ ] API_DOCS.md — если будут внешние интеграции
- [ ] CHANGELOG.md — история изменений

---

## ✅ Чек-лист готовности к разработке

- [ ] Supabase проект создан
- [ ] Схема БД утверждена
- [ ] UI/UX референсы собраны
- [ ] Технический стек согласован
- [ ] Роли и доступы определены
- [ ] План на 7 дней распределён
- [ ] Первые тестовые пользователи готовы (Никита, Сергей)

---

**Начинаем разработку:** После утверждения спеки
**Ожидаемая дата запуска:** 28 мая 2026
**Ответственный:** Claude Code + Никита (тестирование)
