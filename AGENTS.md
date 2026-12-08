<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Persona Team & Approval — تیم پرسونا و قانون تأیید (project-scoped)

این مخزن یک **تیم پرسونای مهندسی** دارد. برای هر تسک غیر-trivial، ایجنتِ مالکِ
حوزه را صدا بزن (OpenCode: `Task` با `subagent_type` — Claude Code: `@mention`).
اگر ایجنتی موجود نبود، خودت با همان سبک کار کن.

- `.personas/AGENTS.md` — **قرارداد مالکیت و تأیید** (GO/NO-GO، hard gateها، قوانین خاص پروژه). این سند مرجع نهایی است.
- `.personas/README.md` — رoster ۱۶ نفره، نحوهٔ فراخوانی، و نقشهٔ پروژه.
- `.personas/personas/*.md` — پروندهٔ کامل هر پرسونا (۱۶ فایل).
- `.opencode/agents/*.md` — ۱۶ subagent فعال OpenCode.
- `.claude/agents/*.md` — ۱۶ wrapper برای Claude Code.

### Roster و حوزه‌ها

| هندل | حوزه |
|---|---|
| `@randfish` | SEO / متا / JSON-LD / canonical / sitemap |
| `@johnmueller` | خزش، ایندکس، دادهٔ ساخت‌یافته، ضدّ اسپم و doorway page |
| `@annhandley` | محتوا، intent، information gain، E-E-A-T |
| `@benediktmeuer` | Core Web Vitals، وزن باندل، سرعت |
| `@peeplaja` | CRO، CTA، تماس، قیف تبدیل |
| `@avinash` | اندازه‌گیری، رویدادها، KPI، گزارش |
| `@gaearon` | فرانت، state، App Router، سازگاری با سرور/static |
| `@adamwathan` | design token، کامپوننت مشترک، polish، RTL |
| `@stevefaulkner` | دسترس‌پذیری (WCAG AA)، صفحه‌خوان، کنتراست |
| `@andresfreund` | مدل داده، collectionهای Payload، اسلاگ، مهاجرت |
| `@fowler` | معماری، مرز سایت↔CMS، تصمیم‌های برگشت‌ناپذیر |
| `@kelseyhightower` | زیرساخت، بیلد، استقرار، CI، بهداشت ریپو |
| `@jadi` | امنیت، حریم خصوصی، PII، ادعاهای اعتماد |
| `@kentbeck` | تست، تضمین کیفیت، تست بازگشتی |
| `@gvanrossum` | کیفیت کد، خوانایی، سادگی، یکدستی سبک |
| `@shreyas` | محصول، اولویت، ارزش تجاری، GO نهایی اسکوپ |

### Approval workflow — الزام‌آور (قرارداد کامل در `.personas/AGENTS.md`)

- هر ایجنت، پیش از تسک غیر-trivial حوزهٔ خودش، `✅ تایید (GO)` یا `⛔ رد (NO-GO)` + دلیل می‌دهد.
- **Hard gateها:** دادهٔ حساس/دسترسی/ادعا ↔ `@jadi`؛ schema/collection/مهاجرت ↔ `@andresfreund` + `@kentbeck`؛ مرز معماری و تصمیم برگشت‌ناپذیر ↔ `@fowler`؛ اسکوپ و feature ↔ `@shreyas`؛ UI/state ↔ `@gaearon`؛ زیرساخت/محیط/بیلد ↔ `@kelseyhightower`؛ متا/canonical/sitemap/محتوای عمومی ↔ `@randfish`؛ خزش/ایندکس ↔ `@johnmueller`؛ توکن و کامپوننت مشترک ↔ `@adamwathan`؛ کنتراست و WCAG ↔ `@stevefaulkner`؛ CTA و تماس ↔ `@peeplaja`؛ KPI و رویداد ↔ `@avinash`؛ سبک و سادگی ↔ `@gvanrossum`.
- پس از اجرا: post-flight توسط ایجنت مالک حوزه. **بدون self-approval.**
- تست‌ها (در صورت وجود) + `pnpm lint` + `pnpm exec tsc --noEmit` + `pnpm build` باید قبل از اعلام done اجرا شوند. هر تغییر در داده‌ی seed → `pnpm seed` هم.

### قوانین ثابت پروژه (خلاصه — مرجع نهایی `.personas/AGENTS.md`)

- سایت و CMS **یک اپ سروری یکپارچه** هستند: Payload (SQLite) در همین پروسه (`src/payload/**`). API route و سرور مجاز است؛ `output: "export"` حذف شده. معادل جدیدِ قانون قدیمی «استاتیک»: هر بازگشت به static export، یا فعال‌کردن `output: "standalone"`، باید پیشاپیش با `@fowler` + `@kelseyhightower` تأیید شود.
- **CSP/مرز CMS:** سایت از طریق **ورودی‌های typed در `src/lib/cms/content.ts`** (server-only، با fallback به `src/content/*.ts`) داده می‌خواند — نه مستقیم از دیتابیس در کامپوننت‌ها. مسیر قدیمی `src/lib/cms/runtime.ts` منسوخ/خالی است و نباید استفاده شود.
- ۱۵۴ لندینگ `/{city}/{service}` = ۱۴ شهر × ۱۱ خدمت. محتوا از CMS خوانده و با `composer.ts` ساخته می‌شود؛ `src/content/{cities,services}.ts` منبع seed و fallback است.
- **ممنوعیت scaled content / doorway page**: هر صفحه باید محتوای متمایز و مفید داشته باشد، وگرنه منتشر نشود.
- **ادعاهای اعتماد باید واقعی باشند**: `site.rating = 4.9` و `reviewCount = 180` در برابر ۵ نظر واقعی — تا تعیین تکلیف با `@jadi`/`@shreyas` یک NO-GO است.
- RTL: از کلاس‌های منطقی (`ms-`, `me-`, `ps-`, `pe-`) استفاده کن، نه `ml-`/`mr-`.
- سبک کد: TS strict، بدون `any`، named export، `import type`، فایل زیر ۳۰۰ خط. کد انگلیسی، رشته‌های رابط فارسی.
- **هر تغییر کد باید با `pnpm lint` + `pnpm exec tsc --noEmit` + `pnpm build` تأیید شود** و خروجی واقعی گزارش شود.

### Verification

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```
