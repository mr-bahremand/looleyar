# لوله‌یار (لو‌ل‌بازکنی گیلان)

سایت فارسی/RTL خدمات لوله‌بازکنی در گیلان (Next.js App Router + Payload CMS در یک اپ).

- دامنهٔ هدف: `https://looleyar.ir`
- مسیرهای اصلی: `/{city}/{service}/` (۱۵۴ لندینگ)، `/services/`، `/cities/`، `/blog/`، `/contact/`، `/reviews/`
- ادمین: `/admin/` (Payload) — فقط کاربر ادمین.
- فرم تماس: مسیر امن `POST /api/contact/` (اعتبارسنجی + ضداسپم) و ذخیره در پنل.

## پیش‌نیاز

- Node.js 20+
- pnpm (نسخهٔ قفل‌شدهٔ پروژه: `pnpm@10.20.0`)

## راه‌اندازی محلی

```bash
cp .env.example .env
# مقدار PAYLOAD_SECRET را بسازید:
# openssl rand -base64 32
pnpm install
pnpm dev
```

برای دیتابیس نمونه (در صورت نیاز):

```bash
pnpm seed
```

## بررسی (قبل از اعلام آماده بودن)

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm test
pnpm build
```

> نکته: در Linux/macOS باید `node_modules` همان پلتفرم نصب شده باشد. اگر وابستگی‌ها روی
> ویندوز نصب شده‌اند، `pnpm install` را دوباره روی همین سیستم اجرا کنید.

## متغیرهای محیطی

| متغیر | توضیح |
|---|---|
| `PAYLOAD_SECRET` | **اجباری در production** (و در build). مقدار تصادفی قوی. |
| `DATABASE_URI` | مسیر SQLite؛ پیش‌فرض `file:./db/looleyar.payload.db` |
| `CMS_URL` | Origin عمومی سایت (برای Payload serverURL/cors) |
| `NEXT_PUBLIC_SITE_URL` | Origin عمومی برای canonical/OG/sitemap |

## نکات عملیاتی

- **لید فرم تماس** فعلاً فقط در پنل ادمین (`Contact Submissions`) ذخیره می‌شود؛ اعلان تلگرام/ایمیل متصل نیست.
- ساخت نظر از API عمومی بسته است؛ نظر جدید باید از پنل منتشر شود (`status=published`).
- رکورد نامعتبر خدمت (slug غیرفارسی/محتوای تستی) در خروجی سایت/sitemap منتشر نمی‌شود؛ حذف نهایی رکورد از DB تصمیم مالک است.
- مسیرهای `/admin` و `/api` در `robots.txt` بسته‌اند.
- این پروژه `output: "export"` ندارد و به‌صورت اپ Node.js (Next + Payload) اجرا می‌شود.
- پوشه‌ی قدیمی `out/` (خروجی استاتیک قبلی) **نباید مستقر شود**؛ خروجی درست با `pnpm build` و `next start` ساخته می‌شود.
- rate limit فرم تماس در حافظه‌ی پروسه است و برای استقرار تک‌نمونه طراحی شده؛ در چند instance باید به Redis منتقل شود.
- فایل‌های `db/` و `media/` داده‌ی واقعی‌اند و باید در استقرار/بکاپ پایدار بمانند.

## ساختار مهم

- `src/app/(site)/**` — صفحات سایت
- `src/lib/cms/content.ts` — ورودی typed محتوا (CMS + fallback)
- `src/lib/seo.ts`, `src/lib/schema-org.ts`, `src/lib/url.ts` — SEO/JSON-LD
- `src/app/api/contact/route.ts` — مسیر امن فرم تماس
- `src/payload/**` — کانفیگ و کالکشن‌های Payload
- `docs/launch-sop/**` — آرتیفکت‌های SOP لانچ (PRD/Design/Tasks/QA)
