# 02 — Design (MetaGPT stage: Architect)

Owners: `@fowler` (boundary) · `@jadi` (security) · `@gaearon` (frontend)

## 1. تصمیم‌های معماری

### D1 — JSON-LD: serialize امن در یک نقطه
- **مشکل:** `dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}` اجازه‌ی `<` خام می‌دهد؛
  با `Reviews.create=anyone` به stored XSS تبدیل می‌شود.
- **تصمیم:** helper خالص `serializeJsonLd()` در `src/lib/json-ld.ts` که `<`, `>`, `&`,
  U+2028, U+2029 را escape می‌کند؛ `JsonLd` فقط از آن استفاده می‌کند.
- **دلیل:** دفاع در sink، مستقل از منبع داده؛ در آینده هر داده‌ی کاربر-کنترل‌شده امن است.
- تست: `src/lib/json-ld.test.ts` (round-trip + نبود `</script`).

### D2 — مدل دسترسی نظرات: moderator-first
- `create: isAdmin` (REST عمومی بسته).
- `read` برای ناشناس به `Where { status: { equals: "published" } }` محدود می‌شود؛
  ادمین همه را می‌بیند.
- `status` پیش‌فرض `pending` + `maxLength` روی `name`/`text`.
- **جایگزین رد‌شده:** «create عمومی + فیلتر نمایش» — چون اسپم/داده‌ی مخرب در DB ذخیره
  می‌شود و سطح حمله باقی می‌ماند.

### D3 — فرم تماس: route handler اختصاصی
- `contact-submissions.create: isAdmin`؛ مسیر عمومی `POST /api/contact/` با Local API
  (`overrideAccess: true`) و اعتبارسنجی سروری Zod.
- ضداسپم: هانی‌پات (`website` باید خالی باشد) + بررسی Origin + rate limit درون‌حافظه‌ای
  (۳ درخواست / ۱۰ دقیقه / IP + سقف سراسری ۳۰ / ۱۰ دقیقه) + سقف طول فیلدها.
  IP از آخرین عضو `X-Forwarded-For` خوانده می‌شود (عضو اول قابل جعل است).
- **محدودیت شناخته‌شده:** rate limit درون‌حافظه‌ای در چند instance مشترک نیست؛
  برای MVP یک instance کافی است و در کد کامنت شده. ارتقا: Redis/Upstash.
- **جایگزین رد‌شده:** نگه‌داشتن REST عمومی Payload + captcha سمت کلاینت (دورزدنی).

### D4 — URL: canonical و JSON-LD هم‌مسیر با `trailingSlash`
- `normalizePagePath()` در `src/lib/url.ts` مسیر صفحه را با `/` انتهایی نرمال می‌کند
  (فایل‌ها/آدرس مطلق دست‌نخورده).
- `pageUrl()` = `absoluteUrl(normalizePagePath())`؛ در `buildMetadata` (canonical/OG) و
  همه‌ی JSON-LDها استفاده می‌شود. `absoluteUrl` برای دارایی‌ها (تصویر/لوگو) بدون تغییر.
- **دلیل:** حذف سیگنال متناقض و ۳۰۸ در markup؛ `trailingSlash: true` پروژه حفظ می‌شود.

### D5 — مرز داده‌ی CMS: گارد در ورودی سایت
- `getServices()` رکوردهای نامعتبر را رد می‌کند (`slug` لاتین-kebab، نام فارسی،
  توضیح ≥ ۲۰ کاراکتر) و هشدار لاگ می‌دهد. صفحه/URL/sitemap از همین تابع مشتق می‌شوند.
- **دلیل:** یک رکورد تستی نباید ۱۴ صفحه بسازد؛ اعتبارسنجی در مرز، نه در هر صفحه.
- رکورد DB حذف نمی‌شود (اختیار مالک)؛ فقط از خروجی عمومی کنار گذاشته می‌شود.

### D6 — سکرت production
- `PAYLOAD_SECRET` در production (شامل build) اجباری است؛ fallback فقط `development`.
- **دلیل:** حذف سکرت قابل‌حدس؛ شکست زودهنگام بهتر از استقرار ناامن.
- `.env.example` مرجع است؛ `.env` هرگز commit نمی‌شود.

### D7 — خروجی خزش
- `robots`: `Disallow /admin`, `/api`.
- `sitemap`: بدون `lastModified = now` (فقط تاریخ واقعی مقاله)؛ دسته‌های بدون مقاله حذف؛
  صفحه‌ی دسته‌ی خالی `noindex`.
- **جایگزین رد‌شده:** `lastModified` از `updated_at` همه‌ی collectionها — نیازمند تغییر
  قرارداد داده (`@andresfreund`)؛ فاز بعد.

### D8 — ساختار فایل‌ها (سقف ۳۰۰ خط)
`src/lib/seo.ts` از ۲۸۹ خط شکسته می‌شود به:
`seo.ts` (metadata + re-export) · `url.ts` (absoluteUrl/pageUrl) · `schema-org.ts` (JSON-LD).
importهای صفحات تغییر نمی‌کند (re-export)، پس ریسک رگرسیون کم است.

## 2. جریان داده‌ی فرم

```
Client (React Hook Form + Zod + honeypot)
  → POST /api/contact/ (route handler, nodejs runtime)
      → Zod (سروری) → honeypot → rate limit(IP)
      → payload.create(contact-submissions, overrideAccess)
      → { ok: true }
  → پیام موفقیت صادقانه (بدون وعده‌ی تماس فوری)
```

## 3. Rollback

هر تصمیم مستقل و فایل‌محور است؛ بازگشت با revert همان فایل ممکن است. مهاجرت DB ندارد.
