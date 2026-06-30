# Ускорение индексации UNIKA Solutions — 2026-05-08

## Проблема
Google Search Console: 15 проиндексированных страниц из 106.
70 страниц в статусе "Обнаружена, не проиндексирована".
Сайт новый — первый краулинг ~13 апреля 2026.

### Корневые причины:
1. **Дубликаты `/ru/*`** — 9 page-файлов дублируют root (`/`), тратят crawl budget
2. **Нет активного уведомления** — нет IndexNow, Google Ping
3. **Статичная lastModified** — все URL `2026-04-27`, нет динамики
4. **Слабая перелинковка** — блоги не ссылаются на кейсы и наоборот

---

## Что сделано

### 1. 301 редиректы `/ru/*` → `/*`
**Файл:** `proxy.ts`

Next.js 16 использует `proxy.ts` вместо `middleware.ts`. Добавлен перехват всех `/ru` и `/ru/*` запросов с 301 редиректом на root-эквивалент.

- `/ru/about` → 301 → `/about`
- `/ru/blog/slug` → 301 → `/blog/slug`
- `/ru` → 301 → `/`

### 2. Динамическая lastModified в sitemap
**Файл:** `app/sitemap.ts`

Заменён хардкод `"2026-04-27"` на `new Date()` во всех 7 местах. Google теперь видит свежие даты при каждом краулинге.

### 3. IndexNow — мгновенное уведомление Bing/Yandex
**Файлы:**
- `public/a339567e-1cdb-410d-91fb-c3a62a3d3dfe.txt` — ключ верификации
- `app/api/indexnow/route.ts` — batch-отправка всех URL сайта

Отправляет все 84 URL (статика + блоги + кейсы × 3 языка) на `api.indexnow.org`.

### 4. Google Sitemap Ping
**Файл:** `app/api/ping-google/route.ts`

Пингует `google.com/ping?sitemap=...`. Google deprecated этот endpoint в 2023, но sitemap подключён через Search Console — индексация идёт оттуда.

### 5. Внутренняя перелинковка блог ↔ кейсы
**Файлы:**
- `components/pages/CaseStudyDetail.tsx` — секция "Статьи по теме" (3 блог-поста)
- `components/pages/BlogArticle.tsx` — секция "Наши кейсы" (все кейсы)
- 7 page-файлов обновлены для передачи cross-link данных

---

## Результаты после деплоя

| Проверка | Результат |
|---|---|
| `curl -I /ru/about` | ✅ 301 → `/about` |
| `curl -I /ru` | ✅ 301 → `/` |
| Sitemap `lastModified` | ✅ `2026-05-08T09:19:40.462Z` |
| IndexNow API | ✅ HTTP 202 Accepted — 84 URL отправлены |
| Google Ping | ⚠️ HTTP 404 (deprecated, не критично) |
| Cross-links | ✅ Блоги → кейсы, кейсы → блоги |

---

## Изменённые файлы (14)

```
proxy.ts                              — 301 redirect /ru/* → /*
app/sitemap.ts                        — dynamic lastModified
app/api/indexnow/route.ts             — NEW: IndexNow batch submission
app/api/ping-google/route.ts          — NEW: Google sitemap ping
public/a339567e-...-3dfe.txt          — NEW: IndexNow verification key
components/pages/CaseStudyDetail.tsx   — related blog posts section
components/pages/BlogArticle.tsx       — related case studies section
app/cases/[slug]/page.tsx             — pass relatedPosts
app/en/cases/[slug]/page.tsx          — pass relatedPosts
app/uz/cases/[slug]/page.tsx          — pass relatedPosts
app/blog/[slug]/page.tsx              — pass caseStudies
app/en/blog/[slug]/page.tsx           — pass caseStudies
app/uz/blog/[slug]/page.tsx           — pass caseStudies
app/ru/blog/[slug]/page.tsx           — pass caseStudies
```

## Коммит
`73bce4d` — feat: accelerate Google indexing — redirects, IndexNow, sitemap fix, cross-links

## Следующие шаги
- Мониторить Google Search Console через 3-5 дней — количество проиндексированных страниц должно расти
- Повторно вызывать `/api/indexnow` после каждого обновления контента
- Рассмотреть Google Indexing API (требует верификацию в Search Console)
