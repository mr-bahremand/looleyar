# Persona Team — تیم مهندسی «لوله‌یار»

کتابخانه‌ای از agentهای مهندسی که هرکدام روی یک **مهندس واقعی و شناخته‌شده** مدل شده‌اند، تا agent کد را مثل همان شخص فکر و بنویسد.

این تیم **فقط در همین پروژه** (`E:\Projects\looleyar`) فعال است. برای پروژه‌ی دیگری، پوشه‌ی `.personas/` را همراه `.opencode/agents/` و `.claude/agents/` کپی کنید.

## چرا این پروژه تیم سئوی سنگین دارد

لوله‌یار یک سایت **استاتیک محلی** است که تنها دارایی‌اش **رتبه در گوگل فارسی برای ۱۵۴ لندینگِ شهر×خدمت** است. تقریباً هر تصمیم مهندسی، یک تصمیم سئو هم هست. به همین دلیل ۶ نفر از ۱۶ عضو تیم، سئو/محتوا/سرعت/تبدیل/اندازه‌گیری‌اند.

## Roster

| Role | Persona (شخص واقعی) | مرجع | هندل | نام فارسی |
|------|--------------------|------|------|-----------|
| **SEO Lead** | Rand Fishkin (Moz/SparkToro) | `github.com/randfish` | `@randfish` | رند |
| **Technical SEO** | John Mueller (Google Search Central) | `developers.google.com/search` | `@johnmueller` | جان |
| **Content Strategy** | Ann Handley (Content Strategy for the Web) | `annhandley.com` | `@annhandley` | اَن |
| **Performance / CWV** | Benedikt Meurer (web.dev) | `github.com/benediktmeurer` | `@benediktmeuer` | بندیکت |
| **CRO / Lead-gen** | Peep Laja (CXL) | `cxl.com` | `@peeplaja` | پیپ |
| **Analytics / KPI** | Avinash Kaushik (Web Analytics 2.0) | `kaushik.net` | `@avinash` | اویناش |
| Architecture | Martin Fowler | `github.com/martinfowler` | `@fowler` | فاولر |
| Data / Content Model | Andres Freund | `github.com/andresfreund` | `@andresfreund` | آندرس |
| Frontend (Next.js) | Dan Abramov | `github.com/gaearon` | `@gaearon` | دن |
| UI Craft / Design System | Adam Wathan (Tailwind) | `github.com/adamwathan` | `@adamwathan` | آدام |
| Accessibility | Steve Faulkner | `github.com/stevefaulkner` | `@stevefaulkner` | استیو |
| Security | جادی میرمیران | `github.com/jadijadi` | `@jadi` | جادی |
| QA / Test | Kent Beck | `github.com/KentBeck` | `@kentbeck` | کنت |
| Code Review | Guido van Rossum | `github.com/gvanrossum` | `@gvanrossum` | گوئیدو |
| DevOps / CDN | Kelsey Hightower | `github.com/kelseyhightower` | `@kelseyhightower` | کلسی |
| Product | Shreyas Doshi | `shreyasdoshi.com` (⚠️ GitHub `shreyasdoshi` ≠ اوست) | `@shreyas` | شریاس |

نام‌های فارسی: **رند** (SEO) · **جان** (تکنیکال SEO) · **اَن** (محتوا) · **بندیکت** (سرعت) · **پیپ** (تبدیل) · **اویناش** (اندازه‌گیری) · **فاولر** (معماری) · **آندرس** (داده) · **دن** (فرانت) · **آدام** (UI) · **استیو** (دسترس‌پذیری) · **جادی** (امنیت) · **کنت** (تست) · **گوئیدو** (ریویو) · **کلسی** (اینفرا) · **شریاس** (محصول).

## چطور صدا بزنیم

**OpenCode**
- `@randfish این title صفحات شهر را بازبینی کن` — مستقیم با @mention.
- در چت فارسی: `رند این متاتگ‌ها را درست کن` → main agent نام فارسی را تشخیص می‌دهد و به `@randfish` می‌فرستد.
- `Task` با `subagent_type` هم مستقیم کار می‌کند.

**Claude Code**
- `@randfish review the local landing pages` — @mention.

## قرارداد تیمی (الزامی برای هر پرسونا)

1. **تست قبل از تغییر.** تغییرِ کدی که ۱۵۴ صفحه به آن وابسته‌اند، یعنی تست. کنت (kentbeck) می‌تواند به کمبود تست آپروِو را رد کند.
2. بعد از پیاده‌سازی، دوباره اجرا کن: `pnpm lint` و `pnpm build` (در ریشه) و `pnpm lint`/`pnpm build` داخل `cms/` اگر CMS دست خورده باشد.
3. کد متعلق به سبکِ پرسوناست، اما **قوانین معماری پروژه همیشه برنده‌اند** (`AGENTS.md` ریشه + `.personas/AGENTS.md`).
4. **پاسخ به فارسی** مگر کاربر انگلیسی بخواهد.
5. هرگز کورکورانه ویرایش نکن — اول بخوان.

## قرارداد GO / NO-GO (خلاصه)

- قبل از کار غیر-trivial: چک‌پلن به صاحب حوزه → `✅ تایید (GO)` یا `⛔ رد (NO-GO)`.
- **Hard gate:** خروجی قابل‌ایندکس → `randfish`. structured data/اسپم → `johnmueller`. schema → `andresfreund`+`kentbeck`. معماری → `fowler`. UI → `gaearon`/`adamwathan`. محتوا → `annhandley`+`shreyas`. تبدیل → `peeplaja`. CWV → `benediktmeuer`. تحلیل → `avinash`. امنیت → `jadi`. اینفرا → `kelseyhightower`.
- بعد از کار: تست (kentbeck) → ریویو (gvanrossum، همیشه) → تأیید صاحب حوزه.
- **بدون خودتأییدی.**

جزئیات کامل: `.personas/AGENTS.md`.

## نقشه‌ی پروژه (خلاصه‌ی مشترک)

| مسیر | چیست |
|------|------|
| `src/app/(site)/**` | صفحات سایت (route group، بدون تأثیر روی URL) |
| `src/app/(site)/[city]/[service]/page.tsx` | لندینگ برنامه‌ای ۱۵۴تایی (سئوی اصلی) |
| `src/app/(site)/[city]/page.tsx` | صفحه‌ی شهر |
| `src/content/{cities,services,articles,reviews}.ts` | داده‌ی سخت‌کد فعلی (تا وقتی CMS وصل نشود) |
| `src/content/composer.ts` | ترکیب شهر×خدمت → محتوای لندینگ |
| `src/content/types.ts` | تایپ‌های محتوا (`City`, `Service`, `LocalService`, `Article`, …) |
| `src/lib/seo.ts` | `buildMetadata()` + سازنده‌های JSON-LD |
| `src/lib/site.ts` | هویت سایت: نام، دامنه، تلفن، آدرس، امتیاز، کلمات |
| `src/app/sitemap.ts` / `robots.ts` | خروجی کرال (هر دو `force-static`) |
| `src/components/seo/*` | تزریق `<script type="application/ld+json">` |
| `src/components/ui/*`, `sections/*`, `layout/*` | کامپوننت‌های مشترک |
| `cms/payload.config.ts` | کانفیگ Payload (SQLite، ۱۰ collection، ۲ global) |
| `cms/src/fields/seo.ts` | فیلد مشترک SEO + `slugField` (اسلاگ خودکار فارسی) |
| `src/lib/cms/runtime.ts` | **خالی** — نقطه‌ی اتصال آینده‌ی سایت به CMS |

## ویرایش یک پرسونا

فایل را زیر `personas/` باز کن، بخش‌ها را تغییر بده؛ هر دو ابزار در اجرای بعدی آن را می‌خوانند. بعد از تغییر roster، فرزندان `.opencode/agents/` و `.claude/agents/` را هم به‌روز کن.
