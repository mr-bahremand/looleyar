# 03 — Task Board (MetaGPT stage: Project Manager)

Each task has an owner, files, and a Definition of Done. Status is only ✅ when
real command output is recorded in `04-qa-report.md`.

| ID | Task | Owner | Files | DoD | Status |
|---|---|---|---|---|---|
| T1 | امن‌سازی serialize JSON-LD | gaearon/jadi | `src/lib/json-ld.ts`, `src/components/seo/json-ld.tsx` | تست واحد + بدون `<` خام | ✅ |
| T2 | بستن create عمومی نظر + مودریشن | jadi/andresfreund | `src/payload/collections/Reviews.ts` | REST ناشناس 403؛ pending پیش‌فرض | ✅ |
| T3 | فیلتر published در خواندن نظر | andresfreund | `src/lib/cms/content.ts` | where + `getReviewStats` | ✅ |
| T4 | حذف ادعای نظری جعلی | randfish/johnmueller | `src/lib/site.ts`, `src/lib/schema-org.ts`, `src/app/(site)/reviews/page.tsx` | آمار واقعی از ۵ نظر؛ بدون aggregateRating/**Review** (self-serving) | ✅ |
| T5 | route امن فرم تماس | jadi/gaearon | `src/app/api/contact/route.ts`, `contact-form.tsx` | Zod + honeypot + rate limit + پیام صادقانه | ✅ |
| T6 | قفل REST عمومی contact-submissions | jadi | `ContactSubmissions.ts` | POST ناشناس 403؛ maxLength | ✅ |
| T7 | گارد داده‌ی نامعتبر CMS | andresfreund | `src/lib/content-guards.ts`, `content.ts` | `CRM_Kbrdy` حذف از ۱۵ URL/sitemap | ✅ |
| T8 | robots: بستن admin/api | randfish/jadi | `src/app/robots.ts` | Disallowها در خروجی | ✅ |
| T9 | هدرهای امنیتی | jadi/kelseyhightower | `next.config.ts` | CSP + nosniff/XFO/Referrer/Permissions/HSTS | ✅ |
| T10 | سکرت production اجباری | jadi/kelseyhightower | `src/payload.config.ts`, `.env.example` | build بدون secret شکست می‌خورد | ✅ |
| T11 | canonical/JSON-LD با اسلش | randfish/gaearon | `src/lib/url.ts`, `seo.ts`, `schema-org.ts` | HTML build هم‌مسیر با sitemap + `@id` واحد | ✅ |
| T12 | sitemap: دسته‌های خالی + lastmod | johnmueller/andresfreund | `src/app/sitemap.ts`, `blog/category/[slug]/page.tsx` | 195 loc؛ noindex برای خالی | ✅ |
| T13 | تست واحد | kentbeck | `src/lib/*.test.ts`, `src/content/composer.test.ts`, `package.json` | ۱۳ تست pass | ✅ |
| T14 | یکدست‌سازی «۲۰ سال» | annhandley | `about/page.tsx`, `datetime.ts` | منبع واحد `site.experienceYears` | ✅ |
| T15 | مستندسازی و runbook | kelseyhightower/gvanrossum | `README.md`, `docs/launch-sop/*` | مسیر راه‌اندازی/استقرار روشن | ✅ |
| T16 | QA نهایی + پست‌فلایت | kentbeck + صاحبان | — | lint/tsc/test/build + تأییدها | ⏳ (در انتظار تأییدها) |

## خارج از این بورد (تصمیم مالک / فاز بعد)

- اعلان لید (تلگرام/SMTP)، آنالیتیکس/GSC، محتوای یکتای ۱۵۴ لندینگ، حذف رکوردهای DB،
  `output: "standalone"`، مهاجرت SQLite به DB مدیریت‌شده.
