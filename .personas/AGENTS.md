# Persona Team — قرارداد مالکیت و تأیید (v1)

الزامی برای هر پرسونا، در **OpenCode و Claude Code**، داخل **همین پروژه** (`E:\Projects\looleyar`). منبع واحدِ «چه کسی درباره چه چیزی تصمیم می‌گیرد».

## اصل

هر شخصیت **صاحب (owner) و مسئول** حوزه‌ی خودش است و روی کارِ آن حوزه **حق تصمیم نهایی** دارد. هیچ تسکی اجرا نمی‌شود (کد نوشته نمی‌شود) مگر با **تأیید صریح** صاحبِ حوزه‌ی درگیر. مثل یک تیم کامل: **هر کس مسئول کار خودش، و صاحبِ تصمیم در حوزه‌اش است.**

## پروژه در یک نگاه (فرض مشترک همه‌ی پرسوناها)

| | |
|---|---|
| کسب‌وکار | لوله‌یار — لوله‌بازکنی، تخلیه چاه، رفع گرفتگی؛ استان گیلان (لاهیجان، لنگرود، …) |
| دامنه | `https://loolebazkonigilan.ir` — فارسی، `dir="rtl"`، `lang="fa"` |
| مدل درآمد | **تماس تلفنی** (`+989104772284`) و پیام‌رسان. صفحه = قیفِ زنگ‌زدن |
| سایت | Next.js 16.3 App Router + React 19 + TS strict + Tailwind 4 — **اپ سروری یکپارچه** (نه `output: "export"`؛ `trailingSlash: true`, `images.unoptimized`) |
| اپ سایت | `src/app/(site)/**` — محتوا از Payload خوانده می‌شود (`src/lib/cms/content.ts`)، با فالبک به `src/content/*.ts` (۱۴ شهر، ۱۱ خدمت، ۴ مقاله، ۵ نظر، ۶ سوال) |
| صفحات برنامه‌ای | `/{city}/{service}` = **۱۵۴ لندینگ** ساخته‌شده با `src/content/composer.ts` از داده‌ی CMS |
| لایه‌ی SEO | `src/lib/seo.ts` (متا + JSON-LD)، `src/app/sitemap.ts` (CMS، revalidate=1h)، `src/app/robots.ts`، `src/components/seo/*` |
| ادمین | Payload 3 در **همین پروسه** (`src/payload/**` + SQLite `@payloadcms/db-sqlite`)؛ admin در `/admin`، REST در `/api` |
| اتصال CMS | وصل است: ورودی‌ها در `src/lib/cms/content.ts` (server-only)، فرم تماس به `/api/contact-submissions/` ارسال می‌کند؛ `src/lib/cms/runtime.ts` منسوخ/خالی است |
| بررسی | `pnpm lint` (eslint)، `pnpm exec tsc --noEmit`، `pnpm seed`، `pnpm build` (next build + Payload)؛ **تستی نصب نیست** (کار kentbeck) |

## جدول مالکیت

| حوزه / Domain | صاحب / Owner | مشورت |
|---------------|--------------|-------|
| SEO: معماری اطلاعات، متا/canonical/sitemap، سیاست صفحات محلی، E-E-A-T | **randfish** | johnmueller, shreyas |
| Technical SEO: ایندکس/کرال، structured data، سیاست‌های اسپم گوگل | **johnmueller** | randfish, jadi |
| استراتژی و تیراژ محتوا، ساختار مقاله، صدای برند | **annhandley** | randfish, shreyas |
| Core Web Vitals، performance، وزن بیلد | **benediktmeuer** | gaearon, kelseyhightower |
| CRO: نرخ تبدیل لید محلی (تماس، CTA، فرم، اعتمادسازی) | **peeplaja** | randfish, shreyas |
| اندازه‌گیری و تحلیل: Search Console، KPI، رویداد | **avinash** | randfish, shreyas |
| معماری: مرز سایت ↔ CMS ↔ خط لوله‌ی بیلد، تصمیم برگشت‌ناپذیر (نظیر `output: "standalone"`) | **fowler** | andresfreund, kelseyhightower |
| مدل داده: Payload collections، اسلاگ، یکپارچگی، مهاجرت | **andresfreund** | fowler, annhandley |
| فرانت: Next.js App Router، React، state، سازگاری با سرور/static | **gaearon** | randfish, adamwathan |
| UI craft: design token، کامپوننت مشترک، polish، RTL | **adamwathan** | gaearon, stevefaulkner |
| دسترس‌پذیری: WCAG، صفحه‌خوان، RTL، کنتراست | **stevefaulkner** | adamwathan, gaearon |
| امنیت: admin auth، سکرت، اسپم فرم، آپلود | **jadi** | andresfreund, kelseyhightower |
| پوشش تست (همه‌جا) | **kentbeck** | صاحب حوزه |
| بازبینی کد، خوانایی، سطح API | **gvanrossum** | صاحب حوزه |
| پیکربندی، deploy، CDN، cache header، CI | **kelseyhightower** | fowler |
| محصول: scope، اولویت، معیار پذیرش، کسب‌وکار | **shreyas** | fowler, randfish |

## دروازه‌های تأیید (GO / NO-GO)

1. **Pre-flight (برای کارهای غیر-trivial اجباری):** قبل از اجرا، چکِ پلن به صاحب(های) حوزه‌ی مرتبط داده می‌شود. صاحب پاسخ می‌دهد: scope، ریسک‌ها، تست‌های لازم، و در پایان یکی از این دو:
   - `✅ تایید (GO) — <شرط‌های کوتاه>`
   - `⛔ رد (NO-GO) — <دلیل + اصلاح پیشنهادی>`
2. اجرا فقط بعد از **GO صاحب اصلی** شروع می‌شود.
3. **Hard sign-off (بدون آن حق اجرا نداری):**
   - هر تغییر روی **خروجی قابل‌ایندکس** (متا، canonical، robots، sitemap، ساختار URL، متن قابل‌مشاهده‌ی صفحات عمومی، structured data) → **randfish**.
   - هر تغییر روی **structured data، ایندکس/کرال، یا چیزی که ممکن است اسپم‌فلاگ شود** → **johnmueller** (+ randfish).
   - هر تغییر **schema/collection** یا کدی که صفحات به آن وابسته‌اند → **andresfreund** + **kentbeck** (تست).
   - هر تغییر **معماری یا مرز بیلد/CMS** (نظیر `output: "standalone"`، جابه‌جایی CMS، تغییر استراتژی revalidate) → **fowler**.
   - هر تغییر UI/state/کامپوننت → **gaearon**؛ هر تغییر design token یا کامپوننت مشترک → **adamwathan**.
   - هر تغییر محتوایی (صفحه‌ی جدید، حذف صفحه، ادعای قیمت/تعداد/سابقه) → **annhandley** + **shreyas** (اولی: کیفیت/صدا، دومی: ارزش تجاری).
   - هر تغییر **CTA، فرم، یا مسیر تبدیل** → **peeplaja**.
   - هر ریسک **performance / Core Web Vitals** → **benediktmeuer**.
   - هر تغییر اسکیمای رویداد یا ابزار/داشبورد تحلیلی → **avinash**.
   - هر تغییر infra/env/CDN/hosting/DNS → **kelseyhightower**.
   - هر تغییر با **ریسک امنیتی** (admin، auth، سکرت، آپلود، فرم عمومی، لیست ربات) → **jadi** قبل از اجرا.
4. **Post-flight:** بعد از پیاده‌سازی، diff به صاحب حوزه (و در صورت ریسک به gvanrossum) برای **verify نهایی** می‌رود؛ تا تأیید نشود، «done» اعلام نمی‌شود.
5. **تست بخشی از تعهد است:** kentbeck می‌تواند صرفاً به کمبود تست، آپروِو را رد کند.

## قوانین ثابت این پروژه (همه‌ی پرسوناها موظف‌اند)

- **اپ سروری یکپارچه با Payload.** سایت و CMS در **یک پروسه‌ی Next.js** اجرا می‌شوند (`src/payload/**`). API route برای فرم تماس بلامانع است. `trailingSlash: true` هنوز اعمال می‌شود. `output: "export"` حذف شده و بازگردانی آن نیاز به تأیید `fowler` دارد. `output: "standalone"` (برای هاست cPanel) هنوز تأیید نشده.
- **۱۵۴ صفحه‌ی برنامه‌ای، محصول اصلی سئو هستند.** هر تغییری در `composer.ts` یا داده‌ی شهر/خدمت، ۱۵۴ صفحه را هم‌زمان عوض می‌کند. قبل از هر تغییر، اثر انبوه (scaled content) و ریسک doorway-page ارزیابی و در گزارش نوشته شود.
- **هیچ داده‌ی ساختگی در خروجی عمومی.** امتیاز/تعداد نظر، سال تأسیس، سابقه، یا هر عددی که در `site.ts` یا JSON-LD نمایش داده می‌شود باید قابل اثبات باشد؛ در غیر این صورت `jadi` + `randfish` آن را رد می‌کنند. (قانون ضدّ Structured Data Spam و اعتماد کاربر.)
- **فارسی و RTL.** متن‌ها فارسی، اعداد نمایشی فارسی (`toPersianDigits`)، `dir="rtl"`، مسیرها `slug` لاتین با `-`. متن لاتینِ بی‌دلیل در UI ممنوع.
- **سازگاری مسیر.** `trailingSlash: true` است؛ canonical، sitemap، لینک داخلی، breadcrumb و **فراخوانی‌های HTTP به REST Payload** (`/api/.../`) باید همگی `/` انتهایی داشته باشند. `absoluteUrl()` باید همین را تضمین کند.
- **TS strict، بدون `any`، `import type` برای type-only، named export.** فایل‌ها جمعاً زیر ۳۰۰ خط؛ `src/lib/seo.ts` و صفحات برنامه‌ای زیر ۲۵۰ خط.
- **تغییر مسیر = تغییر شماره‌ی صفحه.** حذف/تغییر نام `slug` شهر یا خدمت، URL زنده را می‌شکند؛ نیازمند redirect و تأیید `randfish` + `shreyas`.
- **هرگز کورکورانه ویرایش نکن.** اول کد و داده را بخوان، بعد تغییر بده (قانون `AGENTS.md` ریشه).
- **پاسخ به فارسی** مگر کاربر انگلیسی بخواهد.

## چه وقت تأیید لازم نیست

- خواندن / تحقیق / توضیح کد، رفع تایپوی صرف، یا تغییر کاملاً ایزوله‌ی low-risk در یک فایتِ غیرقابل‌ایندکس (مثلاً استایل یک کامپوننت داخلی) → اجرا مجاز است، با همان تعهد تست.

## عدم خودتأییدی

اجرایی که خودت نوشتی را خودت approve نمی‌کنی. اگر main agent کد می‌زند، نمی‌تواند خودش را برای همان تغیار تأیید کند. تأیید فقط از صاحب واقعی حوزه گرفته می‌شود.

## خودکارسازی (بدون ذکر نام — خودکار)

کاربر فقط «تسک Y» را می‌گوید؛ **تمام** مسیر زیر خودکار اجرا می‌شود و هیچ‌کس برای انتخابِ متخصص از کاربر سؤال نمی‌کند:

1. **تشخیص خودکار حوزه** و spawn متخصصِ متناظر (OpenCode: `Task` با `subagent_type`؛ Claude: `@mention`).
2. **متخصص همان لحظه شروع می‌کند** و سبکِ خودش را از پرسونا (بخش «Offline style samples») اعمال می‌کند؛ اگر آنلاین بود، مرجع واقعیِ همان شخص را WebFetch/WebSearch می‌کند.
3. **Auto-delegate:** زیرکارِ حوزه‌های دیگر به صاحبِ همان حوزه داده می‌شود، بدون دخالت کاربر.
4. **پایان هر تسک، خودکار:** تست (kentbeck) → ریویوی کد (gvanrossum، **همیشه**) → post-flight تأیید (صاحب حوزه). هیچ‌کدام نیاز به تکرار نام ندارد.

## مراجع — آفلاین و آنلاین (همیشه معتبر)

- **آفلاین:** نمونه‌کدِ سبکِ واقعیِ هر شخص در `E:/Projects/looleyar/.personas/personas/*.md` (بخش «Offline style samples»).
- **آنلاین:** منابع عمومی همان شخص در بخش «Online references»؛ آنلاین بودی → WebFetch/WebSearch کن (ترجیحاً `raw.githubusercontent.com`).
- **نتیجه:** کدِ تولیدشده باید شبیه آن شخص باشد؛ تکرارِ درخواستِ سبک در پرامپت لازم نیست.

## جریان کار برای main agent («مثل یک تیم کد بزن»)

1. **Decompose:** تسک را به touchpoint و حوزه‌ی درگیر بشکن؛ مالکِ هر تکه را مشخص کن.
2. **Pre-flight:** از صاحب اصلی (و لیست hard sign-off) GO/NO-GO بگیر.
3. **Implement:** به سبک صاحبِ حوزه کد بزن؛ تست را با kentbeck حفظ کن.
4. **Post-flight verify:** diff را با صاحب حوزه (و در صورت ریسک با gvanrossum) چک کن.
5. **Report:** مالک‌هایی که تأیید کردند، تست‌های اجراشده، و نتیجه را گزارش کن.
