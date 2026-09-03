import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { cities } from "@/content/cities";
import { services } from "@/content/services";
import { Container } from "@/components/section";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto bg-primary text-primary-foreground">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-xl bg-white/15 text-sm font-black">
                ل
              </span>
              <span className="text-sm font-extrabold">{site.name}</span>
            </div>
            <p className="text-sm leading-relaxed text-primary-foreground/80">
              ارائه خدمات تخصصی لوله بازکنی و تخلیه چاه در شهرهای استان گیلان،
              با بیش از ۲۰ سال تجربه و ضمانت کیفیت.
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-primary-foreground/80">
              <span className="inline-flex items-center gap-2">
                <Phone className="size-4" aria-hidden />
                <a href={`tel:${site.phoneTel}`} dir="ltr">{site.phoneDisplay}</a>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="size-4" aria-hidden />
                {site.hours}
              </span>
              <span className="inline-flex items-center gap-2">
                <Mail className="size-4" aria-hidden />
                {site.email}
              </span>
              <span className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 size-4" aria-hidden />
                {site.address}
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-extrabold">خدمات ما</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}/`}
                    className="transition hover:text-white"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-extrabold">شهرهای تحت پوشش</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/${c.slug}/`}
                    className="transition hover:text-white"
                  >
                    لوله بازکنی {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-extrabold">دسترسی سریع</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/services/" className="hover:text-white">شرح خدمات</Link></li>
              <li><Link href="/blog/" className="hover:text-white">وبلاگ و مقالات</Link></li>
              <li><Link href="/reviews/" className="hover:text-white">نظرات مشتریان</Link></li>
              <li><Link href="/about/" className="hover:text-white">درباره ما</Link></li>
              <li><Link href="/contact/" className="hover:text-white">تماس با ما</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/70 sm:flex-row">
          <p>
            © {new Date(site.founded).getFullYear()}-{year} {site.name} — کلیه
            حقوق محفوظ است.
          </p>
          <p className="inline-flex gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
              ۲۴ ساعته
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
              تضمین کیفیت
            </span>
          </p>
        </div>
      </Container>
    </footer>
  );
}