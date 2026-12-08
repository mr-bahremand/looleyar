import Link from "next/link";
import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { getCities, getServices } from "@/lib/cms/content";
import { Container } from "@/components/section";
import type { MenuLink } from "@/content/types";

const defaultFooterLinks: MenuLink[] = [
  { label: "شرح خدمات", href: "/services/" },
  { label: "وبلاگ و مقالات", href: "/blog/" },
  { label: "نظرات مشتریان", href: "/reviews/" },
  { label: "درباره ما", href: "/about/" },
  { label: "تماس با ما", href: "/contact/" },
];

export async function Footer({ footerLinks }: { footerLinks?: MenuLink[] }) {
  const [cities, services] = await Promise.all([getCities(), getServices()]);
  const quickLinks = footerLinks?.length ? footerLinks : defaultFooterLinks;
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto bg-primary text-primary-foreground">
      <Container className="pt-14 pb-[calc(3.5rem+env(safe-area-inset-bottom))]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Image
                src="/logo.png"
                alt={`لوگوی ${site.name}`}
                width={36}
                height={36}
                className="size-9 rounded-lg"
              />
              <span className="text-sm font-extrabold">{site.name}</span>
            </div>
            <p className="text-base leading-relaxed text-primary-foreground/80">
              ارائه خدمات تخصصی لوله بازکنی و تخلیه چاه در شهرهای استان گیلان،
              با بیش از ۲۰ سال تجربه و ضمانت کیفیت.
            </p>
            <div className="mt-4 flex flex-col gap-2 text-base text-primary-foreground/80">
              <span className="inline-flex items-center gap-2">
                <Phone className="size-4" aria-hidden />
                <a href={`tel:${site.phoneTel}`} dir="ltr">{site.phoneDisplay}</a>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="size-4" aria-hidden />
                {site.hours}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4" aria-hidden />
                {site.address}
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-base font-extrabold">خدمات ما</h3>
            <ul className="space-y-1 text-base text-primary-foreground/80">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}/`}
                    className="inline-block py-2 transition hover:text-white"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-base font-extrabold">شهرهای تحت پوشش</h3>
            <ul className="space-y-1 text-base text-primary-foreground/80">
              {cities.map((c) => (
                <li key={c.slug}>
                    <Link
                      href={`/${c.slug}/`}
                      className="inline-block py-2 transition hover:text-white"
                    >
                      {c.name}
                    </Link>
                  </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-base font-extrabold">دسترسی سریع</h3>
            <ul className="space-y-1 text-base text-primary-foreground/80">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-2 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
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