# 04 — QA Report (MetaGPT stage: QA / Engineer)

Date: 2026-12-08 · Verification root: `/tmp/opencode/looleyar-build`
(source synced from the repo; Linux `node_modules`; repo DB copied read-only as the
starting dataset). No file in the repo DB was modified by the test run.

> چرا کپی تمیز؟ `node_modules` ریپوی اصلی روی ویندوز نصب شده و باینری‌های
> `lightningcss`/`sharp` لینوکسی را ندارد؛ اجرای `next build` روی همان نصب شکست می‌خورد.
> کد و داده یکسان است، فقط وابستگی‌ها برای لینوکس نصب شده‌اند.

## 1. خروجی ابزارها (واقعی)

| دستور | نتیجه |
|---|---|
| `eslint .` | exit 0 |
| `tsc --noEmit` | exit 0 |
| `node --import tsx --test "src/**/*.test.ts"` | 13 tests, 13 pass, 0 fail |
| `pnpm build` (با `PAYLOAD_SECRET`) | exit 0 — `✓ Generating static pages (205/205)` |
| `pnpm build` بدون `PAYLOAD_SECRET` | throw: `PAYLOAD_SECRET is required...` (عمدی) |

پوشش تست: `url` (trailing slash/فایل/کوئری)، `json-ld` (escape + round-trip)،
`content-guards` (slug/رکورد نامعتبر)، `composer` (۱۵۴ مسیر یکتا + شکل path/h1/meta)،
`seo` (canonical، noindex/absoluteTitle، فیلدهای OG مقاله).

تفاوت تعداد صفحات: **220 → 205**. حذف رکورد نامعتبر `CRM_Kbrdy` پانزده URL
(۱۴ لندینگ + صفحه‌ی خدمت) را حذف کرد؛ سitemap از ۲۱۴ به **۱۹۵** loc رسید.

## 2. تست زمان اجرا (server روی پورت ۳۱۰۰)

| سناریو | نتیجه |
|---|---|
| `GET /` | 200 |
| `POST /api/reviews/` ناشناس | **403** |
| `POST /api/contact-submissions/` ناشناس | **403** |
| `POST /api/contact/` معتبر | 200 `{"ok":true}` |
| `POST /api/contact/` با Origin بیگانه | **403** `invalid_origin` |
| هانی‌پات پر شده | 200 (fake success) و **هیچ رکوردی ذخیره نشد** |
| شماره نامعتبر | 400 `invalid_phone` |
| ۴ درخواست از یک IP | 200, 200, 200, **429** (سقف سراسری ۳۰/۱۰دقیقه هم فعال است) |
| هدرهای امنیتی | CSP · nosniff · DENY · strict-origin-when-cross-origin · Permissions-Policy · HSTS |
| CSP روی `/` و `/admin/` | ارسال می‌شود؛ ادمین 200 |
| `robots.txt` | `Disallow: /admin`, `/admin/`, `/api`, `/api/` |
| JSON-LD | `@id` مشترک `/#organization` و `/#business`؛ URLها با `/` انتهایی |
| OG مقاله | `article:published_time/modified_time/author/section` در خروجی |
| `/reviews` | «۴.۸ از ۵» و «بر اساس ۵ نظر منتشرشده» — بدون `aggregateRating` |
| sitemap | 195 loc، بدون `CRM_Kbrdy`، فقط ۴ `lastmod` (تاریخ مقاله) |

## 3. نگاشت معیارهای پذیرش

| AC | وضعیت | شاهد |
|---|---|---|
| AC-1 بسته‌بودن ساخت نظر | ✅ | 403 |
| AC-2 فیلتر published | ✅ | `where` در `getReviews` + تست ساختاری |
| AC-3 JSON-LD امن | ✅ | ۷ تست، escape `</script>` |
| AC-4 فرم امن + ضداسپم | ✅ | 200/400/403/429 + هانی‌پات |
| AC-5 بسته‌بودن REST تماس | ✅ | 403 |
| AC-6 حذف ادعای جعلی | ✅ | بدون aggregateRating، آمار واقعی |
| AC-7 گارد داده‌ی CMS | ✅ | 205 صفحه، حذف ۱۵ URL |
| AC-8 robots | ✅ | خروجی بالا |
| AC-9 هدرها | ✅ | خروجی بالا |
| AC-10 trailing slash | ✅ | JSON-LD + canonical |
| AC-11 sitemap | ✅ | 195 loc / 4 lastmod / noindex دسته خالی |
| AC-12 سکرت production | ✅ | throw واقعی |
| AC-13 lint+tsc+test+build | ✅ | جدول ۱ |

## 4. آنچه در این اجرا انجام نشد (خارج از دامنه، تصمیم مالک)

- اعلان تلگرام/ایمیل برای لید فرم — مالک «فعلاً فقط پنل ادمین» را انتخاب کرد؛
  پیام موفقیت فرم صادقانه بازنویسی شد (بدون وعده‌ی تماس فوری).
- آنالیتیکس / Search Console — نیازمند شناسه‌ی مالک.
- بازنویسی محتوای یکتای ۱۵۴ لندینگ — فاز محتوایی `@annhandley`.
- حذف فیزیکی رکورد `CRM_Kbrdy` و رکورد تستی تماس از DB — تصمیم مالک؛ کد فقط
  آن‌ها را از خروجی عمومی کنار می‌گذارد.
- `output: "standalone"` و تغییر استقرار — نیازمند تأیید `@fowler`.

## 5. ریسک باقی‌مانده (پذیرفته‌شده)

1. **Scaled content**: ۱۵۴ لندینگ با محتوای نزدیک‌به‌یکسان ایندکس می‌شوند (تصمیم مالک).
   پایش GSC + آمادگی `noindex` فوری توصیه می‌شود.
2. **Rate limit درون‌حافظه‌ای** در چند instance مشترک نیست؛ برای یک instance کافی است.
3. **فرم فقط در پنل**: لید تا بررسی دستی کشف نمی‌شود.
4. **ریپوی اصلی روی لینوکس build نمی‌شود** تا وقتی `pnpm install` برای همین پلتفرم
   اجرا نشود (وابستگی بومی). این مشکل محیط است، نه کد.

## 6. نکته‌ی گیت

هیچ تغییر گیتی توسط ایجنت انجام نشد. پیام‌های commit پیشنهادی در گزارش نهایی آمده‌اند.
